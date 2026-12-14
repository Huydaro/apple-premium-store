# របាយការណ៍ពិនិត្យកូដ — Apple Premium Store

**កាលបរិច្ឆេទ៖** 11 ធ្នូ 2026  
**វិសាលភាព៖** `backend/src`, `backend/prisma`, `frontend/`, `backend/frontend/`, `docs/`  
**វិធីសាស្ត្រ៖** អានកូដ, `node --check` លើ JS ទាំងអស់, ដំណើរការ server ពិត, និងសាកល្បង API លើ **DB ចម្លង** (មិនបានប៉ះ `dev.db` ដើម)។ ឯកសារសាកល្បងទាំងអស់ត្រូវបានលុបចោលវិញ។

---

## 0. សេចក្ដីសង្ខេប

គម្រោងដំណើរការបាន៖ server ចាប់ផ្ដើមបាន, `/api/products` ត្រឡប់ **63 ផលិតផល**, `/api/settings` ត្រឹមត្រូវ, ទំព័រហាង HTTP 200។ រចនាសម្ព័ន្ធ Prisma សមហេតុផល, មាន JWT + bcrypt, ការបង្កើត order ប្រើ transaction និងគណនាតម្លៃនៅ server (ការពារការកែតម្លៃពី client)។

ប៉ុន្តែមាន **បញ្ហាធ្ងន់ធ្ងរ 6 ចំណុច** ដែលអាចបំផ្លាញទិន្នន័យ, ធ្វើឱ្យ server គាំង, លេចធ្លាយព័ត៌មានអតិថិជន, និងធ្វើឱ្យមុខងារ admin មួយចំនួនដំណើរការទទេ។ មានបញ្ហាកម្រិតខ្ពស់ និងមធ្យមបន្ថែមទៀត ដូចបានរាយខាងក្រោម។

### តារាងសង្ខេប

| កម្រិត | ចំនួន | ឧទាហរណ៍សំខាន់ |
|---|---:|---|
| Critical | 6 | order ចំនួនអវិជ្ជមាន, cancel មិនដាក់ stock វិញ, upload គ្មាន auth ពិត, server គាំង |
| High | 6 | frontend ២-៣ កំណែ, admin ចូលមិនបាន, admin មិនឃើញអាសយដ្ឋាន, ពណ៌បាត់ពី order |
| Medium | 9 | ពាក្យសម្ងាត់ hardcode, គ្មាន validation, រូបភាព hotlink, docs ចាស់ |
| Low | 15 | code ស្លាប់, duplicate middleware, i18n មិនពេញលេញ |

---

## 1. បញ្ហាធ្ងន់ធ្ងរ (Critical) — ត្រូវជួសជុលមុនគេ

### 1.1 ចំនួនទំនិញ (quantity) គ្មាន validation — អាចបញ្ជាទិញចំនួនអវិជ្ជមាន ឬ 0

**ទីតាំង៖** `backend/src/server.js:147-157` (ជាពិសេស `150` និង `152`)

```js
if (p.stock < it.quantity) throw new Error(`Insufficient stock for ${p.name}`);
await tx.product.update({ where: { id: p.id }, data: { stock: { decrement: it.quantity } } });
```

បើ `it.quantity = -2` នោះ `p.stock < -2` មិនពិត, ហើយ `decrement: -2` បានន័យថា **បូក stock ឡើង 2**។ បើ `quantity = 0` ក៏ឆ្លងកាត់ដែរ។

**ភស្តុតាងពីការសាកល្បង (DB ចម្លង)៖**

| Test | លទ្ធផល | ការពិតដែលកើតឡើង |
|---|---|---|
| POST order `quantity: -2` | HTTP 201 | total **-$6,995.50**, stock 4 → **6** |
| POST order `quantity: 0` | HTTP 201 | order total **$2.50** (ថ្លៃដឹកជញ្ជូនតែម្នាក់) |

**ផលប៉ះពាល់៖** អ្នកប្រើអាចបង្កើត order តម្លៃអវិជ្ជមាន, បង្កើន stock ខុស, និងបង្ខូចរបាយការណ៍ចំណូល។

**ការជួសជុលដែលស្នើ៖**

```js
for (const it of items) {
  const qty = Number(it.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
    throw new Error('Invalid quantity.');
  }
  // ... use qty thereafter
}
```

ការពារបន្ថែម៖ បញ្ចូល item ដែលមាន `productId` ដូចគ្នា (merge), កំណត់ចំនួនអតិបរមាតាម stock, និងប្រើ `updateMany` ជាមួយលក្ខខណ្ឌ `stock: { gte: qty }` ដើម្បីការពារ race condition។

---

### 1.2 ការលុបចោល order មិនដាក់ stock វិញ; status/payment គ្មាន validation

**ទីតាំង៖** `backend/src/server.js:191-199`

```js
app.patch('/api/orders/:id', auth, adminOnly, async (req, res) => {
  const { status, paymentStatus } = req.body;
  const updated = await prisma.order.update({
    where: { id: req.params.id },
    data: { ...(status ? { status } : {}), ...(paymentStatus ? { paymentStatus } : {}) },
    include: { items: true }
  });
  res.json(updated);
});
```

