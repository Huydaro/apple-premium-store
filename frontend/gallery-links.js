// =============================================================================
// APPLE PREMIUM STORE — OFFICIAL REAL PHOTO CATALOG (63 MODELS)
// Coverage: 43 iPhone Models (iPhone 6s -> iPhone 18 Pro Max) + 20 MacBook Models
// =============================================================================
(() => {
  'use strict';

  const STORAGE_KEY = 'aps_model_media_v2';
  const MAX_GALLERY = 10;

  const GSM = (file) => `https://fdn2.gsmarena.com/vv/bigpic/${file}`;
  const GSMP = (file) => `https://fdn2.gsmarena.com/vv/pics/apple/${file}`;
  const SZK = (file) => `https://cdn.szklodo.pl/assets/phones/${file}`;
  const APPLE_MAC = (id) =>
    `https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/${id}?wid=1000&hei=840&fmt=jpeg&qlt=95`;

  const mapAppleMac = (entries) =>
    Object.fromEntries(entries.map(([color, id]) => [color, APPLE_MAC(id)]));

  // ===========================================================================
  // 1. COMPLETE 63-MODEL OFFICIAL MEDIA CATALOG
  // ===========================================================================
  const MODEL_DATA = {
    // -------------------------------------------------------------------------
    // iPhone 6s – iPhone 11 (14 Models)
    // -------------------------------------------------------------------------
    'iphone 6s': {
      colors: {
        'Space Gray': GSMP('apple-iphone-6s-1.jpg'),
        'Silver': SZK('apple-iphone-6s.webp'),
        'Gold': GSMP('apple-iphone-6s-2.jpg'),
        'Rose Gold': GSMP('apple-iphone-6s-3.jpg')
      },
      extra: [GSM('apple-iphone-6s1.jpg'), GSMP('apple-iphone-6s-4.jpg')]
    },
    'iphone 6s plus': {
      colors: {
        'Space Gray': GSMP('apple-iphone-6s-plus-1.jpg'),
        'Silver': SZK('apple-iphone-6s-plus.webp'),
        'Gold': GSMP('apple-iphone-6s-plus-2.jpg'),
        'Rose Gold': GSMP('apple-iphone-6s-plus-3.jpg')
      },
      extra: [GSM('apple-iphone-6s-plus.jpg'), GSMP('apple-iphone-6s-plus-4.jpg')]
    },
    'iphone 7': {
      colors: {
        'Black': GSMP('apple-iphone-7-1.jpg'),
        'Jet Black': SZK('apple-iphone-7.webp'),
        'Silver': GSMP('apple-iphone-7-2.jpg'),
        'Gold': GSMP('apple-iphone-7-3.jpg'),
        'Rose Gold': GSMP('apple-iphone-7-4.jpg'),
        'Red': GSMP('apple-iphone-7-red.jpg')
      },
      extra: [GSM('apple-iphone-7r4.jpg'), GSMP('apple-iphone-7-5.jpg')]
    },
    'iphone 7 plus': {
      colors: {
        'Black': GSMP('apple-iphone-7-plus-01.jpg'),
        'Jet Black': SZK('apple-iphone-7-plus.webp'),
        'Silver': GSMP('apple-iphone-7-plus-02.jpg'),
        'Gold': GSMP('apple-iphone-7-plus-03.jpg'),
        'Rose Gold': GSMP('apple-iphone-7-plus-04.jpg'),
        'Red': GSMP('apple-iphone-7-plus-red.jpg')
      },
      extra: [GSM('apple-iphone-7-plus-r2.jpg'), GSMP('apple-iphone-7-plus-05.jpg')]
    },
    'iphone 8': {
      colors: {
        'Space Gray': GSMP('apple-iphone-8-1.jpg'),
        'Silver': SZK('apple-iphone-8.webp'),
        'Gold': GSMP('apple-iphone-8-2.jpg'),
        'Red': GSMP('apple-iphone-8-3.jpg')
      },
      extra: [GSM('apple-iphone-8-new.jpg'), GSMP('apple-iphone-8-4.jpg')]
    },
    'iphone 8 plus': {
      colors: {
        'Space Gray': GSMP('apple-iphone-8-plus-0.jpg'),
        'Silver': SZK('apple-iphone-8-plus.webp'),
        'Gold': GSMP('apple-iphone-8-plus-1.jpg'),
        'Red': GSMP('apple-iphone-8-plus-2.jpg')
      },
      extra: [GSM('apple-iphone-8-plus-new.jpg'), GSMP('apple-iphone-8-plus-3.jpg')]
    },
    'iphone x': {
      colors: {
        'Space Gray': GSMP('apple-iphone-x-new-1.jpg'),
        'Silver': SZK('apple-iphone-x.webp')
      },
      extra: [GSM('apple-iphone-x.jpg'), GSMP('apple-iphone-x-new-2.jpg')]
    },
    'iphone xr': {
      colors: {
        'Black': GSMP('apple-iphone-xr-1.jpg'),
        'White': SZK('apple-iphone-xr.webp'),
        'Blue': GSMP('apple-iphone-xr-2.jpg'),
        'Yellow': GSMP('apple-iphone-xr-3.jpg'),
        'Coral': GSMP('apple-iphone-xr-4.jpg'),
        'Red': GSM('apple-iphone-xr-new.jpg')
      },
      extra: [GSMP('apple-iphone-xr-5.jpg')]
    },
    'iphone xs': {
      colors: {
        'Space Gray': GSMP('apple-iphone-xs-1.jpg'),
        'Silver': SZK('apple-iphone-xs.webp'),
        'Gold': GSMP('apple-iphone-xs-2.jpg')
      },
      extra: [GSM('apple-iphone-xs-new.jpg'), GSMP('apple-iphone-xs-3.jpg')]
    },
    'iphone xs max': {
      colors: {
        'Space Gray': GSMP('apple-iphone-xs-max-1.jpg'),
        'Silver': SZK('apple-iphone-xs-max.webp'),
        'Gold': GSMP('apple-iphone-xs-max-2.jpg')
      },
      extra: [GSM('apple-iphone-xs-max-new1.jpg'), GSMP('apple-iphone-xs-max-3.jpg')]
    },
    'iphone 11': {
      colors: {
        'Black': GSMP('apple-iphone-11-1.jpg'),
        'White': SZK('apple-iphone-11.webp'),
        'Green': GSMP('apple-iphone-11-2.jpg'),
        'Yellow': GSMP('apple-iphone-11-3.jpg'),
        'Purple': GSMP('apple-iphone-11-4.jpg'),
        'Red': GSM('apple-iphone-11.jpg')
      },
      extra: [GSMP('apple-iphone-11-5.jpg')]
    },
    'iphone 11 pro': {
      colors: {
        'Silver': GSMP('apple-iphone-11-pro-1.jpg'),
        'Space Gray': SZK('apple-iphone-11-pro.webp'),
        'Gold': GSMP('apple-iphone-11-pro-2.jpg'),
        'Midnight Green': GSMP('apple-iphone-11-pro-3.jpg')
      },
      extra: [GSM('apple-iphone-11-pro.jpg'), GSMP('apple-iphone-11-pro-4.jpg')]
    },
    'iphone 11 pro max': {
      colors: {
        'Silver': GSMP('apple-iphone-11-pro-max-1.jpg'),
        'Space Gray': SZK('apple-iphone-11-pro-max.webp'),
        'Gold': GSMP('apple-iphone-11-pro-max-2.jpg'),
        'Midnight Green': GSMP('apple-iphone-11-pro-max-3.jpg')
      },
      extra: [GSM('apple-iphone-11-pro-max-.jpg'), GSMP('apple-iphone-11-pro-max-4.jpg')]
    },
    'iphone se 2nd generation': {
      colors: {
        'Black': GSMP('apple-iphone-se-2020-1.jpg'),
        'White': SZK('apple-iphone-se-2020.webp'),
        '(PRODUCT)RED': GSMP('apple-iphone-se-2020-2.jpg')
      },
      extra: [GSM('apple-iphone-se-2020.jpg'), GSMP('apple-iphone-se-2020-3.jpg')]
    },

    // -------------------------------------------------------------------------
    // iPhone 12 – iPhone 13 (9 Models)
    // -------------------------------------------------------------------------
    'iphone 12 mini': {
      colors: {
        'Black': GSMP('apple-iphone-12-mini-1.jpg'),
        'White': SZK('apple-iphone-12-mini.webp'),
        'Green': GSMP('apple-iphone-12-mini-2.jpg'),
        'Blue': GSMP('apple-iphone-12-mini-3.jpg'),
        'Purple': GSMP('apple-iphone-12-mini-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-12-mini.jpg')
      },
      extra: [GSMP('apple-iphone-12-mini-5.jpg')]
    },
    'iphone 12': {
      colors: {
        'Black': GSMP('apple-iphone-12-1.jpg'),
        'White': SZK('apple-iphone-12.webp'),
        'Green': GSMP('apple-iphone-12-2.jpg'),
        'Blue': GSMP('apple-iphone-12-3.jpg'),
        'Purple': GSMP('apple-iphone-12-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-12.jpg')
      },
      extra: [GSMP('apple-iphone-12-5.jpg')]
    },
    'iphone 12 pro': {
      colors: {
        'Silver': GSMP('apple-iphone-12-pro-1.jpg'),
        'Graphite': SZK('apple-iphone-12-pro.webp'),
        'Gold': GSMP('apple-iphone-12-pro-2.jpg'),
        'Pacific Blue': GSMP('apple-iphone-12-pro-3.jpg')
      },
      extra: [GSM('apple-iphone-12-pro--.jpg'), GSMP('apple-iphone-12-pro-4.jpg')]
    },
    'iphone 12 pro max': {
      colors: {
        'Silver': GSMP('apple-iphone-12-pro-max-1.jpg'),
        'Graphite': SZK('apple-iphone-12-pro-max.webp'),
        'Gold': GSMP('apple-iphone-12-pro-max-2.jpg'),
        'Pacific Blue': GSMP('apple-iphone-12-pro-max-3.jpg')
      },
      extra: [GSM('apple-iphone-12-pro-max-.jpg'), GSMP('apple-iphone-12-pro-max-4.jpg')]
    },
    'iphone 13 mini': {
      colors: {
        'Pink': GSMP('apple-iphone-13-mini-1.jpg'),
        'Blue': SZK('apple-iphone-13-mini.webp'),
        'Midnight': GSMP('apple-iphone-13-mini-2.jpg'),
        'Starlight': GSMP('apple-iphone-13-mini-3.jpg'),
        'Green': GSMP('apple-iphone-13-mini-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-13-mini.jpg')
      },
      extra: [GSMP('apple-iphone-13-mini-5.jpg')]
    },
    'iphone 13': {
      colors: {
        'Pink': GSMP('apple-iphone-13-1.jpg'),
        'Blue': SZK('apple-iphone-13.webp'),
        'Midnight': GSMP('apple-iphone-13-2.jpg'),
        'Starlight': GSMP('apple-iphone-13-3.jpg'),
        'Green': GSMP('apple-iphone-13-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-13.jpg')
      },
      extra: [GSMP('apple-iphone-13-5.jpg')]
    },
    'iphone 13 pro': {
      colors: {
        'Graphite': GSMP('apple-iphone-13-pro-1.jpg'),
        'Gold': SZK('apple-iphone-13-pro.webp'),
        'Silver': GSMP('apple-iphone-13-pro-2.jpg'),
        'Sierra Blue': GSMP('apple-iphone-13-pro-3.jpg'),
        'Alpine Green': GSMP('apple-iphone-13-pro-4.jpg')
      },
      extra: [GSM('apple-iphone-13-pro.jpg'), GSMP('apple-iphone-13-pro-5.jpg')]
    },
    'iphone 13 pro max': {
      colors: {
        'Graphite': GSMP('apple-iphone-13-pro-max-1.jpg'),
        'Gold': SZK('apple-iphone-13-pro-max.webp'),
        'Silver': GSMP('apple-iphone-13-pro-max-2.jpg'),
        'Sierra Blue': GSMP('apple-iphone-13-pro-max-3.jpg'),
        'Alpine Green': GSMP('apple-iphone-13-pro-max-4.jpg')
      },
      extra: [GSM('apple-iphone-13-pro-max.jpg'), GSMP('apple-iphone-13-pro-max-5.jpg')]
    },
    'iphone se 3rd generation': {
      colors: {
        'Midnight': GSMP('apple-iphone-se-2022-1.jpg'),
        'Starlight': SZK('apple-iphone-se-2022.webp'),
        '(PRODUCT)RED': GSMP('apple-iphone-se-2022-2.jpg')
      },
      extra: [GSM('apple-iphone-se-2022.jpg'), GSMP('apple-iphone-se-2022-3.jpg')]
    },

    // -------------------------------------------------------------------------
    // iPhone 14 – iPhone 15 (8 Models)
    // -------------------------------------------------------------------------
    'iphone 14': {
      colors: {
        'Midnight': GSMP('apple-iphone-14-1.jpg'),
        'Starlight': SZK('apple-iphone-14.webp'),
        'Blue': GSMP('apple-iphone-14-2.jpg'),
        'Purple': GSMP('apple-iphone-14-3.jpg'),
        'Yellow': GSMP('apple-iphone-14-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-14.jpg')
      },
      extra: [GSMP('apple-iphone-14-5.jpg')]
    },
    'iphone 14 plus': {
      colors: {
        'Midnight': GSMP('apple-iphone-14-plus-1.jpg'),
        'Starlight': SZK('apple-iphone-14-plus.webp'),
        'Blue': GSMP('apple-iphone-14-plus-2.jpg'),
        'Purple': GSMP('apple-iphone-14-plus-3.jpg'),
        'Yellow': GSMP('apple-iphone-14-plus-4.jpg'),
        '(PRODUCT)RED': GSM('apple-iphone-14-plus.jpg')
      },
      extra: [GSMP('apple-iphone-14-plus-5.jpg')]
    },
    'iphone 14 pro': {
      colors: {
        'Space Black': GSMP('apple-iphone-14-pro-1.jpg'),
        'Silver': SZK('apple-iphone-14-pro.webp'),
        'Gold': GSMP('apple-iphone-14-pro-2.jpg'),
        'Deep Purple': GSMP('apple-iphone-14-pro-4.jpg')
      },
      extra: [GSM('apple-iphone-14-pro.jpg'), GSMP('apple-iphone-14-pro-3.jpg')]
    },
    'iphone 14 pro max': {
      colors: {
        'Space Black': GSMP('apple-iphone-14-pro-max-1.jpg'),
        'Silver': SZK('apple-iphone-14-pro-max.webp'),
        'Gold': GSMP('apple-iphone-14-pro-max-2.jpg'),
        'Deep Purple': GSMP('apple-iphone-14-pro-max-3.jpg')
      },
      extra: [GSM('apple-iphone-14-pro-max-.jpg'), GSMP('apple-iphone-14-pro-max-4.jpg')]
    },
    'iphone 15': {
      colors: {
        'Black': GSMP('apple-iphone-15-1.jpg'),
        'Blue': SZK('apple-iphone-15.webp'),
        'Green': GSMP('apple-iphone-15-2.jpg'),
        'Yellow': GSMP('apple-iphone-15-3.jpg'),
        'Pink': GSMP('apple-iphone-15-4.jpg')
      },
      extra: [GSM('apple-iphone-15.jpg'), GSMP('apple-iphone-15-5.jpg')]
    },
    'iphone 15 plus': {
      colors: {
        'Black': GSMP('apple-iphone-15-plus-1.jpg'),
        'Blue': SZK('apple-iphone-15-plus.webp'),
        'Green': GSMP('apple-iphone-15-plus-2.jpg'),
        'Yellow': GSMP('apple-iphone-15-plus-3.jpg'),
        'Pink': GSMP('apple-iphone-15-plus-4.jpg')
      },
      extra: [GSM('apple-iphone-15-plus-.jpg'), GSMP('apple-iphone-15-plus-5.jpg')]
    },
    'iphone 15 pro': {
      colors: {
        'Black Titanium': GSMP('apple-iphone-15-pro-1.jpg'),
        'White Titanium': SZK('apple-iphone-15-pro.webp'),
        'Blue Titanium': GSMP('apple-iphone-15-pro-2.jpg'),
        'Natural Titanium': GSMP('apple-iphone-15-pro-3.jpg')
      },
      extra: [GSM('apple-iphone-15-pro.jpg'), GSMP('apple-iphone-15-pro-4.jpg')]
    },
    'iphone 15 pro max': {
      colors: {
        'Black Titanium': GSMP('apple-iphone-15-pro-max-1.jpg'),
        'White Titanium': SZK('apple-iphone-15-pro-max.webp'),
        'Blue Titanium': GSMP('apple-iphone-15-pro-max-2.jpg'),
        'Natural Titanium': GSMP('apple-iphone-15-pro-max-3.jpg')
      },
      extra: [GSM('apple-iphone-15-pro-max.jpg'), GSMP('apple-iphone-15-pro-max-4.jpg')]
    },

    // -------------------------------------------------------------------------
    // iPhone 16 – iPhone 17 (9 Models)
    // -------------------------------------------------------------------------
    'iphone 16': {
      colors: {
        'Black': GSMP('apple-iphone-16-1.jpg'),
        'White': SZK('apple-iphone-16.webp'),
        'Pink': GSMP('apple-iphone-16-2.jpg'),
        'Teal': GSMP('apple-iphone-16-3.jpg'),
        'Ultramarine': GSMP('apple-iphone-16-4.jpg')
      },
      extra: [GSM('apple-iphone-16.jpg'), GSMP('apple-iphone-16-5.jpg')]
    },
    'iphone 16 plus': {
      colors: {
        'Black': GSMP('apple-iphone-16-plus-1.jpg'),
        'White': SZK('apple-iphone-16-plus.webp'),
        'Pink': GSMP('apple-iphone-16-plus-2.jpg'),
        'Teal': GSMP('apple-iphone-16-plus-3.jpg'),
        'Ultramarine': GSMP('apple-iphone-16-plus-4.jpg')
      },
      extra: [GSM('apple-iphone-16-plus.jpg'), GSMP('apple-iphone-16-plus-5.jpg')]
    },
    'iphone 16 pro': {
      colors: {
        'Black Titanium': GSMP('apple-iphone-16-pro-1.jpg'),
        'White Titanium': SZK('apple-iphone-16-pro.webp'),
        'Natural Titanium': GSMP('apple-iphone-16-pro-2.jpg'),
        'Desert Titanium': GSMP('apple-iphone-16-pro-3.jpg')
      },
      extra: [GSM('apple-iphone-16-pro.jpg'), GSMP('apple-iphone-16-pro-4.jpg')]
    },
    'iphone 16 pro max': {
      colors: {
        'Black Titanium': GSMP('apple-iphone-16-pro-max-1.jpg'),
        'White Titanium': SZK('apple-iphone-16-pro-max.webp'),
        'Natural Titanium': GSMP('apple-iphone-16-pro-max-2.jpg'),
        'Desert Titanium': GSMP('apple-iphone-16-pro-max-3.jpg')
      },
      extra: [GSM('apple-iphone-16-pro-max.jpg'), GSMP('apple-iphone-16-pro-max-4.jpg')]
    },
    'iphone 16e': {
      colors: {
        'Black': GSMP('apple-iphone-16e-1.jpg'),
        'White': SZK('apple-iphone-16e.webp')
      },
      extra: [GSM('apple-iphone-16e.jpg'), GSMP('apple-iphone-16e-2.jpg')]
    },
    'iphone 17': {
      colors: {
        'Black': GSMP('apple-iphone-17-1.jpg'),
        'White': SZK('apple-iphone-17.webp'),
        'Mist Blue': GSMP('apple-iphone-17-2.jpg'),
        'Sage': GSMP('apple-iphone-17-3.jpg'),
        'Lavender': GSMP('apple-iphone-17-4.jpg')
      },
      extra: [GSM('apple-iphone-17.jpg')]
    },
    'iphone 17 pro': {
      colors: {
        'Silver': GSMP('apple-iphone-17-pro-1.jpg'),
        'Cosmic Orange': SZK('apple-iphone-17-pro.webp'),
        'Deep Blue': GSMP('apple-iphone-17-pro-2.jpg')
      },
      extra: [GSM('apple-iphone-17-pro.jpg'), GSMP('apple-iphone-17-pro-3.jpg')]
    },
    'iphone 17 pro max': {
      colors: {
        'Silver': GSMP('apple-iphone-17-pro-max-1.jpg'),
        'Cosmic Orange': SZK('apple-iphone-17-pro-max.webp'),
        'Deep Blue': GSMP('apple-iphone-17-pro-max-2.jpg')
      },
      extra: [GSM('apple-iphone-17-pro-max.jpg'), GSMP('apple-iphone-17-pro-max-3.jpg')]
    },
    'iphone 17 air': {
      colors: {
        'Space Black': GSMP('apple-iphone-air-1.jpg'),
        'Cloud White': SZK('apple-iphone-air.webp'),
        'Light Gold': GSMP('apple-iphone-air-2.jpg'),
        'Sky Blue': GSMP('apple-iphone-air-3.jpg')
      },
      extra: [GSM('apple-iphone-air.jpg')]
    },

    // -------------------------------------------------------------------------
    // iPhone 18 Series (3 Models)
    // -------------------------------------------------------------------------
    'iphone 18': {
      colors: {
        'ពណ៌មិនទាន់មានព័ត៌មានបញ្ជាក់': ''
      },
      extra: []
    },
    'iphone 18 pro': {
      colors: {
        'Burgundy': 'https://cellpluspty.com/cdn/shop/files/iphone-18-pro-finish-select-202609-6-3inch-burgundy.webp?v=1790113564',
        'Glacier': 'https://fdn.gsmarena.com/imgroot/reviews/26/apple-iphone-18-pro/-728x314/gsmarena_004.jpg',
        'Silver': 'https://www.ozitelecom.com.au/wp-content/uploads/2026/09/iphone-18-pro-finish-select-202609-6-9inch-silver-scaled.webp',
        'Black': 'https://cellpluspty.com/cdn/shop/files/iphone-18-pro-finish-select-202609-6-9inch-black.webp?v=1790113567'
      },
      extra: [
        'https://i0.wp.com/spider-mac.com/wp-content/uploads/2026/09/banner-iPhone-18-Pro.jpeg?fit=1200%2C675&ssl=1',
        GSMP('apple-iphone-18-pro-1.jpg'),
        SZK('apple-iphone-18-pro.webp'),
        GSM('apple-iphone-18-pro.jpg')
      ]
    },
    'iphone 18 pro max': {
      colors: {
        'Burgundy': 'https://cellpluspty.com/cdn/shop/files/iphone-18-pro-finish-select-202609-6-9inch-burgundy.webp?v=1790113567',
        'Glacier': 'https://fdn.gsmarena.com/imgroot/reviews/26/apple-iphone-18-pro/-728x314/gsmarena_004.jpg',
        'Silver': 'https://www.ozitelecom.com.au/wp-content/uploads/2026/09/iphone-18-pro-finish-select-202609-6-9inch-silver-scaled.webp',
        'Black': 'https://cellpluspty.com/cdn/shop/files/iphone-18-pro-finish-select-202609-6-9inch-black.webp?v=1790113567'
      },
      extra: [
        'https://i0.wp.com/spider-mac.com/wp-content/uploads/2026/09/banner-iPhone-18-Pro.jpeg?fit=1200%2C675&ssl=1',
        GSMP('apple-iphone-18-pro-max-1.jpg'),
        SZK('apple-iphone-18-pro-max.webp'),
        GSM('apple-iphone-18-pro-max.jpg')
      ]
    },

    // -------------------------------------------------------------------------
    // MacBook Air M1 – M4 (7 Models)
    // -------------------------------------------------------------------------
    'macbook air 13 m1': {
      colors: mapAppleMac([
        ['Space Gray', 'macbook-air-space-gray-select-201810'],
        ['Silver', 'macbook-air-silver-select-201810'],
        ['Gold', 'macbook-air-gold-select-201810']
      ]),
      extra: [
        APPLE_MAC('macbook-air-gallery3-20201110'),
        APPLE_MAC('macbook-air-gallery1-20201110')
      ]
    },
    'macbook air 13 m2': {
      colors: mapAppleMac([
        ['Midnight', 'macbook-air-midnight-select-20220606'],
        ['Starlight', 'macbook-air-starlight-select-20220606'],
        ['Space Gray', 'macbook-air-spacegray-select-20220606'],
        ['Silver', 'macbook-air-silver-select-20220606']
      ]),
      extra: [
        APPLE_MAC('macbook-air-midnight-gallery1-20220606'),
        APPLE_MAC('macbook-air-midnight-gallery2-20220606')
      ]
    },
    'macbook air 15 m2': {
      colors: mapAppleMac([
        ['Midnight', 'mba15-midnight-select-202306'],
        ['Starlight', 'mba15-starlight-select-202306'],
        ['Space Gray', 'mba15-spacegray-select-202306'],
        ['Silver', 'mba15-silver-select-202306']
      ]),
      extra: []
    },
    'macbook air 13 m3': {
      colors: mapAppleMac([
        ['Midnight', 'mba13-midnight-select-202402'],
        ['Starlight', 'mba13-starlight-select-202402'],
        ['Space Gray', 'mba13-spacegray-select-202402'],
        ['Silver', 'mba13-silver-select-202402']
      ]),
      extra: []
    },
    'macbook air 15 m3': {
      colors: mapAppleMac([
        ['Midnight', 'mba15-midnight-select-202402'],
        ['Starlight', 'mba15-starlight-select-202402'],
        ['Space Gray', 'mba15-spacegray-select-202402'],
        ['Silver', 'mba15-silver-select-202402']
      ]),
      extra: []
    },
    'macbook air 13 m4': {
      colors: mapAppleMac([
        ['Sky Blue', 'mba13-skyblue-select-202503'],
        ['Midnight', 'mba13-midnight-select-202503'],
        ['Starlight', 'mba13-starlight-select-202503'],
        ['Silver', 'mba13-silver-select-202503']
      ]),
      extra: [APPLE_MAC('mba13-midnight-select-202402')]
    },
    'macbook air 15 m4': {
      colors: mapAppleMac([
        ['Sky Blue', 'mba15-skyblue-select-202503'],
        ['Midnight', 'mba15-midnight-select-202503'],
        ['Starlight', 'mba15-starlight-select-202503'],
        ['Silver', 'mba15-silver-select-202503']
      ]),
      extra: [APPLE_MAC('mba15-midnight-select-202402')]
    },

    // -------------------------------------------------------------------------
    // MacBook Pro M1 – M4 Max (13 Models)
    // -------------------------------------------------------------------------
    'macbook pro 13 m1': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp-spacegray-select-202011'],
        ['Silver', 'mbp-silver-select-202011']
      ]),
      extra: []
    },
    'macbook pro 14 m1 pro': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp14-spacegray-select-202110'],
        ['Silver', 'mbp14-silver-select-202110']
      ]),
      extra: [APPLE_MAC('refurb-mbp14-space-m1-2021')]
    },
    'macbook pro 16 m1 pro m1 max': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp16-spacegray-select-202110'],
        ['Silver', 'mbp16-silver-select-202110']
      ]),
      extra: []
    },
    'macbook pro 13 m2': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp-spacegray-select-202206'],
        ['Silver', 'mbp-silver-select-202206']
      ]),
      extra: []
    },
    'macbook pro 14 m2 pro': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp14-spacegray-select-202301'],
        ['Silver', 'mbp14-silver-select-202301']
      ]),
      extra: []
    },
    'macbook pro 16 m2 pro m2 max': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp16-spacegray-select-202301'],
        ['Silver', 'mbp16-silver-select-202301']
      ]),
      extra: []
    },
    'macbook pro 14 m3': {
      colors: mapAppleMac([
        ['Space Gray', 'mbp14-spacegray-select-202310'],
        ['Silver', 'mbp14-silver-select-202310']
      ]),
      extra: []
    },
    'macbook pro 14 m3 pro m3 max': {
      colors: mapAppleMac([
        ['Space Black', 'mbp14-spaceblack-select-202310'],
        ['Silver', 'mbp14-silver-select-202310']
      ]),
      extra: []
    },
    'macbook pro 16 m3 pro m3 max': {
      colors: mapAppleMac([
        ['Space Black', 'mbp16-spaceblack-select-202310'],
        ['Silver', 'mbp16-silver-select-202310']
      ]),
      extra: []
    },
    'macbook pro 14 m4': {
      colors: mapAppleMac([
        ['Space Black', 'mbp14-spaceblack-select-202410'],
        ['Silver', 'mbp14-silver-select-202410']
      ]),
      extra: [
        APPLE_MAC('mbp14-spaceblack-gallery1-202410'),
        APPLE_MAC('mbp14-spaceblack-gallery2-202410'),
        APPLE_MAC('mbp14-spaceblack-gallery3-202410')
      ]
    },
    'macbook pro 14 m4 pro m4 max': {
      colors: mapAppleMac([
        ['Space Black', 'mbp14-spaceblack-select-202410'],
        ['Silver', 'mbp14-silver-select-202410']
      ]),
      extra: [
        APPLE_MAC('mbp14-spaceblack-gallery1-202410'),
        APPLE_MAC('mbp14-spaceblack-gallery2-202410')
      ]
    },
    'macbook pro 16 m4 pro': {
      colors: mapAppleMac([
        ['Space Black', 'mbp16-spaceblack-select-202410'],
        ['Silver', 'mbp16-silver-select-202410']
      ]),
      extra: [
        APPLE_MAC('mbp16-spaceblack-gallery1-202410'),
        APPLE_MAC('mbp16-spaceblack-gallery2-202410'),
        APPLE_MAC('mbp16-spaceblack-gallery3-202410')
      ]
    },
    'macbook pro 16 m4 max': {
      colors: mapAppleMac([
        ['Space Black', 'mbp16-spaceblack-select-202410'],
        ['Silver', 'mbp16-silver-select-202410']
      ]),
      extra: [
        APPLE_MAC('mbp16-spaceblack-gallery1-202410'),
        APPLE_MAC('mbp16-spaceblack-gallery2-202410')
      ]
    }
  };

  // ===========================================================================
  // 2. OFFICIAL APPLE FINISH COLOR SWATCHES
  // ===========================================================================
  const COLOR_HEX = {
    'space gray': '#535150', 'silver': '#e3e4e5', 'gold': '#f1d8b5', 'rose gold': '#e6c3be',
    'black': '#1d1d1f', 'jet black': '#09090b', 'red': '#c81d25', '(product)red': '#c81d25',
    'white': '#f8f8fa', 'blue': '#2b6cb0', 'yellow': '#f6d55c', 'coral': '#ff6e5a',
    'green': '#a4dbc0', 'purple': '#d1c4e9', 'midnight green': '#4e5851', 'graphite': '#54524f',
    'pacific blue': '#2d4e5c', 'pink': '#f8d0cf', 'midnight': '#1f2630', 'starlight': '#f3f1eb',
    'sierra blue': '#9bb5ce', 'alpine green': '#576856', 'space black': '#2b2a2d',
    'deep purple': '#594f63', 'black titanium': '#2c2c2e', 'white titanium': '#efeee9',
    'blue titanium': '#3d4552', 'natural titanium': '#bab5ad', 'desert titanium': '#bfa48f',
    'teal': '#98b8b6', 'ultramarine': '#6477d4', 'mist blue': '#b8cbe0', 'sage': '#a6b79f',
    'lavender': '#d6c9e8', 'cosmic orange': '#d96b38', 'deep blue': '#1e3557',
    'cloud white': '#f5f5f7', 'light gold': '#efe2c6', 'sky blue': '#b7d5ec',
    'burgundy': '#6b1d2f', 'glacier': '#d8eaf2'
  };

  // ===========================================================================
  // 3. HELPER FUNCTIONS (SYNCED WITH index.html & admin.html)
  // ===========================================================================
  const normalizeModelKey = (name) =>
    String(name || '')
      .toLowerCase()
      .replace(/["'()\/-]/g, ' ')
      .replace(/\binch\b/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const parseColors = (colorStr) =>
    String(colorStr || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  const getColorHex = (name) =>
    COLOR_HEX[String(name || '').toLowerCase().trim()] || '#d2d2d7';

  const getSavedModelOverrides = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  };

  const saveModelMedia = (modelName, colorsObj, extraArr) => {
    const key = normalizeModelKey(modelName);
    if (!key) return;
    const all = getSavedModelOverrides();
    const cleanColors = {};
    for (const [k, v] of Object.entries(colorsObj || {})) {
      cleanColors[k] = String(v || '').trim();
    }
    all[key] = {
      colors: cleanColors,
      extra: (extraArr || []).map((u) => String(u || '').trim()).filter(Boolean)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  };

  const resolveModelEntry = (modelName) => {
    const key = normalizeModelKey(modelName);
    if (MODEL_DATA[key]) return { key, entry: MODEL_DATA[key] };

    const sortedKeys = Object.keys(MODEL_DATA).sort((a, b) => b.length - a.length);
    for (const mk of sortedKeys) {
      if (key.includes(mk)) return { key: mk, entry: MODEL_DATA[mk] };
    }
    return { key, entry: { colors: {}, extra: [] } };
  };

  const findColorValue = (obj, colorName) => {
    if (!obj || !colorName) return '';
    if (obj[colorName]) return String(obj[colorName]).trim();
    const target = colorName.toLowerCase().trim();
    for (const [k, v] of Object.entries(obj)) {
      if (k.toLowerCase().trim() === target && v) return String(v).trim();
    }
    return '';
  };

  const getMergedModelMedia = (p) => {
    const { key, entry } = resolveModelEntry(p?.name);
    const override = getSavedModelOverrides()[key];
    const productColors = parseColors(p?.color);
    const baseColors = Object.keys(entry.colors || {});
    const colorList = productColors.length ? productColors : baseColors;

    const colors = {};
    for (const c of colorList) {
      const hasOv = override?.colors && Object.prototype.hasOwnProperty.call(override.colors, c);
      colors[c] = hasOv ? String(override.colors[c] || '').trim() : findColorValue(entry.colors, c);
    }

    const extra = (override && Array.isArray(override.extra)
      ? override.extra
      : entry.extra || []
    ).map((u) => String(u || '').trim()).filter(Boolean);

    return { colors, extra };
  };

  const getProductGalleryItems = (p) => {
    const { colors, extra } = getMergedModelMedia(p);
    const items = [];
    const seen = new Set();

    for (const [colorName, url] of Object.entries(colors)) {
      if (url && !seen.has(url)) {
        seen.add(url);
        items.push({ url, label: colorName });
      }
    }
    for (const url of extra) {
      if (url && !seen.has(url)) {
        seen.add(url);
        items.push({ url, label: p?.name || 'Apple' });
      }
    }
    return items.slice(0, MAX_GALLERY);
  };

  const getProductGallery = (p) => getProductGalleryItems(p).map((item) => item.url);

  const getColorImageUrl = (p, colorName) => {
    const { colors } = getMergedModelMedia(p);
    return findColorValue(colors, colorName) || getProductGallery(p)[0] || '';
  };

  Object.assign(window, {
    MODEL_DATA,
    COLOR_HEX,
    normalizeModelKey,
    parseColors,
    getColorHex,
    getSavedModelOverrides,
    saveModelMedia,
    getMergedModelMedia,
    getProductGalleryItems,
    getProductGallery,
    getColorImageUrl
  });
})();