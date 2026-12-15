// =============================================================================
// APPLE PREMIUM STORE — SYNCED MEDIA CATALOG (MySQL ProductImage + Local)
// Updated: 2026-12-15T13:28:30.244Z
// =============================================================================
(() => {
  'use strict';

  const STORAGE_KEY = 'aps_model_media_v2';
  const MAX_GALLERY = 10;

  const MODEL_DATA = {
  "iphone 6s": {
    "colors": {
      "Space Gray": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-6s-1.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-6s.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-6s-2.jpg",
      "Rose Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-6s-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-6s1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-6s-4.jpg"
    ]
  },
  "iphone 6s plus": {
    "colors": {
      "Space Gray": "/images/iphone-6s-plus/space-gray-1797341265987-1226.jpg",
      "Silver": "/images/iphone-6s-plus/silver-1797341289713-7610.jpg",
      "Gold": "/images/iphone-6s-plus/gold-1797341280824-5066.jpg",
      "Rose Gold": "/images/iphone-6s-plus/rose-gold-1797341301172-9554.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-6s-plus.jpg"
    ]
  },
  "iphone 7": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-1.jpg",
      "Jet Black": "https://cdn.szklodo.pl/assets/phones/apple-iphone-7.webp",
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-2.jpg",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-3.jpg",
      "Rose Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-4.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-red.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-7r4.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-5.jpg"
    ]
  },
  "iphone 7 plus": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-01.jpg",
      "Jet Black": "https://cdn.szklodo.pl/assets/phones/apple-iphone-7-plus.webp",
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-02.jpg",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-03.jpg",
      "Rose Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-04.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-red.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-7-plus-r2.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-7-plus-05.jpg"
    ]
  },
  "iphone 8": {
    "colors": {
      "Space Gray": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-1.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-8.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-2.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8-new.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-4.jpg"
    ]
  },
  "iphone 8 plus": {
    "colors": {
      "Space Gray": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-plus-0.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-8-plus.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-plus-1.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-plus-2.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8-plus-new.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-8-plus-3.jpg"
    ]
  },
  "iphone x": {
    "colors": {
      "Space Gray": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-x-new-1.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-x.webp"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-x.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-x-new-2.jpg"
    ]
  },
  "iphone xr": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xr-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-xr.webp",
      "Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xr-2.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xr-3.jpg",
      "Coral": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xr-4.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xr-new.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xr-5.jpg"
    ]
  },
  "iphone xs": {
    "colors": {
      "Space Gray": "/images/iphone-xs/space-gray-1797341061680-4655.jpg",
      "Silver": "/images/iphone-xs/silver-1797341082478-5828.jpg",
      "Gold": "/images/iphone-xs/gold-1797341086500-9642.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xs-new.jpg",
      "/images/iphone-xs/extra-2-1797341102876-5714.jpg",
      "/images/iphone-xs/extra-3-1797341102899-8803.jpg"
    ]
  },
  "iphone xs max": {
    "colors": {
      "Space Gray": "/images/iphone-xs-max/space-gray-1797340968357-5442.jpg",
      "Silver": "/images/iphone-xs-max/silver-1797340965642-7112.jpg",
      "Gold": "/images/iphone-xs-max/gold-1797340933834-611.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xs-max-new1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-xs-max-3.jpg"
    ]
  },
  "iphone 11": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-11.webp",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-2.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-3.jpg",
      "Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-4.jpg",
      "Red": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-5.jpg"
    ]
  },
  "iphone 11 pro": {
    "colors": {
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-1.jpg",
      "Space Gray": "https://cdn.szklodo.pl/assets/phones/apple-iphone-11-pro.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-2.jpg",
      "Midnight Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-4.jpg"
    ]
  },
  "iphone 11 pro max": {
    "colors": {
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-max-1.jpg",
      "Space Gray": "https://cdn.szklodo.pl/assets/phones/apple-iphone-11-pro-max.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-max-2.jpg",
      "Midnight Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-max-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro-max-.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-11-pro-max-4.jpg"
    ]
  },
  "iphone se 2nd generation": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2020-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-se-2020.webp",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2020-2.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2020.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2020-3.jpg"
    ]
  },
  "iphone 12 mini": {
    "colors": {
      "Black": "/images/iphone-12-mini/black-1797340698152-3609.jpg",
      "White": "/images/iphone-12-mini/white-1797340702040-3414.jpg",
      "Green": "/images/iphone-12-mini/green-1797340706055-182.jpg",
      "Blue": "/images/iphone-12-mini/blue-1797340710333-5917.jpg",
      "Purple": "/images/iphone-12-mini/purple-1797340715213-1851.jpg",
      "(PRODUCT)RED": "/images/iphone-12-mini/product-red-1797340718293-9725.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-mini-5.jpg"
    ]
  },
  "iphone 12": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-12.webp",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-2.jpg",
      "Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-3.jpg",
      "Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-4.jpg",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-5.jpg"
    ]
  },
  "iphone 12 pro": {
    "colors": {
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-1.jpg",
      "Graphite": "https://cdn.szklodo.pl/assets/phones/apple-iphone-12-pro.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-2.jpg",
      "Pacific Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro--.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-4.jpg"
    ]
  },
  "iphone 12 pro max": {
    "colors": {
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-max-1.jpg",
      "Graphite": "https://cdn.szklodo.pl/assets/phones/apple-iphone-12-pro-max.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-max-2.jpg",
      "Pacific Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-max-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro-max-.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-12-pro-max-4.jpg"
    ]
  },
  "iphone 13 mini": {
    "colors": {
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-mini-1.jpg",
      "Blue": "https://cdn.szklodo.pl/assets/phones/apple-iphone-13-mini.webp",
      "Midnight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-mini-2.jpg",
      "Starlight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-mini-3.jpg",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-mini-4.jpg",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-mini.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-mini-5.jpg"
    ]
  },
  "iphone 13": {
    "colors": {
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-1.jpg",
      "Blue": "https://cdn.szklodo.pl/assets/phones/apple-iphone-13.webp",
      "Midnight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-2.jpg",
      "Starlight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-3.jpg",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-4.jpg",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-5.jpg"
    ]
  },
  "iphone 13 pro": {
    "colors": {
      "Graphite": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-1.jpg",
      "Gold": "https://cdn.szklodo.pl/assets/phones/apple-iphone-13-pro.webp",
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-2.jpg",
      "Sierra Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-3.jpg",
      "Alpine Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-5.jpg"
    ]
  },
  "iphone 13 pro max": {
    "colors": {
      "Graphite": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-max-1.jpg",
      "Gold": "https://cdn.szklodo.pl/assets/phones/apple-iphone-13-pro-max.webp",
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-max-2.jpg",
      "Sierra Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-max-3.jpg",
      "Alpine Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-max-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro-max.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-pro-max-5.jpg"
    ]
  },
  "iphone se 3rd generation": {
    "colors": {
      "Midnight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2022-1.jpg",
      "Starlight": "https://cdn.szklodo.pl/assets/phones/apple-iphone-se-2022.webp",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2022-2.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2022.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-se-2022-3.jpg"
    ]
  },
  "iphone 14": {
    "colors": {
      "Midnight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-1.jpg",
      "Starlight": "https://cdn.szklodo.pl/assets/phones/apple-iphone-14.webp",
      "Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-2.jpg",
      "Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-3.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-4.jpg",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-5.jpg"
    ]
  },
  "iphone 14 plus": {
    "colors": {
      "Midnight": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-plus-1.jpg",
      "Starlight": "https://cdn.szklodo.pl/assets/phones/apple-iphone-14-plus.webp",
      "Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-plus-2.jpg",
      "Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-plus-3.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-plus-4.jpg",
      "(PRODUCT)RED": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-plus.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-plus-5.jpg"
    ]
  },
  "iphone 14 pro": {
    "colors": {
      "Space Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-1.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-14-pro.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-2.jpg",
      "Deep Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-3.jpg"
    ]
  },
  "iphone 14 pro max": {
    "colors": {
      "Space Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-max-1.jpg",
      "Silver": "https://cdn.szklodo.pl/assets/phones/apple-iphone-14-pro-max.webp",
      "Gold": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-max-2.jpg",
      "Deep Purple": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-max-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro-max-.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-14-pro-max-4.jpg"
    ]
  },
  "iphone 15": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-1.jpg",
      "Blue": "https://cdn.szklodo.pl/assets/phones/apple-iphone-15.webp",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-2.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-3.jpg",
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-5.jpg"
    ]
  },
  "iphone 15 plus": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-1.jpg",
      "Blue": "https://cdn.szklodo.pl/assets/phones/apple-iphone-15-plus.webp",
      "Green": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-2.jpg",
      "Yellow": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-3.jpg",
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-plus-.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-plus-5.jpg"
    ]
  },
  "iphone 15 pro": {
    "colors": {
      "Black Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-1.jpg",
      "White Titanium": "https://cdn.szklodo.pl/assets/phones/apple-iphone-15-pro.webp",
      "Blue Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-2.jpg",
      "Natural Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-4.jpg"
    ]
  },
  "iphone 15 pro max": {
    "colors": {
      "Black Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg",
      "White Titanium": "https://cdn.szklodo.pl/assets/phones/apple-iphone-15-pro-max.webp",
      "Blue Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-2.jpg",
      "Natural Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-3.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-4.jpg"
    ]
  },
  "iphone 16": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-16.webp",
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-2.jpg",
      "Teal": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-3.jpg",
      "Ultramarine": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-5.jpg"
    ]
  },
  "iphone 16 plus": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-plus-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-16-plus.webp",
      "Pink": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-plus-2.jpg",
      "Teal": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-plus-3.jpg",
      "Ultramarine": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-plus-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-plus.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-plus-5.jpg"
    ]
  },
  "iphone 16 pro": {
    "colors": {
      "Black Titanium": "/images/iphone-16-pro/black-titanium-1797340458925-2085.jpg",
      "White Titanium": "/images/iphone-16-pro/white-titanium-1797340463710-3895.jpg",
      "Natural Titanium": "/images/iphone-16-pro/natural-titanium-1797340429522-2228.jpg",
      "Desert Titanium": "/images/iphone-16-pro/desert-titanium-1797340436301-1258.jpg"
    },
    "extra": [
      "/images/iphone-16-pro/extra-1-1797340453298-7706.jpg",
      "/images/iphone-16-pro/extra-2-1797340453321-932.jpg",
      "/images/iphone-16-pro/extra-3-1797340453338-1549.jpg",
      "/images/iphone-16-pro/extra-4-1797340453352-4965.jpg",
      "/images/iphone-16-pro/extra-5-1797340453368-9228.jpg"
    ]
  },
  "iphone 16 pro max": {
    "colors": {
      "Black Titanium": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg",
      "White Titanium": "/images/iphone-16-pro-max/white-titanium-1797339647826-2718.jpg",
      "Natural Titanium": "/images/iphone-16-pro-max/natural-titanium-1797339655951-3850.jpg",
      "Desert Titanium": "/images/iphone-16-pro-max/desert-titanium-1797339659086-721.jpg"
    },
    "extra": [
      "/images/iphone-16-pro-max/extra-1-1797339679202-3030.jpg",
      "/images/iphone-16-pro-max/extra-2-1797339679236-2003.jpg",
      "/images/iphone-16-pro-max/extra-3-1797339679263-2509.jpg",
      "/images/iphone-16-pro-max/extra-4-1797339679291-5801.jpg",
      "/images/iphone-16-pro-max/extra-5-1797339679345-8046.jpg"
    ]
  },
  "iphone 16e": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16e-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-16e.webp"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16e.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16e-2.jpg"
    ]
  },
  "iphone 17": {
    "colors": {
      "Black": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-1.jpg",
      "White": "https://cdn.szklodo.pl/assets/phones/apple-iphone-17.webp",
      "Mist Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-2.jpg",
      "Sage": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-3.jpg",
      "Lavender": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-4.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17.jpg"
    ]
  },
  "iphone 17 pro": {
    "colors": {
      "Silver": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-pro-1.jpg",
      "Cosmic Orange": "https://cdn.szklodo.pl/assets/phones/apple-iphone-17-pro.webp",
      "Deep Blue": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-pro-2.jpg"
    },
    "extra": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-pro-3.jpg"
    ]
  },
  "iphone 17 pro max": {
    "colors": {
      "Silver": "/images/iphone-17-pro-max/silver-1797339457045-9451.jpg",
      "Cosmic Orange": "https://cdn.szklodo.pl/assets/phones/apple-iphone-17-pro-max.webp",
      "Deep Blue": "/images/iphone-17-pro-max/deep-blue-1797339462651-6847.jpg"
    },
    "extra": [
      "/images/iphone-17-pro-max/extra-1-1797339475222-44.jpg",
      "/images/iphone-17-pro-max/extra-2-1797339475239-3846.jpg",
      "/images/iphone-17-pro-max/extra-3-1797339475257-8133.jpg",
      "/images/iphone-17-pro-max/extra-4-1797339475269-9234.jpg"
    ]
  },
  "iphone 17 air": {
    "colors": {
      "Space Black": "/images/iphone-17-air/space-black-1797339987060-8922.jpg",
      "Cloud White": "/images/iphone-17-air/cloud-white-1797339994378-5161.jpg",
      "Light Gold": "/images/iphone-17-air/light-gold-1797339999575-845.jpg",
      "Sky Blue": "/images/iphone-17-air/sky-blue-1797340006322-7810.jpg"
    },
    "extra": [
      "/images/iphone-17-air/extra-1-1797340018227-6232.jpg",
      "/images/iphone-17-air/extra-2-1797340018251-924.jpg",
      "/images/iphone-17-air/extra-3-1797340018269-6810.jpg",
      "/images/iphone-17-air/extra-4-1797340018285-2170.jpg",
      "/images/iphone-17-air/extra-5-1797340018302-7281.jpg",
      "/images/iphone-17-air/extra-6-1797340018318-2714.jpg"
    ]
  },
  "iphone 18": {
    "colors": {
      "ប្រាក់": ""
    },
    "extra": [
      "/images/iphone-18/extra-1-1797337855333-3314.jpg",
      "/images/iphone-18/extra-2-1797337990307-6473.jpg"
    ]
  },
  "iphone 18 pro": {
    "colors": {
      "Burgundy": "/images/iphone-18-pro/burgundy-1797337690880-1735.jpg",
      "Glacier": "/images/iphone-18-pro/glacier-1797337693898-7181.jpg",
      "Silver": "/images/iphone-18-pro/silver-1797337696750-2076.jpg",
      "Black": "/images/iphone-18-pro/black-1797337699310-2731.jpg"
    },
    "extra": [
      "/images/iphone-18-pro/extra-1-1797337717104-1502.jpg",
      "/images/iphone-18-pro/extra-2-1797337717118-1919.jpg",
      "/images/iphone-18-pro/extra-3-1797337717135-5722.jpg",
      "/images/iphone-18-pro/extra-4-1797337717157-4512.jpg"
    ]
  },
  "iphone 18 pro max": {
    "colors": {
      "Burgundy": "/images/iphone-18-pro-max/burgundy-1797337247986-9869.jpg",
      "Glacier": "/images/iphone-18-pro-max/glacier-1797337238614-2096.jpg",
      "Silver": "/images/iphone-18-pro-max/silver-1797337241747-9701.jpg",
      "Black": "/images/iphone-18-pro-max/black-1797337245007-343.jpg"
    },
    "extra": [
      "https://cdn.szklodo.pl/assets/phones/apple-iphone-18-pro-max.webp"
    ]
  },
  "macbook air 13 m1": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-space-gray-select-201810?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-silver-select-201810?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Gold": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-gold-select-201810?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-gallery3-20201110?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-gallery1-20201110?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook air 13 m2": {
    "colors": {
      "Midnight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Starlight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-starlight-select-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-spacegray-select-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-silver-select-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-gallery1-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-gallery2-20220606?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook air 15 m2": {
    "colors": {
      "Midnight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202306?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Starlight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-starlight-select-202306?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-spacegray-select-202306?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-silver-select-202306?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook air 13 m3": {
    "colors": {
      "Midnight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-midnight-select-202402?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Starlight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-starlight-select-202402?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-spacegray-select-202402?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-silver-select-202402?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook air 15 m3": {
    "colors": {
      "Midnight": "",
      "Starlight": "",
      "Space Gray": "",
      "Silver": ""
    },
    "extra": [
      "/images/macbook-air-15-m3/extra-1-1797337078877-7888.jpg",
      "/images/macbook-air-15-m3/extra-2-1797337078921-467.jpg",
      "/images/macbook-air-15-m3/extra-3-1797337078974-7201.jpg",
      "/images/macbook-air-15-m3/extra-4-1797337079007-4846.jpg",
      "/images/macbook-air-15-m3/extra-5-1797337079032-7149.jpg",
      "/images/macbook-air-15-m3/extra-6-1797337079064-3351.jpg"
    ]
  },
  "macbook air 13 m4": {
    "colors": {
      "Sky Blue": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-skyblue-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Midnight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-midnight-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Starlight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-starlight-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-silver-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-midnight-select-202402?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook air 15 m4": {
    "colors": {
      "Sky Blue": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-skyblue-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Midnight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Starlight": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-starlight-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-silver-select-202503?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 13 m1": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202011?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-silver-select-202011?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 14 m1 pro": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202110?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202110?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/refurb-mbp14-space-m1-2021?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook pro 16 m1 pro m1 max": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202110?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 13 m2": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202206?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-silver-select-202206?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 14 m2 pro": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202301?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 16 m2 pro m2 max": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202301?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202301?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 14 m3": {
    "colors": {
      "Space Gray": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202310?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 14 m3 pro m3 max": {
    "colors": {
      "Space Black": "/images/macbook-pro-14-m3-pro-m3-max/space-black-1797337404507-4756.jpg",
      "Silver": "/images/macbook-pro-14-m3-pro-m3-max/silver-1797337412677-8552.jpg"
    },
    "extra": [
      "/images/macbook-pro-14-m3-pro-m3-max/silver-2-1797337412703-2203.jpg"
    ]
  },
  "macbook pro 16 m3 pro m3 max": {
    "colors": {
      "Space Black": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-select-202310?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202310?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": []
  },
  "macbook pro 14 m4": {
    "colors": {
      "Space Black": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery1-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery2-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery3-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook pro 14 m4 pro m4 max": {
    "colors": {
      "Space Black": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery1-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery2-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "macbook pro 16 m4 pro": {
    "colors": {
      "Space Black": "/images/macbook-pro-16-m4-pro/space-black-1797339029869-6942.jpg",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-gallery1-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-gallery2-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-gallery3-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "/images/macbook-pro-16-m4-pro/extra-4-1797339034258-8612.jpg"
    ]
  },
  "macbook pro 16 m4 max": {
    "colors": {
      "Space Black": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "Silver": "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    },
    "extra": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-gallery1-202410?wid=1000&hei=840&fmt=jpeg&qlt=95",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-gallery2-202410?wid=1000&hei=840&fmt=jpeg&qlt=95"
    ]
  },
  "iphone duo": {
    "colors": {
      "Black": "/images/iphone-duo/black-1797261034630-4602.jpg",
      "Silver": "/images/iphone-duo/silver-1797261034643-7805.jpg",
      "Gold": "/images/iphone-duo/gold-1797261034653-6471.jpg"
    },
    "extra": [
      "/images/iphone-duo/extra-4-1797261034665-2429.jpg",
      "/images/iphone-duo/extra-2-1797262798262-3935.jpg",
      "/images/iphone-duo/extra-3-1797262798292-9148.jpg",
      "/images/iphone-duo/extra-4-1797262798313-5383.jpg",
      "/images/iphone-duo/extra-5-1797262798331-4720.jpg",
      "/images/iphone-duo/extra-6-1797262798367-9379.jpg"
    ]
  }
};

  const COLOR_HEX = {
  "space gray": "#535150",
  "silver": "#e3e4e5",
  "gold": "#f1d8b5",
  "rose gold": "#e6c3be",
  "black": "#1d1d1f",
  "jet black": "#09090b",
  "red": "#c81d25",
  "(product)red": "#c81d25",
  "white": "#f8f8fa",
  "blue": "#2b6cb0",
  "yellow": "#f6d55c",
  "coral": "#ff6e5a",
  "green": "#a4dbc0",
  "purple": "#d1c4e9",
  "midnight green": "#4e5851",
  "graphite": "#54524f",
  "pacific blue": "#2d4e5c",
  "pink": "#f8d0cf",
  "midnight": "#1f2630",
  "starlight": "#f3f1eb",
  "sierra blue": "#9bb5ce",
  "alpine green": "#576856",
  "space black": "#2b2a2d",
  "deep purple": "#594f63",
  "black titanium": "#2c2c2e",
  "white titanium": "#efeee9",
  "blue titanium": "#3d4552",
  "natural titanium": "#bab5ad",
  "desert titanium": "#bfa48f",
  "teal": "#98b8b6",
  "ultramarine": "#6477d4",
  "mist blue": "#b8cbe0",
  "sage": "#a6b79f",
  "lavender": "#d6c9e8",
  "cosmic orange": "#d96b38",
  "deep blue": "#1e3557",
  "cloud white": "#f5f5f7",
  "light gold": "#efe2c6",
  "sky blue": "#b7d5ec",
  "burgundy": "#6b1d2f",
  "glacier": "#d8eaf2"
};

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

    // 1. ទាញរូបភាពពី MySQL ProductImage (DataGrip) ជាអាទិភាពទី ១
    const dbImages = Array.isArray(p?.images) ? p.images : [];
    const dbColors = {};
    const dbExtra = [];
    for (const img of dbImages) {
      if (!img?.imageUrl) continue;
      if (img.color) dbColors[img.color] = img.imageUrl;
      else dbExtra.push(img.imageUrl);
    }

    const colors = {};
    for (const c of colorList) {
      const fromDb = findColorValue(dbColors, c);
      if (fromDb) {
        colors[c] = fromDb;
      } else if (dbImages.length > 0) {
        colors[c] = '';
      } else {
        const hasOv = override?.colors && Object.prototype.hasOwnProperty.call(override.colors, c);
        colors[c] = hasOv ? String(override.colors[c] || '').trim() : findColorValue(entry.colors, c);
      }
    }

    const extra = dbImages.length > 0
      ? dbExtra
      : (override && Array.isArray(override.extra) ? override.extra : entry.extra || [])
          .map((u) => String(u || '').trim())
          .filter(Boolean);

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