**ភស្តុតាងពីការសាកល្បង៖**

- ប្ដូរ order ទៅ `CANCELLED` → stock នៅតែ **6** (មិនត្រឡប់ទៅ 4 វិញ)។
- ប្ដូរ status ទៅ `NOT_A_REAL_STATUS` និង paymentStatus `PAID` → HTTP 200 និងរក្សាទុកតម្លៃក្លែងក្លាយ។
- គ្មាន `try/catch`; បើ order id មិនមាន Prisma throw → Express 4 មិន catch → process អាចគាំង (សូមមើល 1.5)។

**ផលប៉ះពាល់៖** stock លេចធ្លាយ, របាយការណ៍ចំណូលខុស, និងទិន្នន័យ status មិនត្រឹមត្រូវ។

**ការជួសជុលដែលស្នើ៖**

- កំណត់ enum ត្រឹមត្រូវ៖ `PENDING | CONFIRMED | SHIPPED | DELIVERED | CANCELLED` និង `UNPAID | PENDING_VERIFICATION | PAID | REFUNDED`។
- បើ transition ទៅ `CANCELLED` ត្រូវដាក់ stock វិញ **ក្នុង transaction តែមួយ** និងការពារការធ្វើម្តងទៀត (idempotent)។
- បើ transition ចេញពី `CANCELLED` ត្រូវពិនិត្យ stock ម្តងទៀត។
- បន្ថែម `try/catch` ឬ global async error handler។

---

### 1.3 `/api/orders/track/:orderNumber` បង្ហាញព័ត៌មានផ្ទាល់ខ្លួនជាសាធារណៈ

**ទីតាំង៖** `backend/src/server.js:185-189` និងការបង្កើត order number នៅ `161`

