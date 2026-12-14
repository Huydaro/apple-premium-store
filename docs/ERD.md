# Database ERD — Apple Premium Store
- User (id, fullName, email, passwordHash, phone, role) 1--* Order
- Product (id, name, category, series, storage, color, condition, priceUsd, stock, status) 1--* OrderItem
- Order (id, orderNumber, userId, status, paymentMethod, paymentStatus, totalUsd, totalKhr, shippingName, shippingPhone, shippingAddress) 1--* OrderItem
- Setting (key, value) -> exchange_rate_khr, delivery_fee_usd