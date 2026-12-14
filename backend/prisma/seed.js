const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

const products = [
  // ==================== iPhone 6s – iPhone 11 ====================
  { name: 'iPhone 6s', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '2GB', color: 'Space Gray, Silver, Gold, Rose Gold', condition: 'USED', priceUsd: 85, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '4.7-inch Retina HD, Apple A9 chip, 3D Touch, 12MP camera.', descriptionKm: 'អេក្រង់ 4.7 អ៊ីញ ឈីប A9 កាមេរ៉ា 12MP និងមុខងារ 3D Touch។' },
  { name: 'iPhone 6s Plus', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '2GB', color: 'Space Gray, Silver, Gold, Rose Gold', condition: 'USED', priceUsd: 95, discountPct: 0, stock: 5, status: 'ACTIVE', descriptionEn: '5.5-inch Retina HD, Apple A9 chip, 12MP OIS camera.', descriptionKm: 'អេក្រង់ 5.5 អ៊ីញ ឈីប A9 និងកាមេរ៉ា 12MP មាន OIS។' },
  { name: 'iPhone 7', category: 'iphone', series: 'iPhone 6s – 11', storage: '128GB', ram: '2GB', color: 'Black, Jet Black, Silver, Gold, Rose Gold, Red', condition: 'USED', priceUsd: 110, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: 'Water-resistant aluminum design, A10 Fusion chip, stereo speakers.', descriptionKm: 'ធន់នឹងទឹក IP67 ឈីប A10 Fusion និង Speaker ស្តេរ៉េអូ។' },
  { name: 'iPhone 7 Plus', category: 'iphone', series: 'iPhone 6s – 11', storage: '128GB', ram: '3GB', color: 'Black, Jet Black, Silver, Gold, Rose Gold, Red', condition: 'USED', priceUsd: 139, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '5.5-inch display, Dual 12MP Portrait cameras, A10 Fusion.', descriptionKm: 'អេក្រង់ 5.5 អ៊ីញ កាមេរ៉ាភ្លោះ 12MP Portrait និងឈីប A10 Fusion។' },
  { name: 'iPhone 8', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '2GB', color: 'Space Gray, Silver, Gold, Red', condition: 'LIKE_NEW', priceUsd: 145, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: 'Glass back with wireless charging, True Tone Retina HD, A11 Bionic.', descriptionKm: 'ខ្នងកញ្ចក់សាកឥតខ្សែ អេក្រង់ True Tone និងឈីប A11 Bionic។' },
  { name: 'iPhone 8 Plus', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '3GB', color: 'Space Gray, Silver, Gold, Red', condition: 'LIKE_NEW', priceUsd: 175, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '5.5-inch True Tone display, Dual 12MP cameras, wireless charging.', descriptionKm: 'អេក្រង់ 5.5 អ៊ីញ True Tone កាមេរ៉ាភ្លោះ 12MP និងសាកឥតខ្សែ។' },
  { name: 'iPhone X', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '3GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 199, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '5.8-inch Super Retina OLED, Face ID, stainless steel frame.', descriptionKm: 'អេក្រង់ OLED 5.8 អ៊ីញ Face ID តួអ៊ីណុក និងឈីប A11 Bionic។' },
  { name: 'iPhone XR', category: 'iphone', series: 'iPhone 6s – 11', storage: '128GB', ram: '3GB', color: 'Black, White, Blue, Yellow, Coral, Red', condition: 'LIKE_NEW', priceUsd: 215, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '6.1-inch Liquid Retina display, Face ID, Apple A12 Bionic.', descriptionKm: 'អេក្រង់ Liquid Retina 6.1 អ៊ីញ Face ID និងឈីប A12 Bionic។' },
  { name: 'iPhone XS', category: 'iphone', series: 'iPhone 6s – 11', storage: '64GB', ram: '4GB', color: 'Space Gray, Silver, Gold', condition: 'LIKE_NEW', priceUsd: 219, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '5.8-inch Super Retina OLED, Smart HDR dual cameras, A12 Bionic.', descriptionKm: 'អេក្រង់ OLED 5.8 អ៊ីញ កាមេរ៉ាភ្លោះ Smart HDR និងឈីប A12។' },
  { name: 'iPhone XS Max', category: 'iphone', series: 'iPhone 6s – 11', storage: '256GB', ram: '4GB', color: 'Space Gray, Silver, Gold', condition: 'LIKE_NEW', priceUsd: 259, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '6.5-inch Super Retina OLED, stainless steel frame, A12 Bionic.', descriptionKm: 'អេក្រង់ OLED 6.5 អ៊ីញ តួអ៊ីណុកប្រណីត និងឈីប A12 Bionic។' },
  { name: 'iPhone 11', category: 'iphone', series: 'iPhone 6s – 11', storage: '128GB', ram: '4GB', color: 'Black, White, Green, Yellow, Purple, Red', condition: 'LIKE_NEW', priceUsd: 269, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '6.1-inch Liquid Retina, Dual 12MP Ultra Wide + Night Mode, A13 Bionic.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ កាមេរ៉ាភ្លោះ Night Mode និងឈីប A13 Bionic។' },
  { name: 'iPhone 11 Pro', category: 'iphone', series: 'iPhone 6s – 11', storage: '256GB', ram: '4GB', color: 'Silver, Space Gray, Gold, Midnight Green', condition: 'LIKE_NEW', priceUsd: 329, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '5.8-inch Super Retina XDR OLED, Triple 12MP Pro cameras, A13 Bionic.', descriptionKm: 'អេក្រង់ XDR 5.8 អ៊ីញ កាមេរ៉ា Pro 3 គ្រាប់ និងឈីប A13។' },
  { name: 'iPhone 11 Pro Max', category: 'iphone', series: 'iPhone 6s – 11', storage: '256GB', ram: '4GB', color: 'Silver, Space Gray, Gold, Midnight Green', condition: 'LIKE_NEW', priceUsd: 379, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '6.5-inch Super Retina XDR OLED, Triple 12MP Pro system, A13 Bionic.', descriptionKm: 'អេក្រង់ XDR 6.5 អ៊ីញ កាមេរ៉ា 3 គ្រាប់ និងថ្មកាន់យូរ។' },
  { name: 'iPhone SE (2nd Generation)', category: 'iphone', series: 'iPhone 6s – 11', storage: '128GB', ram: '3GB', color: 'Black, White, (PRODUCT)RED', condition: 'LIKE_NEW', priceUsd: 169, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '4.7-inch Retina HD, Touch ID, powered by Apple A13 Bionic.', descriptionKm: 'អេក្រង់ 4.7 អ៊ីញ មាន Touch ID និងបន្ទះឈីប Apple A13 Bionic។' },

  // ==================== iPhone 12 – iPhone 13 ====================
  { name: 'iPhone 12 mini', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '4GB', color: 'Black, White, Green, Blue, Purple, (PRODUCT)RED', condition: 'LIKE_NEW', priceUsd: 279, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '5.4-inch Super Retina XDR OLED, 5G, MagSafe, A14 Bionic.', descriptionKm: 'អេក្រង់ 5.4 អ៊ីញ តូចស្រាល គាំទ្រ 5G, MagSafe និងឈីប A14 Bionic។' },
  { name: 'iPhone 12', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '4GB', color: 'Black, White, Green, Blue, Purple, (PRODUCT)RED', condition: 'LIKE_NEW', priceUsd: 319, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '6.1-inch Super Retina XDR OLED, Ceramic Shield, 5G, A14 Bionic.', descriptionKm: 'អេក្រង់ OLED 6.1 អ៊ីញ កញ្ចក់ Ceramic Shield, 5G និងឈីប A14។' },
  { name: 'iPhone 12 Pro', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '6GB', color: 'Silver, Graphite, Gold, Pacific Blue', condition: 'LIKE_NEW', priceUsd: 399, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '6.1-inch OLED, Pro camera with LiDAR Scanner, 5G, A14 Bionic.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ កាមេរ៉ា Pro មាន LiDAR Scanner និងឈីប A14។' },
  { name: 'iPhone 12 Pro Max', category: 'iphone', series: 'iPhone 12 – 13', storage: '256GB', ram: '6GB', color: 'Silver, Graphite, Gold, Pacific Blue', condition: 'LIKE_NEW', priceUsd: 459, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: '6.7-inch Super Retina XDR, Sensor-Shift OIS Pro camera, A14 Bionic.', descriptionKm: 'អេក្រង់ 6.7 អ៊ីញ កាមេរ៉ា Pro ធំច្បាស់ និងឈីប A14 Bionic។' },
  { name: 'iPhone 13 mini', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '4GB', color: 'Pink, Blue, Midnight, Starlight, Green, (PRODUCT)RED', condition: 'LIKE_NEW', priceUsd: 359, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '5.4-inch Super Retina XDR, Cinematic Mode, A15 Bionic chip.', descriptionKm: 'អេក្រង់ 5.4 អ៊ីញ មុខងារថត Cinematic Mode និងឈីប A15 Bionic។' },
  { name: 'iPhone 13', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '4GB', color: 'Pink, Blue, Midnight, Starlight, Green, (PRODUCT)RED', condition: 'NEW', priceUsd: 429, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '6.1-inch Super Retina XDR OLED, Diagonal Dual 12MP, A15 Bionic.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ កាមេរ៉ាភ្លោះទ្រេត 12MP និងឈីប A15 Bionic។' },
  { name: 'iPhone 13 Pro', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '6GB', color: 'Graphite, Gold, Silver, Sierra Blue, Alpine Green', condition: 'LIKE_NEW', priceUsd: 519, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: '6.1-inch 120Hz ProMotion OLED, Macro photography, A15 Bionic.', descriptionKm: 'អេក្រង់ 120Hz ProMotion 6.1 អ៊ីញ ថត Macro និងឈីប A15 Bionic។' },
  { name: 'iPhone 13 Pro Max', category: 'iphone', series: 'iPhone 12 – 13', storage: '256GB', ram: '6GB', color: 'Graphite, Gold, Silver, Sierra Blue, Alpine Green', condition: 'LIKE_NEW', priceUsd: 579, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '6.7-inch 120Hz ProMotion OLED, Triple 12MP Pro cameras, A15 Bionic.', descriptionKm: 'អេក្រង់ 6.7 អ៊ីញ 120Hz ProMotion កាមេរ៉ា 3 គ្រាប់ និងឈីប A15។' },
  { name: 'iPhone SE (3rd Generation)', category: 'iphone', series: 'iPhone 12 – 13', storage: '128GB', ram: '4GB', color: 'Midnight, Starlight, (PRODUCT)RED', condition: 'NEW', priceUsd: 249, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: '4.7-inch Retina HD, 5G connectivity, Touch ID, Apple A15 Bionic.', descriptionKm: 'អេក្រង់ 4.7 អ៊ីញ គាំទ្រ 5G មាន Touch ID និងឈីប A15 Bionic។' },

  // ==================== iPhone 14 – iPhone 15 ====================
  { name: 'iPhone 14', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '6GB', color: 'Midnight, Starlight, Blue, Purple, Yellow, (PRODUCT)RED', condition: 'NEW', priceUsd: 519, discountPct: 0, stock: 11, status: 'ACTIVE', descriptionEn: '6.1-inch Super Retina XDR, Photonic Engine, Crash Detection, A15 Bionic.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ Photonic Engine និងឈីប A15 Bionic (5-core GPU)។' },
  { name: 'iPhone 14 Plus', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '6GB', color: 'Midnight, Starlight, Blue, Purple, Yellow, (PRODUCT)RED', condition: 'NEW', priceUsd: 589, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '6.7-inch large Super Retina XDR display with exceptional battery life.', descriptionKm: 'អេក្រង់ធំ 6.7 អ៊ីញ Super Retina XDR និងថ្មកាន់បានយូរ។' },
  { name: 'iPhone 14 Pro', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '6GB', color: 'Space Black, Silver, Gold, Deep Purple', condition: 'LIKE_NEW', priceUsd: 649, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: '6.1-inch Always-On 120Hz display, Dynamic Island, 48MP Main, A16 Bionic.', descriptionKm: 'អេក្រង់ 120Hz មាន Dynamic Island កាមេរ៉ា 48MP និងឈីប A16។' },
  { name: 'iPhone 14 Pro Max', category: 'iphone', series: 'iPhone 14 – 15', storage: '256GB', ram: '6GB', color: 'Space Black, Silver, Gold, Deep Purple', condition: 'LIKE_NEW', priceUsd: 719, discountPct: 5, stock: 10, status: 'ACTIVE', descriptionEn: '6.7-inch Always-On 120Hz OLED, Dynamic Island, 48MP Pro camera, A16.', descriptionKm: 'អេក្រង់ 6.7 អ៊ីញ Dynamic Island កាមេរ៉ា 48MP និងឈីប A16។' },
  { name: 'iPhone 15', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '6GB', color: 'Black, Blue, Green, Yellow, Pink', condition: 'NEW', priceUsd: 649, discountPct: 0, stock: 14, status: 'ACTIVE', descriptionEn: '6.1-inch OLED, Dynamic Island, 48MP camera, USB-C, A16 Bionic.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ Dynamic Island កាមេរ៉ា 48MP រន្ធ USB-C និងឈីប A16។' },
  { name: 'iPhone 15 Plus', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '6GB', color: 'Black, Blue, Green, Yellow, Pink', condition: 'NEW', priceUsd: 739, discountPct: 0, stock: 9, status: 'ACTIVE', descriptionEn: '6.7-inch OLED, Dynamic Island, 48MP camera, USB-C, A16 Bionic.', descriptionKm: 'អេក្រង់ធំ 6.7 អ៊ីញ Dynamic Island កាមេរ៉ា 48MP និងរន្ធ USB-C។' },
  { name: 'iPhone 15 Pro', category: 'iphone', series: 'iPhone 14 – 15', storage: '128GB', ram: '8GB', color: 'Black Titanium, White Titanium, Blue Titanium, Natural Titanium', condition: 'NEW', priceUsd: 879, discountPct: 5, stock: 11, status: 'ACTIVE', descriptionEn: 'Aerospace Titanium, Action button, USB-C 10Gbps, Apple A17 Pro.', descriptionKm: 'តួ Titanium ប៊ូតុង Action រន្ធ USB-C ល្បឿនលឿន និងឈីប A17 Pro។' },
  { name: 'iPhone 15 Pro Max', category: 'iphone', series: 'iPhone 14 – 15', storage: '256GB', ram: '8GB', color: 'Black Titanium, White Titanium, Blue Titanium, Natural Titanium', condition: 'NEW', priceUsd: 999, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '6.7-inch 120Hz OLED, 5x Telephoto zoom, Grade 5 Titanium, A17 Pro.', descriptionKm: 'អេក្រង់ 6.7 អ៊ីញ ហ្ស៊ូម 5x តួ Titanium និងបន្ទះឈីប A17 Pro។' },

  // ==================== iPhone 16 – iPhone 17 ====================
  { name: 'iPhone 16', category: 'iphone', series: 'iPhone 16 – 17', storage: '128GB', ram: '8GB', color: 'Black, White, Pink, Teal, Ultramarine', condition: 'NEW', priceUsd: 729, discountPct: 0, stock: 15, status: 'ACTIVE', descriptionEn: '6.1-inch OLED, Apple A18 chip, Camera Control, Apple Intelligence.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ ឈីប A18 ប៊ូតុង Camera Control និង Apple Intelligence។' },
  { name: 'iPhone 16 Plus', category: 'iphone', series: 'iPhone 16 – 17', storage: '128GB', ram: '8GB', color: 'Black, White, Pink, Teal, Ultramarine', condition: 'NEW', priceUsd: 829, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '6.7-inch OLED, Apple A18 chip, Camera Control, all-day battery.', descriptionKm: 'អេក្រង់ធំ 6.7 អ៊ីញ ឈីប A18 ប៊ូតុង Camera Control និងថ្មកាន់យូរ។' },
  { name: 'iPhone 16 Pro', category: 'iphone', series: 'iPhone 16 – 17', storage: '128GB', ram: '8GB', color: 'Black Titanium, White Titanium, Natural Titanium, Desert Titanium', condition: 'NEW', priceUsd: 929, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '6.3-inch 120Hz OLED, Grade 5 Titanium, 4K 120fps Dolby Vision, A18 Pro.', descriptionKm: 'អេក្រង់ 6.3 អ៊ីញ 120Hz តួ Titanium ថត 4K 120fps និងឈីប A18 Pro។' },
  { name: 'iPhone 16 Pro Max', category: 'iphone', series: 'iPhone 16 – 17', storage: '256GB', ram: '8GB', color: 'Black Titanium, White Titanium, Natural Titanium, Desert Titanium', condition: 'NEW', priceUsd: 1099, discountPct: 0, stock: 14, status: 'ACTIVE', descriptionEn: '6.9-inch 120Hz OLED, Grade 5 Titanium, 5x Telephoto, Apple A18 Pro.', descriptionKm: 'អេក្រង់ 6.9 អ៊ីញ 120Hz តួ Titanium ហ្ស៊ូម 5x និងឈីប A18 Pro។' },
  { name: 'iPhone 16e', category: 'iphone', series: 'iPhone 16 – 17', storage: '128GB', ram: '8GB', color: 'Black, White', condition: 'NEW', priceUsd: 599, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '6.1-inch OLED, Apple A18 chip, 48MP Fusion camera, USB-C, Apple Intelligence.', descriptionKm: 'អេក្រង់ 6.1 អ៊ីញ ឈីប A18 កាមេរ៉ា 48MP Fusion រន្ធ USB-C និង Apple Intelligence។' },
  { name: 'iPhone 17', category: 'iphone', series: 'iPhone 16 – 17', storage: '256GB', ram: '8GB', color: 'Black, White, Mist Blue, Sage, Lavender', condition: 'NEW', priceUsd: 799, discountPct: 0, stock: 16, status: 'ACTIVE', descriptionEn: '6.3-inch 120Hz ProMotion OLED, Apple A19 chip, 256GB base storage.', descriptionKm: 'អេក្រង់ 6.3 អ៊ីញ 120Hz ProMotion ឈីប Apple A19 និងអង្គផ្ទុកចាប់ពី 256GB។' },
  { name: 'iPhone 17 Pro', category: 'iphone', series: 'iPhone 16 – 17', storage: '256GB', ram: '12GB', color: 'Silver, Cosmic Orange, Deep Blue', condition: 'NEW', priceUsd: 1049, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '6.3-inch 120Hz XDR, Ceramic Shield 2, vapor chamber cooling, Apple A19 Pro.', descriptionKm: 'អេក្រង់ 6.3 អ៊ីញ កញ្ចក់ Ceramic Shield 2 ប្រព័ន្ធបន្ថយកម្ដៅថ្មី និងឈីប A19 Pro។' },
  { name: 'iPhone 17 Pro Max', category: 'iphone', series: 'iPhone 16 – 17', storage: '256GB', ram: '12GB', color: 'Silver, Cosmic Orange, Deep Blue', condition: 'NEW', priceUsd: 1199, discountPct: 0, stock: 14, status: 'ACTIVE', descriptionEn: '6.9-inch 120Hz XDR, Apple A19 Pro, 12GB RAM, ProRes RAW.', descriptionKm: 'អេក្រង់ 6.9 អ៊ីញ 120Hz ឈីប Apple A19 Pro RAM 12GB និង ProRes RAW។' },
  { name: 'iPhone 17 Air', category: 'iphone', series: 'iPhone 16 – 17', storage: '256GB', ram: '12GB', color: 'Space Black, Cloud White, Light Gold, Sky Blue', condition: 'NEW', priceUsd: 949, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: 'Ultra-thin 5.6mm titanium frame, 6.5-inch 120Hz OLED, Apple A19 Pro.', descriptionKm: 'រាងស្ដើងបំផុត 5.6mm តួ Titanium អេក្រង់ 6.5 អ៊ីញ 120Hz និងឈីប A19 Pro។' },

  // ==================== iPhone 18 Series ====================
  { name: 'iPhone 18', category: 'iphone', series: 'iPhone 18 Series', storage: 'TBA', ram: 'TBA', color: 'ពណ៌មិនទាន់មានព័ត៌មានបញ្ជាក់', condition: 'NEW', priceUsd: null, discountPct: 0, stock: 0, status: 'COMING_SOON', descriptionEn: 'Coming Soon — Official colors, specifications, and pricing have not yet been confirmed.', descriptionKm: 'មកដល់ឆាប់ៗនេះ — ពណ៌ លក្ខណៈសម្បត្តិ និងតម្លៃផ្លូវការមិនទាន់មានព័ត៌មានបញ្ជាក់នៅឡើយទេ។' },
  { name: 'iPhone 18 Pro', category: 'iphone', series: 'iPhone 18 Series', storage: '256GB', ram: '12GB', color: 'Burgundy, Glacier, Silver, Black', condition: 'NEW', priceUsd: 1149, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '6.3-inch 120Hz LTPO OLED, 2nm Apple A20 Pro chip, 12GB RAM, Wi-Fi 7.', descriptionKm: 'អេក្រង់ 6.3 អ៊ីញ 120Hz ឈីប 2nm Apple A20 Pro RAM 12GB និង Wi-Fi 7។' },
  { name: 'iPhone 18 Pro Max', category: 'iphone', series: 'iPhone 18 Series', storage: '256GB', ram: '12GB', color: 'Burgundy, Glacier, Silver, Black', condition: 'NEW', priceUsd: 1399, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: 'Flagship 6.9-inch 120Hz XDR, 2nm Apple A20 Pro, 12GB RAM, ProRes RAW 120fps.', descriptionKm: 'ម៉ូដែលកំពូល 6.9 អ៊ីញ ឈីប 2nm Apple A20 Pro RAM 12GB និង ProRes RAW 120fps។' },

  // ==================== MacBook Air (M1 – M4) ====================
  { name: 'MacBook Air 13" (M1)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '8GB', color: 'Space Gray, Silver, Gold', condition: 'LIKE_NEW', priceUsd: 549, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '13.3-inch Retina display, fanless design, Apple M1 chip, Touch ID.', descriptionKm: 'អេក្រង់ Retina 13.3 អ៊ីញ រាងស្ដើងគ្មានកង្ហារ ឈីប Apple M1 និង Touch ID។' },
  { name: 'MacBook Air 13" (M2)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '16GB', color: 'Midnight, Starlight, Space Gray, Silver', condition: 'NEW', priceUsd: 899, discountPct: 5, stock: 10, status: 'ACTIVE', descriptionEn: '13.6-inch Liquid Retina display, MagSafe 3, 1080p camera, Apple M2.', descriptionKm: 'អេក្រង់ Liquid Retina 13.6 អ៊ីញ រន្ធសាក MagSafe 3 និងឈីប Apple M2។' },
  { name: 'MacBook Air 15" (M2)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '16GB', color: 'Midnight, Starlight, Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 1049, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '15.3-inch expansive Liquid Retina display, six-speaker sound, Apple M2.', descriptionKm: 'អេក្រង់ធំ 15.3 អ៊ីញ Liquid Retina បំពាក់ Speaker 6 គ្រាប់ និងឈីប M2។' },
  { name: 'MacBook Air 13" (M3)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '16GB', color: 'Midnight, Starlight, Space Gray, Silver', condition: 'NEW', priceUsd: 1049, discountPct: 0, stock: 12, status: 'ACTIVE', descriptionEn: '13.6-inch Liquid Retina, Apple M3 chip, Wi-Fi 6E, dual external display support.', descriptionKm: 'អេក្រង់ 13.6 អ៊ីញ ឈីប Apple M3 គាំទ្រ Wi-Fi 6E និងភ្ជាប់អេក្រង់ក្រៅ ២។' },
  { name: 'MacBook Air 15" (M3)', category: 'macbook', series: 'MacBook Air', storage: '512GB SSD', ram: '16GB', color: 'Midnight, Starlight, Space Gray, Silver', condition: 'NEW', priceUsd: 1349, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '15.3-inch Liquid Retina, Apple M3 chip, up to 18 hours battery life.', descriptionKm: 'អេក្រង់ 15.3 អ៊ីញ ឈីប Apple M3 និងថ្មកាន់បានរហូតដល់ 18 ម៉ោង។' },
  { name: 'MacBook Air 13" (M4)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '16GB', color: 'Sky Blue, Midnight, Starlight, Silver', condition: 'NEW', priceUsd: 999, discountPct: 0, stock: 14, status: 'ACTIVE', descriptionEn: '13.6-inch Liquid Retina, Apple M4 chip, 12MP Center Stage camera, Apple Intelligence.', descriptionKm: 'អេក្រង់ 13.6 អ៊ីញ ឈីប Apple M4 ជំនាន់ថ្មី កាមេរ៉ា 12MP Center Stage និង Apple Intelligence។' },
  { name: 'MacBook Air 15" (M4)', category: 'macbook', series: 'MacBook Air', storage: '256GB SSD', ram: '16GB', color: 'Sky Blue, Midnight, Starlight, Silver', condition: 'NEW', priceUsd: 1199, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '15.3-inch Liquid Retina, Apple M4 chip, 16GB Unified Memory, Sky Blue finish.', descriptionKm: 'អេក្រង់ 15.3 អ៊ីញ ឈីប Apple M4 RAM 16GB និងមានពណ៌ថ្មី Sky Blue។' },

  // ==================== MacBook Pro (M1 – M4 Max) ====================
  { name: 'MacBook Pro 13" (M1)', category: 'macbook', series: 'MacBook Pro', storage: '256GB SSD', ram: '8GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 699, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '13.3-inch Retina display, active cooling, Touch Bar, Apple M1 chip.', descriptionKm: 'អេក្រង់ 13.3 អ៊ីញ មានកង្ហារត្រជាក់ Touch Bar និងឈីប Apple M1។' },
  { name: 'MacBook Pro 14" (M1 Pro)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 1099, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '14.2-inch Liquid Retina XDR 120Hz, Apple M1 Pro, HDMI, SDXC, MagSafe 3.', descriptionKm: 'អេក្រង់ Liquid Retina XDR 120Hz ឈីប M1 Pro រន្ធ HDMI, SDXC និង MagSafe 3។' },
  { name: 'MacBook Pro 16" (M1 Pro / M1 Max)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 1349, discountPct: 0, stock: 5, status: 'ACTIVE', descriptionEn: '16.2-inch Liquid Retina XDR 120Hz, Apple M1 Pro / Max workstation.', descriptionKm: 'អេក្រង់ធំ 16.2 អ៊ីញ XDR 120Hz កម្លាំងខ្លាំងដោយឈីប M1 Pro / Max។' },
  { name: 'MacBook Pro 13" (M2)', category: 'macbook', series: 'MacBook Pro', storage: '256GB SSD', ram: '8GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 849, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '13.3-inch Retina display, Touch Bar, active cooling, Apple M2 chip.', descriptionKm: 'អេក្រង់ 13.3 អ៊ីញ មាន Touch Bar និងកម្លាំងម៉ាស៊ីនឈីប Apple M2។' },
  { name: 'MacBook Pro 14" (M2 Pro)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 1349, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '14.2-inch Liquid Retina XDR 120Hz, Apple M2 Pro, Wi-Fi 6E, HDMI 2.1.', descriptionKm: 'អេក្រង់ 14.2 អ៊ីញ XDR 120Hz ឈីប M2 Pro Wi-Fi 6E និង HDMI 2.1។' },
  { name: 'MacBook Pro 16" (M2 Pro / M2 Max)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Gray, Silver', condition: 'LIKE_NEW', priceUsd: 1699, discountPct: 0, stock: 5, status: 'ACTIVE', descriptionEn: '16.2-inch Liquid Retina XDR 120Hz, Apple M2 Pro / Max, up to 22 hours battery.', descriptionKm: 'អេក្រង់ 16.2 អ៊ីញ XDR 120Hz ឈីប M2 Pro / Max ថ្មកាន់ដល់ 22 ម៉ោង។' },
  { name: 'MacBook Pro 14" (M3)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Gray, Silver', condition: 'NEW', priceUsd: 1399, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '14.2-inch Liquid Retina XDR 120Hz, Apple M3 with hardware Ray Tracing.', descriptionKm: 'អេក្រង់ 14.2 អ៊ីញ XDR 120Hz បំពាក់ឈីប Apple M3 គាំទ្រ Ray Tracing។' },
  { name: 'MacBook Pro 14" (M3 Pro / M3 Max)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '18GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 1799, discountPct: 0, stock: 7, status: 'ACTIVE', descriptionEn: '14.2-inch Liquid Retina XDR, Space Black finish, Apple M3 Pro / Max.', descriptionKm: 'អេក្រង់ 14.2 អ៊ីញ XDR ពណ៌ Space Black និងឈីប Apple M3 Pro / Max។' },
  { name: 'MacBook Pro 16" (M3 Pro / M3 Max)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '18GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 2199, discountPct: 0, stock: 5, status: 'ACTIVE', descriptionEn: '16.2-inch Liquid Retina XDR 120Hz, Space Black, Apple M3 Pro / Max.', descriptionKm: 'អេក្រង់ 16.2 អ៊ីញ XDR 120Hz ពណ៌ Space Black និងឈីប M3 Pro / Max។' },
  { name: 'MacBook Pro 14" (M4)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '16GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 1599, discountPct: 0, stock: 10, status: 'ACTIVE', descriptionEn: '14.2-inch Liquid Retina XDR, Apple M4 chip, 3x Thunderbolt 4, 12MP Center Stage.', descriptionKm: 'អេក្រង់ 14.2 អ៊ីញ XDR ឈីប Apple M4 រន្ធ Thunderbolt 4 ចំនួន ៣ និងកាមេរ៉ា 12MP។' },
  { name: 'MacBook Pro 14" (M4 Pro / M4 Max)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '24GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 1999, discountPct: 0, stock: 8, status: 'ACTIVE', descriptionEn: '14.2-inch XDR, Apple M4 Pro / Max, Thunderbolt 5, 24GB Unified Memory.', descriptionKm: 'អេក្រង់ 14.2 អ៊ីញ XDR ឈីប M4 Pro / Max រន្ធ Thunderbolt 5 និង RAM 24GB។' },
  { name: 'MacBook Pro 16" (M4 Pro)', category: 'macbook', series: 'MacBook Pro', storage: '512GB SSD', ram: '24GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 2499, discountPct: 0, stock: 6, status: 'ACTIVE', descriptionEn: '16.2-inch Liquid Retina XDR workstation with Apple M4 Pro and Thunderbolt 5.', descriptionKm: 'កុំព្យូទ័រកម្រិតអាជីព 16.2 អ៊ីញ XDR ឈីប M4 Pro និង Thunderbolt 5។' },
  { name: 'MacBook Pro 16" (M4 Max)', category: 'macbook', series: 'MacBook Pro', storage: '1TB SSD', ram: '36GB', color: 'Space Black, Silver', condition: 'NEW', priceUsd: 3499, discountPct: 0, stock: 4, status: 'ACTIVE', descriptionEn: 'Flagship 16.2-inch XDR, Apple M4 Max, 36GB RAM, 1TB SSD, Thunderbolt 5.', descriptionKm: 'ម៉ូដែលកំពូល 16.2 អ៊ីញ XDR ឈីប Apple M4 Max RAM 36GB និង SSD 1TB។' }
];

async function main() {
  const defaultAdminHash = await bcrypt.hash('Admin@2026', 10);
  await prisma.user.upsert({
    where: { email: 'admin@applepremiumstore.com' },
    update: { role: 'ADMIN', passwordHash: defaultAdminHash },
    create: {
      fullName: 'Store Admin',
      email: 'admin@applepremiumstore.com',
      passwordHash: defaultAdminHash,
      phone: '+855 12 888 999',
      role: 'ADMIN'
    }
  });

  // ប្ដូរគណនីរបស់អ្នកទៅជា ADMIN ទាំងពេលបង្កើតថ្មី និងពេល Update
  const myHash = await bcrypt.hash('12345678', 10);
  await prisma.user.upsert({
    where: { email: 'Huydaro4142@gmail.com' },
    update: { fullName: 'Huy Daro', passwordHash: myHash, phone: '+855 96 83 70 341', role: 'ADMIN' },
    create: {
      fullName: 'Huy Daro',
      email: 'Huydaro4142@gmail.com',
      passwordHash: myHash,
      phone: '+855 96 83 70 341',
      role: 'ADMIN'
    }
  });

  // ការពារករណីគណនីធ្លាប់ចុះឈ្មោះដោយអក្សរតូច huydaro4142@gmail.com
  await prisma.user.updateMany({
    where: { email: 'huydaro4142@gmail.com' },
    data: { role: 'ADMIN' }
  });

  for (const [key, value] of [['exchange_rate_khr', '4100'], ['delivery_fee_usd', '2.5'], ['free_delivery_usd', '500']]) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }

  const validNames = new Set(products.map((p) => p.name));
  const oldProducts = await prisma.product.findMany();
  for (const op of oldProducts) {
    if (!validNames.has(op.name)) {
      await prisma.product.delete({ where: { id: op.id } }).catch(() => {});
    }
  }

  for (const p of products) {
    const existing = await prisma.product.findFirst({ where: { name: p.name } });
    if (existing) {
      await prisma.product.update({ where: { id: existing.id }, data: p });
    } else {
      await prisma.product.create({ data: p });
    }
  }

  console.log(`Seed complete: ${products.length} products (43 iPhones + 20 MacBooks).`);
}

main().catch(console.error).finally(() => prisma.$disconnect());