```js
const orderNumber = `APS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
```

**ភស្តុតាងពីការសាកល្បង៖** ហៅ track ដោយ **គ្មាន token** បាន HTTP 200 និងត្រឡប់ `shippingName`, `shippingPhone`, `shippingAddress` ពេញលេញ។

**ផលប៉ះពាល់៖** លេចធ្លាយឈ្មោះ, លេខទូរស័ព្ទ, អាសយដ្ឋាន។ លេខ order មានត្រឹម 9,000 លទ្ធភាពក្នុងមួយថ្ងៃ ដូច្នេះអាចទាយ/enumerate បាន។

**ការជួសជុលដែលស្នើ៖**

- ទាមទារ order number **+ លេខទូរស័ព្ទ ឬ email** ដែលបានបំពេញពេលបញ្ជាទិញ។
- ឬទាមទារ token របស់ម្ចាស់ order។
- បង្កើន entropy នៃ order number (ឧ. `crypto.randomUUID()` ឬ 8-10 តួអក្សរ) និងបន្ថែម rate limit។
- ត្រឡប់តែ status/payment/items ដែលចាំបាច់ មិនត្រូវត្រឡប់ address/phone ទេ។

---

### 1.4 Upload endpoint គ្មានការផ្ទៀងផ្ទាត់ JWT ពិត — អ្នកណាក៏អាច upload បាន

**ទីតាំង៖** `backend/src/uploadRoutes.js:31-36`

```js
const auth = req.headers.authorization || '';
if (!auth.startsWith('Bearer ')) {
  return res.status(401).json({ message: 'សូម Sign In ជា Admin ជាមុនសិន' });
}
```

កូដនេះគ្រាន់តែពិនិត្យថាមានពាក្យ `Bearer ` ប៉ុណ្ណោះ មិន verify token និងមិនពិនិត្យ role `ADMIN` ទេ។

**ភស្តុតាងពីការសាកល្បង៖** ហៅ `POST /api/admin/upload-image` ជាមួយ header `Authorization: Bearer fake` → **HTTP 200** និងបានសរសេរឯកសារ `frontend/images/test/photo-...png` (3 bytes)។ ឯកសារសាកល្បងត្រូវបានលុបចោលវិញ។

**ផលប៉ះពាល់៖** អ្នកណាក៏អាចបំពេញ disk, ដាក់ឯកសារក្លែងក្លាយ, និងធ្វើ DoS។ កូដក៏មិនពិនិត្យ magic bytes ទេ — ឯកសារ 3 bytes ដែលគ្មាន signature PNG ក៏ត្រូវបានទទួលយក។

**ការជួសជុលដែលស្នើ៖**

```js
// server.js
app.use('/api/admin', auth, adminOnly, uploadRoutes);
```

- ប្រើ `multer` ជាមួយ `limits.fileSize` និង `fileFilter`។
- ពិនិត្យ magic bytes (PNG `89 50 4E 47`, JPEG `FF D8 FF`, WebP `RIFF....WEBP`)។
- កំណត់ចំនួន upload ក្នុងមួយអ្នកប្រើ/មួយថ្ងៃ និងសម្អាតឯកសារចាស់។

---

### 1.5 Async errors ធ្វើឱ្យ server គាំង (Express 4 មិន catch promise)

**ទីតាំងឧទាហរណ៍៖** `backend/src/server.js:126-129` (DELETE product) និង route async ជាច្រើនទៀតដែលគ្មាន `try/catch`៖

- `GET /api/settings` — `69-72`
- `GET /api/products` — `83-90`
- `GET /api/orders` — `180-183`
- `GET /api/orders/track/:orderNumber` — `185-189`
- `PATCH /api/orders/:id` — `191-199`
- `GET /api/admin/stats` — `202-211`

**ភស្តុតាងពីការសាកល្បង៖** `DELETE /api/products/does-not-exist` → connection **ECONNRESET** និង Node បង្ហាញ `triggerUncaughtException`។ Server ឈប់ដំណើរការ។

**ផលប៉ះពាល់៖** request មួយខុស (ឧ. id មិនមាន) អាចបិទ server ទាំងមូល។

**ការជួសជុលដែលស្នើ៖**

- រុំ handler ទាំងអស់ដោយ `try/catch` ឬប្រើ `express-async-errors`។
- បន្ថែម global error handler៖

```js
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).json({ message: 'Internal server error.' });
});
```

- ត្រឡប់ 404 ត្រឹមត្រូវសម្រាប់ resource ដែលមិនមាន។

---

### 1.6 Admin gallery មិនអាចផ្លាស់ប្ដូររូបភាពដែលហាងបង្ហាញ (storage key មិនត្រូវគ្នា)

**ទីតាំង៖**

- `frontend/admin.html:152` — `const GALLERY_STORE_KEY = 'aps_custom_galleries';`
- `frontend/admin.html:159-169` — `saveCustomGallery()` សរសេរទៅ key នេះ
- `frontend/gallery-links.js:9` — `const STORAGE_KEY = 'aps_model_media_v2';`
- `frontend/gallery-links.js:667-674` — storefront អានតែ `aps_model_media_v2`

**បញ្ហា៖** admin ដែល server បម្រើ (`/admin.html` → `frontend/admin.html`) រក្សាទុករូបភាពក្នុង `aps_custom_galleries` ដោយ key ជា `product.id`។ ទំព័រហាងអាន `aps_model_media_v2` ដោយ key ជាឈ្មោះម៉ូដែល (normalized)។ ដូច្នេះ **ការដាក់រូបក្នុង admin មិនបង្ហាញលើទំព័រហាងទេ**។ លើសពីនេះ localStorage ជាកម្មសិទ្ធិរបស់ browser នីមួយៗ — អ្នកប្រើផ្សេង ឬទូរស័ព្ទផ្សេង មិនឃើញការផ្លាស់ប្ដូរទេ។

**ចំណាំ៖** `backend/frontend/admin.html` (កំណែថ្មីជាង មាន Upload) ប្រើ `saveModelMedia()` ដែលសរសេរទៅ `aps_model_media_v2` — ត្រូវគ្នាជាមួយ storefront ប៉ុន្តែ **ទំព័រនេះមិនត្រូវបាន server បម្រើ** (server បម្រើ `frontend/`, មិនមែន `backend/frontend/`)។ សូមមើល 2.1។

**ការជួសជុលដែលស្នើ៖**

- រក្សាទុក gallery ក្នុង DB (ឧ. តារាង `ProductImage` ឬ JSON field `gallery`) ដើម្បីឱ្យអ្នកប្រើទាំងអស់ឃើញដូចគ្នា។
- បើចង់ប្រើ localStorage ជាបណ្ដោះអាសន្ន ត្រូវប្រើ key តែមួយ និងទម្រង់តែមួយ (model name ឬ product id) ទាំង admin និង storefront។
- ភ្ជាប់ admin ទៅ `/api/admin/upload-image` ឬ API gallery ថ្មី ជំនួស localStorage។

---

## 2. បញ្ហាកម្រិតខ្ពស់ (High)

### 2.1 មាន frontend ពីរ (បី) កំណែ — server បម្រើតែមួយ, កំណែថ្មីជាងមិនដំណើរការ

**ទីតាំង៖**

- `backend/src/server.js:19` — `app.use(express.static(path.join(__dirname, '../../frontend')));` → បម្រើ `D:\apple-premium-store\frontend`
- `frontend/` — ទំព័រហាង 1,106 បន្ទាត់ + admin 374 បន្ទាត់
- `backend/frontend/` — ទំព័រហាង 791 បន្ទាត់ + admin 337 បន្ទាត់ **មាន Upload UI** និង Export
- `frontend/app.js` — 169 បន្ទាត់ **មិនត្រូវបានហៅដោយ HTML ណាមួយ**
- `backend/frontend/app.js` — 351 បន្ទាត់ ក៏មិនត្រូវបានហៅ

**ភស្តុតាង៖**

- `Select-String` រក `app.js` ក្នុង HTML ទាំងអស់ → **គ្មានលទ្ធផល**។
- `backend/frontend/admin.html:100` ហៅ `/gallery-links.js` ដែលមានតែក្នុង `frontend/`; បើដាក់ឯកសារនេះដាច់ដោយឡែក វានឹងខូច។
- `backend/frontend/admin.html` មាន `upload-image` (បន្ទាត់ 133), `handleColorFileUpload` (143), `exportGalleryJs` (311) — មុខងារទាំងនេះ **មិនមាន** ក្នុង `frontend/admin.html` ដែល server បម្រើ។
- `backend/frontend/index.html` មាន banner iPhone 18 Pro និង hardcoded image URLs (338-352) ខុសពី `frontend/index.html`។

**ផលប៉ះពាល់៖** អ្នកអភិវឌ្ឍន៍អាចកែកំណែខុស, feature ថ្មី (Upload) មិនដំណើរការ, និងពិបាកថែទាំ។

**ការជួសជុលដែលស្នើ៖**

- ជ្រើសរើស frontend តែមួយ (ណែនាំ `frontend/`)។
- បើ `backend/frontend/admin.html` ជាកំណែចុងក្រោយ ត្រូវចម្លងវាទៅ `frontend/admin.html` និងធ្វើតេស្តម្តងទៀត។
- លុប `backend/frontend/` និង `frontend/app.js` ចោល ឬផ្លាស់ទីទៅ `archive/` ដើម្បីកុំឱ្យច្រឡំ។
- បន្ថែម `.gitignore`/README បញ្ជាក់ថា frontend ណាជាកំណែផ្លូវការ។

---

### 2.2 Admin របស់ម្ចាស់គម្រោងចូលមិនបាន — email case មិនត្រូវគ្នា

**ទីតាំង៖**

- `backend/prisma/seed.js:99-110` — បង្កើត `email: 'Huydaro4142@gmail.com'` (អក្សរធំ H, D)
- `backend/src/server.js:59` — login ប្ដូរ email ទៅ lowercase មុន query៖
  ```js
  const user = await prisma.user.findUnique({ where: { email: (email || '').toLowerCase() } });
  ```
- `backend/prisma/seed.js:112-116` — `updateMany` សម្រាប់ lowercase គ្រាន់តែដាក់ role `ADMIN` មិនកំណត់ password ឡើងវិញទេ។

**ភស្តុតាងពីការសាកល្បង (DB ចម្លង)៖**

- Login `Huydaro4142@gmail.com` / `12345678` → **HTTP 401**
- Login `huydaro4142@gmail.com` / `12345678` → **HTTP 401**
- DB មាន user ទាំងពីរ៖ `Huydaro4142@gmail.com` (ADMIN) និង `huydaro4142@gmail.com` (ADMIN) — ជាគណនីស្ទួន

**មូលហេតុ៖** គណនី uppercase មាន password `12345678` ប៉ុន្តែ login query lowercase មិនឃើញវា។ គណនី lowercase មាន password មិនដឹង (មិនត្រូវបាន seed update)។

**ការជួសជុលដែលស្នើ៖**

- ប្ដូរ seed ទៅ email lowercase តែមួយ៖ `huydaro4142@gmail.com`។
- លុប/merge គណនីស្ទួន។
- បន្ថែម normalization ពេល register និង login (trim + lowercase) និង unique constraint តាម lowercase (ឬប្រើ `citext`/normalize នៅ app)។
- បន្ថែម test case សម្រាប់ login ជាមួយអក្សរធំ/តូច។

---

### 2.3 Admin មិនឃើញអាសយដ្ឋាន, លេខទូរស័ព្ទ, ឬ items របស់ order — មិនអាចដឹកជញ្ជូនបាន

**ទីតាំង៖** `frontend/admin.html:243-257`

Admin បង្ហាញតែ `orderNumber`, `shippingName`, `totalUsd`, `paymentMethod`, `paymentStatus`។ មិនមាន `shippingPhone`, `shippingAddress`, ឬ `items` ទេ។

**ផលប៉ះពាល់៖** admin មិនអាចទូរស័ព្ទទៅអតិថិជន ឬដឹកជញ្ជូនទំនិញបាន ដោយគ្មានព័ត៌មានទាំងនេះ។

**ការជួសជុលដែលស្នើ៖** បន្ថែម expandable row ឬ modal បង្ហាញ៖

- `shippingPhone`, `shippingAddress`
- `items[].productName`, `quantity`, `unitPriceUsd`, `lineTotalUsd`
- `paymentRef`, `totalKhr`, `createdAt`
- ប៊ូតុងទូរស័ព្ទ (`tel:`) និងចម្លងអាសយដ្ឋាន

---

### 2.4 ពណ៌ដែលអតិថិជនជ្រើស បាត់ពី order

**ទីតាំង៖**

- `frontend/index.html:978-982` — checkout ផ្ញើតែ `{ productId, quantity }`
- `backend/prisma/schema.prisma:61-71` — `OrderItem` គ្មាន field `color`
- `backend/src/server.js:156` — បង្កើត order item ដោយគ្មាន color

**ផលប៉ះពាល់៖** អតិថិជនជ្រើស "Deep Purple" ប៉ុន្តែ admin/order មិនដឹងពណ៌; អាចដឹកជញ្ជូនខុស។

**ការជួសជុលដែលស្នើ៖**

- បន្ថែម `color String?` ក្នុង `OrderItem` (និង `npx prisma db push`)។
- ផ្ញើ `color: c.color` ពី cart ក្នុង checkout។
- ពិនិត្យថា color មានក្នុង product color list មុនរក្សាទុក។
- បង្ហាញ color ក្នុង admin order details និង customer order history។

---

### 2.5 ដែនកំណត់ JSON ខុស — upload 10MB មិនអាចដំណើរការ, 413 ជា HTML

**ទីតាំង៖** `backend/src/server.js:14-16`

```js
app.use(cors());
app.use(express.json());
app.use(express.json({ limit: '25mb' }));
```

`express.json()` ដំបូងប្រើ limit លំនាំដើម **100KB**។ Parser ទីពីរមិនដំណើរការ ព្រោះ body ត្រូវបាន parse រួចហើយ (`req._body`)។ ដូច្នេះ limit 25MB គ្មានប្រសិទ្ធភាព។

**ភស្តុតាងពីការសាកល្បង៖** upload payload 200KB → **HTTP 413** ជាមួយ HTML (`PayloadTooLargeError`) មិនមែន JSON។ ដែនកំណត់ 10MB ក្នុង `uploadRoutes.js:21` មិនអាចឈានដល់បានទេ។

**ផលប៉ះពាល់៖** admin upload រូបធំជាង ~75KB (base64) មិនបាន; frontend `req()` អាន JSON មិនបាន → error message មិនច្បាស់។

**ការជួសជុលដែលស្នើ៖**

```js
app.use(express.json({ limit: '15mb' })); // only once
```

- បន្ថែម error handler សម្រាប់ `entity.too.large` ត្រឡប់ JSON៖
  ```js
  app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ message: 'File too large.' });
    next(err);
  });
  ```
- ប្រើ `multer` (multipart) ជំនួស base64 JSON ដើម្បីសន្សំ ~33% bandwidth។

---

### 2.6 Seed លុបផលិតផលដែល admin បង្កើត និង reset password admin រាល់ពេលដំណើរការ

**ទីតាំង៖** `backend/prisma/seed.js:85-110` និង `122-128`

```js
const validNames = new Set(products.map((p) => p.name));
const oldProducts = await prisma.product.findMany();
for (const op of oldProducts) {
  if (!validNames.has(op.name)) {
    await prisma.product.delete({ where: { id: op.id } }).catch(() => {});
  }
}
```

- ផលិតផលណាដែល admin បន្ថែមតាម API (មិនមានក្នុង seed) នឹងត្រូវលុបចោលពេល `npm run seed` ម្តងទៀត។
- `upsert` លើ admin កំណត់ `passwordHash` ឡើងវិញរាល់ពេល → password ដែលបានប្ដូរនឹងត្រូវ reset។

**ការជួសជុលដែលស្នើ៖**

- ប្រើ seed សម្រាប់តែបញ្ចូល/update ផលិតផលដែលមាន មិនលុបផលិតផលផ្សេង។
- បើចាំបាច់លុប ត្រូវធ្វើតែពេល `--reset` និងមាន confirmation។
- កុំ update password ក្នុង upsert; ប្រើ password លំនាំដើមតែពេល create។

---

## 3. បញ្ហាកម្រិតមធ្យម (Medium)

### 3.1 ពាក្យសម្ងាត់ hardcode និង secrets ក្នុង workspace

- `backend/prisma/seed.js:85` — `Admin@2026`
- `backend/prisma/seed.js:99` — `12345678`
- `backend/.env:3` — `JWT_SECRET="aps_secret_key_change_in_production_2026"`
- `backend/src/server.js:12` — fallback `'aps_secret_key'`
- `backend/prisma/dev.db` — មាន password hash និងទិន្នន័យអតិថិជន (81,920 bytes)

**ផលប៉ះពាល់៖** បើគម្រោងត្រូវដាក់ស្នើ/ចែករំលែក គណនី admin អាចត្រូវចូលបានដោយសារពាក្យសម្ងាត់ទន់ខ្សោយ។ `.gitignore` មាន `backend/.env` និង `backend/prisma/*.db` ប៉ុន្តែ workspace នៅមានឯកសារទាំងនោះ។

**ការជួសជុល៖**

- ប្ដូរ password ជា strong random និងដាក់ក្នុង environment variable។
- បង្កើត `.env.example` ដោយគ្មាន secret ពិត។
- ប្រើ `openssl rand -base64 48` សម្រាប់ JWT secret។
- កុំចែកចាយ `dev.db`; បង្កើត DB ថ្មីពី seed ពេលបង្ហាញ។
- ប្រើ password hash ថ្មីបើ `dev.db` ធ្លាយ។

### 3.2 គ្មាន validation លើ product create/update

**ទីតាំង៖** `backend/src/server.js:92-124`

- `priceUsd` អាចអវិជ្ជមាន, `stock` អាចអវិជ្ជមាន, `category`/`condition`/`status` អាចជាតម្លៃណាមួយ។
- `Number(d.priceUsd)` អាចជា `NaN` → Prisma error 400 ដែលអានមិនបាន។
- `PUT` អាចដាក់ `status: 'COMING_SOON'` ដោយនៅមាន `priceUsd`។

**ការជួសជុល៖** ប្រើ Zod/Joi, whitelist enum, `priceUsd >= 0`, `stock >= 0`, `discountPct` 0-100, និង normalize `COMING_SOON` → `priceUsd = null`, `stock = 0`។

### 3.3 Admin stats រាប់ order ដែលបានលុបចោល ប៉ុន្តែ paymentStatus = PAID

**ទីតាំង៖** `backend/src/server.js:202-211`

```js
const paidRevenueUsd = orders.filter((o) => o.paymentStatus === 'PAID').reduce(...)
```

Order `CANCELLED` + `PAID` (ឬ refund មិនបានកត់ត្រា) នៅតែត្រូវរាប់ជាចំណូល។

**ការជួសជុល៖** បន្ថែម `o.status !== 'CANCELLED'` និងដាក់ payment status `REFUNDED` ដោយឡែក។

### 3.4 Order number អាចប៉ះគ្នា

**ទីតាំង៖** `backend/src/server.js:161`

`Math.floor(1000 + Math.random() * 9000)` មានត្រឹម 9,000 លទ្ធភាព/ថ្ងៃ។ បើប៉ះ `orderNumber @unique` → transaction rollback និង 400 ដែលមិនច្បាស់។

**ការជួសជុល៖** ប្រើ sequence ឬ `crypto.randomUUID().slice(0, 8).toUpperCase()` និង retry 2-3 ដង។

### 3.5 រូបភាព hotlink ពី GSMArena / Szklodo / Apple CDN — ងាយខូច

**ទីតាំង៖** `frontend/gallery-links.js:13-17`

```js
const GSM = (file) => `https://fdn2.gsmarena.com/vv/bigpic/${file}`;
const GSMP = (file) => `https://fdn2.gsmarena.com/vv/pics/apple/${file}`;
const SZK = (file) => `https://cdn.szklodo.pl/assets/phones/${file}`;
```

**បញ្ហាដែលរកឃើញដោយ audit (63 ផលិតផល)៖**

- **1 ម៉ូដែលគ្មានរូប** — iPhone 18 (`gallery-links.js:422-427`)
- **10 ម៉ូដែលមានតិចជាង 4 រូប** — MacBook Pro M1/M2/M3 ជាដើម (មានតែ 2 រូប)
- **5 URL មានទម្រង់ខុស** (មាន `-.` ឬ `--` ដែលទំនងជា 404)៖
  - `gallery-links.js:148` — `apple-iphone-11-pro-max-.jpg`
  - `gallery-links.js:191` — `apple-iphone-12-pro--.jpg`
  - `gallery-links.js:200` — `apple-iphone-12-pro-max-.jpg`
  - `gallery-links.js:294` — `apple-iphone-14-pro-max-.jpg`
  - `gallery-links.js:314` — `apple-iphone-15-plus-.jpg`

**ចំណាំ៖** ការសាកល្បង HEAD ក្នុងបរិស្ថាននេះមិនអាចភ្ជាប់ទៅ CDN ខាងក្រៅបាន (TypeError ទាំងអស់) ដូច្នេះមិនអាចសន្និដ្ឋានថា URL ទាំងអស់ខូចទេ; ប៉ុន្តែទម្រង់ខុស 5 URL គឺច្បាស់ពីកូដ។

**ការជួសជុល៖**

- ទាញយករូបទៅ `frontend/images/<model>/` និងប្រើ path ក្នុងស្រុក (មាន upload endpoint ស្រាប់)។
- បន្ថែម fallback ទៅ SVG ក្នុង `frontend/images/` (បច្ចុប្បន្នឯកសារ SVG មិនត្រូវបានប្រើ)។
- បំពេញ iPhone 18 និង MacBook Pro M1-M3 ឱ្យមានយ៉ាងតិច 4-10 រូប។
- កែ URL ទាំង 5 ខាងលើ។

### 3.6 Performance និង UX នៃការស្វែងរក/តម្លៃ

- `frontend/index.html:220` — `oninput="state.search=this.value;loadProducts();"` ហៅ API រាល់ពេលវាយ តួអក្សរ → 63 cards re-render រាល់ keystroke។ គួរប្រើ debounce 250-300ms និង `AbortController`។
- `frontend/index.html:708-711` — sort តាម `priceUsd` មិនមែន `getFinalUsd()`; ផលិតផលបញ្ចុះតម្លៃអាចតម្រៀបខុស។
- `frontend/index.html:901-904` — cart រក្សាតម្លៃពេលដាក់ក្នុងកន្ត្រក; បើ admin ប្ដូរតម្លៃ តម្លៃបង្ហាញខុសពីតម្លៃ server គិតពេល checkout។
- `frontend/index.html:909-913` — បូកចំនួនដោយគ្មានកំណត់តាម stock; server បដិសេធពេល checkout។
- `frontend/index.html:113` — top bar និយាយ "Free delivery over $500" ជា hardcode; បើ setting ប្ដូរ វាមិន update។
- `frontend/index.html:741, 845` — អក្សរខ្មែរ `រូប` និង `រូបភាពបច្ចុប្បន្ន` នៅក្នុង English mode។

### 3.7 Docs មិនទាន់សម័យ

- `docs/API.md:1-6` — ខ្វះ `POST /api/admin/upload-image` និង `/api/admin/stats` មិនបានរៀបរាប់លម្អិត។
- `docs/ERD.md:1-5` — ខ្វះ `free_delivery_usd`, `discountPct`, `descriptionEn/Km`, `ram`, `status`, `paymentRef`, `exchangeRateKhr`, `totalKhr`, `deliveryFeeUsd`, `subtotalUsd`។
- `README.md:1-13` — ខ្វះព័ត៌មាន admin credentials, `.env` setup, និងការព្រមានថា `seed` លុបផលិតផលចាស់។
- `frontend/admin.html:18` — និយាយ "៤៣ ម៉ូដែល iPhone" ប៉ុណ្ណោះ ខណៈមាន 63 ផលិតផល (43 iPhone + 20 MacBook)។

### 3.8 Export gallery-links.js ខូច (backend admin)

**ទីតាំង៖** `backend/frontend/admin.html:311-334`

Export បង្កើត file ដែលហៅ `getMergedModelMedia`, `getProductGalleryItems`, `getColorImageUrl` ជាដើម ប៉ុន្តែមិន export `resolveModelEntry`, `MAX_GALLERY`, `STORAGE_KEY` និង `findColorValue` ដែលអនុគមន៍ទាំងនោះត្រូវការ។ ដូច្នេះ file ដែលទាញយកនឹង throw `ReferenceError` ពេលដំណើរការ។

**ការជួសជុល៖** export តែ data JSON និងប្រើ loader ដែលមាន functions ស្រាប់ ឬ export dependency ទាំងអស់តាមលំដាប់ត្រឹមត្រូវ។

### 3.9 XSS/self-XSS ក្នុង admin

- `frontend/admin.html:343` — `src="${u}"` ដាក់ URL ដែល paste ដោយគ្មាន escaping។
- `frontend/admin.html:289` — `src="${g[0]}"` ដូចគ្នា។
- `backend/frontend/admin.html:229-231, 260-262, 297-298` — interpolate `p.name`, color, URL ដោយគ្មាន escaping។

ទាំងនេះជា admin-only ដូច្នេះហានិភ័យទាបជាង XSS សាធារណៈ ប៉ុន្តែគួរប្រើ `escHtml`/`encodeURI` និង validate URL scheme (`https:`, `http:`, `/images/`)។

---

## 4. បញ្ហាតូច (Low) និងគុណភាពកូដ

1. **Duplicate `express.json()`** — `server.js:15-16`; លុបមួយ និងកំណត់ limit តែម្តង។
2. **`frontend/app.js` និង `backend/frontend/app.js` ជា dead code** — មិនត្រូវបានហៅដោយ HTML; លុប ឬ archive។
3. **`backend/frontend/` ទាំងមូលជា dead copy** — server មិនបម្រើ; លុប ឬផ្លាស់ទី។
4. **`frontend/images/*.svg` មិនត្រូវបានប្រើ** — gallery-links.js ប្រើ external URLs ទាំងអស់; គួរប្រើជា fallback ក្នុងស្រុក។
5. **Tailwind CDN** — `index.html:9`, `admin.html:8`; សម្រាប់ production គួរ build CSS ជាមុន ដើម្បីកុំឱ្យ FOUC និង warning។
6. **`image-rendering: crisp-edges`** — `index.html:35-36` អាចធ្វើឱ្យរូបថតដូច pixelated; គួរប្រើ `auto` ឬ `-webkit-optimize-contrast` តែម្តង។
7. **គ្មាន test/lint** — គ្មាន `test` script, ESLint, ឬ CI; គួរបន្ថែម test តិចតួចសម្រាប់ order/auth។
8. **គ្មាន graceful shutdown** — `server.js:213`; គួរ `process.on('SIGINT', () => prisma.$disconnect()...)`។
9. **Error message លេចធ្លាយ** — ច្រើន route ត្រឡប់ `e.message` ដែលអាចបង្ហាញ SQL/Prisma internals; គួរត្រឡប់ message ទូទៅ និង log ខាងក្នុង។
10. **Order tracking placeholder** — `index.html:391` បង្ហាញ `APS-20261209-0001` ប៉ុន្តែ server បង្កើតលេខ random 4 តួ; គួរបង្ហាញទម្រង់ពិត។
11. **គ្មាន pagination** — `/api/products` និង `/api/orders` ត្រឡប់ទាំងអស់; សម្រាប់ 63 ផលិតផលមិនមានបញ្ហា ប៉ុន្តែមិន scale។
12. **គ្មាន index** — `Order.userId`, `OrderItem.orderId`, `OrderItem.productId` គ្មាន index; បន្ថែមសម្រាប់ performance។
13. **CORS បើកចំហ** — `server.js:14`; សម្រាប់ dev មិនមានបញ្ហា ប៉ុន្តែ production គួរកំណត់ origin។
14. **JWT ក្នុង localStorage** — ងាយរងគ្រោះ XSS; គួរពិចារណា httpOnly cookie បើអាច។
15. **Password តិចតួច 6 តួ** — `server.js:45`; គួរកំណត់យ៉ាងតិច 8-10 តួ និង rate limit។

---

## 5. អ្វីដែលដំណើរការល្អ

- **Transaction សម្រាប់ order** — `server.js:137-174` ប្រើ `prisma.$transaction`, គណនាតម្លៃនៅ server, មិនទុកចិត្តតម្លៃពី client។
- **Discount និង exchange rate** — គណនាត្រឹមត្រូវ និងរក្សាទុក `exchangeRateKhr` ក្នុង order។
- **JWT + bcrypt** — មាន auth middleware និង adminOnly សម្រាប់ route ភាគច្រើន។
- **Prisma schema** — អានងាយ, មាន relation ត្រឹមត្រូវ, `onDelete: Cascade/SetNull` សមហេតុផល។
- **Seed 63 ម៉ូដែល** — iPhone 6s–18 Pro Max និង MacBook M1–M4 Max, មានតម្លៃ USD, stock, condition, description ខ្មែរ/អង់គ្លេស។
- **UI ស្អាត** — responsive, bilingual, hero, detail modal, gallery, currency toggle, image fallback chain។
- **Server ដំណើរការ** — 63 products, settings, ទំព័រហាង HTTP 200។

---

## 6. ផែនការជួសជុលតាមអាទិភាព

### P0 — មុនបង្ហាញ/ប្រើពិត (1-2 ថ្ងៃ)

1. Validate quantity ក្នុង order (integer ≥ 1, max stock)។
2. Cancel order ដាក់ stock វិញក្នុង transaction; validate status/payment enum។
3. ការពារ upload ដោយ `auth + adminOnly`, magic bytes, និង multer limit។
4. បន្ថែម global async error handler; កុំឱ្យ server គាំង។
5. ធ្វើឱ្យ gallery រក្សាទុកក្នុង DB ឬយ៉ាងហោចណាស់ key តែមួយរវាង admin/storefront។
6. ប្ដូរ admin order page ឱ្យបង្ហាញ address/phone/items។

### P1 — មុនដាក់ស្នើ (2-3 ថ្ងៃ)

7. ជ្រើស frontend តែមួយ; លុប `backend/frontend` និង `app.js` ដែលស្លាប់។
8. កែ login email case + merge គណនី admin ស្ទួន។
9. បន្ថែម `color` ក្នុង `OrderItem` និង checkout។
10. កែ JSON limit តែមួយ (15MB) និង JSON 413 error។
11. កុំឱ្យ seed លុបផលិតផល admin ឬ reset password។

### P2 — ការកែលម្អ (មិនបន្ទាន់)

12. Validation លើ product fields និង enum។
13. Rate limit, helmet, CORS origin, password policy។
14. ទាញរូបទៅ local, កែ URL ខូច, បំពេញ iPhone 18/MacBook Pro។
15. Debounce search, sort តាម final price, cap cart quantity។
16. ធ្វើបច្ចុប្បន្នភាព README, API.md, ERD.md។
17. បន្ថែម test, lint, graceful shutdown, pagination, index។

---

## 7. ឧបសម្ព័ន្ធ — លទ្ធផលសាកល្បង

**បរិស្ថាន៖** Node v26.12.1, Prisma 5.22, SQLite, server localhost លើ DB ចម្លង (`check-test.db`, `check-test2.db`)។ ទាំងអស់ត្រូវបានលុបបន្ទាប់ពីសាកល្បង។

| # | Test case | លទ្ធផល | ស្ថានភាព |
|---|---|---|---|
| 1 | Register test user | 201 | PASS |
| 2 | Order quantity `-2` | 201, total -$6,995.50, stock 4→6 | **BUG** |
| 3 | Order quantity `0` | 201, total $2.50 | **BUG** |
| 4 | Public track order | 200, បង្ហាញ name/phone/address | **BUG** |
| 5 | Login seed admin `Admin@2026` | 200 | PASS |
| 6 | Login owner `Huydaro4142@gmail.com` | 401 | **BUG** |
| 7 | Login owner lowercase | 401 | **BUG** |
| 8 | Cancel order → stock restore | 200, stock នៅ 6 (មិនត្រឡប់ 4) | **BUG** |
| 9 | Invalid status/payment | 200, រក្សាទុក `NOT_A_REAL_STATUS`/`PAID` | **BUG** |
| 10 | Delete missing product | ECONNRESET, server crash | **BUG** |
| 11 | Upload with `Bearer fake` | 200, សរសេរឯកសារ | **BUG** |
| 12 | Upload 200KB payload | 413 HTML | **BUG** (limit 100KB) |
| 13 | Gallery audit 63 products | 1 model 0 photos, 10 models <4, 5 malformed URLs | **WARN** |
| 14 | Root page `/` | 200, 66,211 bytes | PASS |
| 15 | `/api/products` | 63 products | PASS |
| 16 | `/api/settings` | 4100/2.5/500 | PASS |

---

## 8. ឯកសារដែលពាក់ព័ន្ធ

- `backend/src/server.js`
- `backend/src/uploadRoutes.js`
- `backend/prisma/schema.prisma`
- `backend/prisma/seed.js`
- `frontend/index.html`
- `frontend/admin.html`
- `frontend/gallery-links.js`
- `backend/frontend/admin.html` (កំណែថ្មីដែលមិនត្រូវបានបម្រើ)
- `docs/API.md`, `docs/ERD.md`, `README.md`

> **សេចក្ដីបញ្ជាក់៖** របាយការណ៍នេះផ្អែកលើកូដបច្ចុប្បន្ននៅ `D:\apple-premium-store` នៅថ្ងៃទី 11 ធ្នូ 2026។ ការសាកល្បង runtime ធ្វើលើ DB ចម្លង ដើម្បីកុំប៉ះទិន្នន័យពិត។
