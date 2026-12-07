const categories = [
  [
    "olive-oil",
    "زيت الزيتون",
    "oil-plastic-group",
    "Olive Oil"
  ],
  [
    "pantry",
    "مطبخ الهنا – أساسيات المطبخ",
    "oil-plastic-group",
    "Kitchen Essentials"
  ],
  [
    "spread",
    "الإسبريدات والطحينة",
    "pack-21",
    "Spreads & Tahini"
  ],
  [
    "honey",
    "عسل الهنا ومنتجات الخلية",
    "honey-citrus-offer",
    "Honey & Honeycomb"
  ],
  [
    "nuts",
    "سناكس الهنا – التمور والمكسرات",
    "category-nuts-assortment",
    "Dates, Nuts & Snacks"
  ],
  [
    "seeds",
    "البذور والألياف",
    "sku-50",
    "Seeds & Fiber"
  ],
  [
    "flour",
    "الدقيق والشوفان والتلبينة",
    "sku-65",
    "Flour & Grains"
  ],
  [
    "herbs",
    "أعشاب الهنا",
    "sku-68",
    "Herbs & Botanicals"
  ],
  [
    "sweeteners",
    "حلا الهنا – المحليات والكاكاو",
    "sku-76",
    "Sweeteners & Cocoa"
  ],
  [
    "spices",
    "توابل الهنا والأملاح",
    "sku-92",
    "Spices & Salts"
  ],
  [
    "natural-oils",
    "عناية الهنا – العناية الطبيعية",
    "sku-94",
    "Natural Care"
  ],
  [
    "bundles",
    "باقات الهنا",
    "breakfast",
    "Hana Bundles"
  ]
];

const products = [
  {
    "id": "sku-1",
    "name": "سمنة بلدي جاموسي",
    "category": "pantry",
    "image": "pack-1",
    "options": [
      [
        "٥٠٠ جم",
        480,
        500,
        1,
        null
      ]
    ],
    "allergen": "يحتوي على مكونات ألبان.",
    "nameEn": "Buffalo Ghee",
    "websiteCategories": [
      "pantry"
    ],
    "masterSkus": {
      "1": "BH-KIT-001"
    }
  },
  {
    "id": "olive",
    "name": "زيت زيتون رَشّة بكر ممتاز",
    "category": "olive-oil",
    "image": "olive",
    "options": [
      [
        "٢٥٠ مل",
        279,
        null,
        2,
        null
      ],
      [
        "٥٠٠ مل",
        499,
        null,
        3,
        null
      ]
    ],
    "nameEn": "Rasha Extra Virgin Olive Oil",
    "websiteCategories": [
      "olive-oil",
      "pantry"
    ],
    "masterSkus": {
      "2": "BH-OIL-004",
      "3": "BH-OIL-005"
    }
  },
  {
    "id": "sku-5",
    "name": "زيت زيتون طَبْخة",
    "category": "olive-oil",
    "image": null,
    "options": [
      [
        "٢٥٠ مل",
        219,
        null,
        5,
        null
      ],
      [
        "٥٠٠ مل",
        349,
        null,
        6,
        null
      ],
      [
        "١ لتر",
        639,
        null,
        7,
        null
      ]
    ],
    "nameEn": "Tabkha Olive Oil",
    "websiteCategories": [
      "olive-oil",
      "pantry"
    ],
    "masterSkus": {
      "5": "BH-OIL-001",
      "6": "BH-OIL-002",
      "7": "BH-OIL-003"
    }
  },
  {
    "id": "sku-8",
    "name": "دقة زعتر",
    "category": "pantry",
    "image": "pack-8",
    "options": [
      [
        "٣٦٠ جم",
        160,
        360,
        8,
        null
      ]
    ],
    "nameEn": "Za'atar Blend",
    "websiteCategories": [
      "pantry",
      "spices"
    ],
    "masterSkus": {
      "8": "BH-KIT-002"
    }
  },
  {
    "id": "sku-9",
    "name": "خل تفاح طبيعي زجاج",
    "category": "pantry",
    "image": "sku-9",
    "options": [
      [
        "٢٥٠ مل",
        135,
        null,
        9,
        "catalog-pack-9"
      ],
      [
        "٥٠٠ مل",
        210,
        null,
        10,
        "catalog-pack-10"
      ]
    ],
    "nameEn": "Apple Cider Vinegar",
    "websiteCategories": [
      "pantry"
    ],
    "masterSkus": {
      "9": "BH-KIT-003",
      "10": "BH-KIT-004"
    }
  },
  {
    "id": "sku-11",
    "name": "خل تفاح طبيعي بلاستيك",
    "category": "pantry",
    "image": null,
    "options": [
      [
        "٣٠٠ مل",
        145,
        null,
        12,
        null
      ],
      [
        "٥٠٠ مل",
        200,
        null,
        11,
        "catalog-pack-11"
      ]
    ],
    "nameEn": "Apple Cider Vinegar",
    "websiteCategories": [
      "pantry"
    ],
    "masterSkus": {
      "11": "BH-KIT-006",
      "12": "BH-KIT-005"
    }
  },
  {
    "id": "sku-13",
    "name": "خل ثوم زجاج",
    "category": "pantry",
    "image": null,
    "options": [
      [
        "٢٥٠ مل",
        125,
        null,
        14,
        null
      ],
      [
        "٥٠٠ مل",
        199,
        null,
        13,
        "catalog-pack-13"
      ]
    ],
    "nameEn": "Garlic Vinegar",
    "websiteCategories": [
      "pantry"
    ],
    "masterSkus": {
      "13": "BH-KIT-008",
      "14": "BH-KIT-007"
    }
  },
  {
    "id": "sku-15",
    "name": "خل عنب زجاج",
    "category": "pantry",
    "image": "sku-15",
    "options": [
      [
        "٢٥٠ مل",
        135,
        null,
        16,
        "catalog-pack-16"
      ],
      [
        "٥٠٠ مل",
        210,
        null,
        15,
        "catalog-pack-15"
      ]
    ],
    "nameEn": "Grape Vinegar",
    "websiteCategories": [
      "pantry"
    ],
    "masterSkus": {
      "15": "BH-KIT-010",
      "16": "BH-KIT-009"
    }
  },
  {
    "id": "sku-17",
    "name": "سبريد شوكولاتة دارك سادة",
    "category": "spread",
    "image": null,
    "options": [
      [
        "٣٥٠ جم",
        250,
        350,
        17,
        null
      ]
    ],
    "nameEn": "Dark Chocolate Spread",
    "websiteCategories": [
      "spread",
      "sweeteners"
    ],
    "masterSkus": {
      "17": "BH-SPR-001"
    }
  },
  {
    "id": "sku-18",
    "name": "سبريد كابتشينو",
    "category": "spread",
    "image": "pack-18",
    "options": [
      [
        "٢٠٠ جم",
        150,
        200,
        18,
        null
      ]
    ],
    "nameEn": "Cappuccino Spread",
    "websiteCategories": [
      "spread"
    ],
    "masterSkus": {
      "18": "BH-SPR-002"
    }
  },
  {
    "id": "sku-19",
    "name": "سبريد قهوة دارك",
    "category": "spread",
    "image": null,
    "options": [
      [
        "٢٠٠ جم",
        150,
        200,
        19,
        null
      ]
    ],
    "nameEn": "Dark Coffee Spread",
    "websiteCategories": [
      "spread"
    ],
    "masterSkus": {
      "19": "BH-SPR-003"
    }
  },
  {
    "id": "sku-20",
    "name": "بديل النوتيلا الصحي",
    "category": "spread",
    "image": null,
    "options": [
      [
        "٣٥٠ جم",
        250,
        350,
        20,
        null
      ]
    ],
    "nameEn": "Chocolate Hazelnut Spread",
    "websiteCategories": [
      "spread",
      "sweeteners"
    ],
    "masterSkus": {
      "20": "BH-SPR-004"
    }
  },
  {
    "id": "peanut",
    "name": "زبدة فول سوداني كريمي",
    "category": "spread",
    "image": "pack-21",
    "options": [
      [
        "٢٠٠ جم",
        130,
        200,
        21,
        null
      ]
    ],
    "allergen": "يحتوي على فول سوداني.",
    "nameEn": "Creamy Peanut Butter",
    "websiteCategories": [
      "spread"
    ],
    "masterSkus": {
      "21": "BH-SPR-005"
    }
  },
  {
    "id": "sku-22",
    "name": "زبدة فول سوداني بالشوكولاتة",
    "category": "spread",
    "image": "pack-22",
    "options": [
      [
        "٢٠٠ جم",
        140,
        200,
        22,
        null
      ]
    ],
    "allergen": "يحتوي على فول سوداني.",
    "nameEn": "Chocolate Peanut Butter",
    "websiteCategories": [
      "spread"
    ],
    "masterSkus": {
      "22": "BH-SPR-006"
    }
  },
  {
    "id": "sku-23",
    "name": "طحينة سمسم خام",
    "category": "spread",
    "image": "sku-23",
    "options": [
      [
        "٣٥٠ جم",
        130,
        350,
        23,
        "pack-23"
      ],
      [
        "٧٥٠ جم",
        250,
        750,
        24,
        "tahini-750"
      ]
    ],
    "allergen": "يحتوي على سمسم.",
    "nameEn": "Sesame Tahini",
    "websiteCategories": [
      "pantry",
      "spread"
    ],
    "masterSkus": {
      "23": "BH-SPR-007",
      "24": "BH-SPR-008"
    }
  },
  {
    "id": "sku-25",
    "name": "شمع العسل – لقمة الخلية",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٥٠٠ جم",
        169,
        500,
        25,
        null
      ]
    ],
    "nameEn": "Honeycomb",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "25": "BH-HNY-001"
    }
  },
  {
    "id": "sku-26",
    "name": "عسل السدر",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٢٥٠ جم",
        380,
        250,
        27,
        null
      ],
      [
        "٥٠٠ جم",
        699,
        500,
        26,
        null
      ]
    ],
    "nameEn": "Sidr Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "26": "BH-HNY-003",
      "27": "BH-HNY-002"
    }
  },
  {
    "id": "sku-28",
    "name": "عسل البردقوش",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٣٠٠ جم",
        110,
        300,
        29,
        null
      ],
      [
        "٦٠٠ جم",
        190,
        600,
        28,
        "pack-28"
      ]
    ],
    "nameEn": "Marjoram Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "28": "BH-HNY-005",
      "29": "BH-HNY-004"
    }
  },
  {
    "id": "clover",
    "name": "عسل زهرة البرسيم",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٦٠٠ جم",
        160,
        600,
        31,
        "pack-31"
      ],
      [
        "١ كجم",
        299,
        1000,
        30,
        "pack-30"
      ]
    ],
    "nameEn": "Clover Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "30": "BH-HNY-007",
      "31": "BH-HNY-006"
    }
  },
  {
    "id": "citrus",
    "name": "عسل الموالح",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٦٠٠ جم",
        180,
        600,
        33,
        "honey-citrus-offer"
      ],
      [
        "١ كجم",
        319,
        1000,
        32,
        "pack-32"
      ]
    ],
    "nameEn": "Citrus Blossom Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "32": "BH-HNY-009",
      "33": "BH-HNY-008"
    }
  },
  {
    "id": "sku-34",
    "name": "عسل الأعشاب الجبلي",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٦٠٠ جم",
        199,
        600,
        35,
        "pack-35"
      ],
      [
        "١ كجم",
        349,
        1000,
        34,
        "pack-34"
      ]
    ],
    "nameEn": "Mountain Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "34": "BH-HNY-011",
      "35": "BH-HNY-010"
    }
  },
  {
    "id": "sku-36",
    "name": "عسل حبة البركة",
    "category": "honey",
    "image": null,
    "options": [
      [
        "٦٠٠ جم",
        180,
        600,
        37,
        "pack-37"
      ],
      [
        "١ كجم",
        319,
        1000,
        36,
        "pack-36"
      ]
    ],
    "nameEn": "Black Seed Honey",
    "websiteCategories": [
      "honey"
    ],
    "masterSkus": {
      "36": "BH-HNY-013",
      "37": "BH-HNY-012"
    }
  },
  {
    "id": "dates",
    "name": "تمر القصيم رطب سكري ملكي",
    "category": "nuts",
    "image": null,
    "options": [
      [
        "٥٠٠ جم",
        145,
        500,
        39,
        null
      ],
      [
        "١ كجم",
        280,
        1000,
        38,
        null
      ]
    ],
    "nameEn": "Royal Sukkari Dates",
    "websiteCategories": [
      "nuts",
      "sweeteners"
    ],
    "masterSkus": {
      "38": "BH-NUT-002",
      "39": "BH-NUT-001"
    }
  },
  {
    "id": "sku-40",
    "name": "عين جمل جامبو",
    "category": "nuts",
    "image": "sku-40",
    "options": [
      [
        "١٠٠ جم",
        139,
        100,
        41,
        null
      ],
      [
        "٢٥٠ جم",
        279,
        250,
        40,
        null
      ]
    ],
    "allergen": "يحتوي على عين جمل.",
    "nameEn": "Jumbo Walnuts",
    "websiteCategories": [
      "nuts"
    ],
    "masterSkus": {
      "40": "BH-NUT-004",
      "41": "BH-NUT-003"
    }
  },
  {
    "id": "almonds",
    "name": "لوز محمص",
    "category": "nuts",
    "image": "almonds",
    "options": [
      [
        "١٠٠ جم",
        139,
        100,
        43,
        null
      ],
      [
        "٢٥٠ جم",
        279,
        250,
        42,
        null
      ]
    ],
    "allergen": "يحتوي على لوز.",
    "nameEn": "Roasted Almonds",
    "websiteCategories": [
      "nuts"
    ],
    "masterSkus": {
      "42": "BH-NUT-006",
      "43": "BH-NUT-005"
    }
  },
  {
    "id": "sku-44",
    "name": "كاجو محمص مملح",
    "category": "nuts",
    "image": "sku-44",
    "options": [
      [
        "١٠٠ جم",
        155,
        100,
        45,
        null
      ],
      [
        "٢٥٠ جم",
        309,
        250,
        44,
        null
      ]
    ],
    "allergen": "يحتوي على كاجو.",
    "nameEn": "Roasted Salted Cashews",
    "websiteCategories": [
      "nuts"
    ],
    "masterSkus": {
      "44": "BH-NUT-008",
      "45": "BH-NUT-007"
    }
  },
  {
    "id": "sku-46",
    "name": "فستق محمص مملح",
    "category": "nuts",
    "image": "sku-46",
    "options": [
      [
        "١٠٠ جم",
        175,
        100,
        47,
        null
      ],
      [
        "٢٥٠ جم",
        359,
        250,
        46,
        null
      ]
    ],
    "allergen": "يحتوي على فستق.",
    "nameEn": "Roasted Salted Pistachios",
    "websiteCategories": [
      "nuts"
    ],
    "masterSkus": {
      "46": "BH-NUT-010",
      "47": "BH-NUT-009"
    }
  },
  {
    "id": "nuts",
    "name": "مكسرات مشكلة",
    "category": "nuts",
    "image": "nuts",
    "options": [
      [
        "١٠٠ جم",
        159,
        100,
        49,
        null
      ],
      [
        "٢٥٠ جم",
        319,
        250,
        48,
        null
      ]
    ],
    "allergen": "يحتوي على مكسرات.",
    "nameEn": "Mixed Nuts",
    "websiteCategories": [
      "nuts"
    ],
    "masterSkus": {
      "48": "BH-NUT-012",
      "49": "BH-NUT-011"
    }
  },
  {
    "id": "sku-50",
    "name": "ميكس البذور",
    "category": "seeds",
    "image": "sku-50",
    "options": [
      [
        "١٨٠ جم",
        140,
        180,
        51,
        "pack-51"
      ],
      [
        "٣٨٠ جم",
        260,
        380,
        50,
        "pack-50"
      ]
    ],
    "nameEn": "Seed Mix",
    "websiteCategories": [
      "seeds"
    ],
    "masterSkus": {
      "50": "BH-SED-002",
      "51": "BH-SED-001"
    }
  },
  {
    "id": "sku-52",
    "name": "بذور اليقطين",
    "category": "seeds",
    "image": "sku-52",
    "options": [
      [
        "١٧٠ جم",
        160,
        170,
        53,
        "sku-53"
      ],
      [
        "٣٥٠ جم",
        290,
        350,
        52,
        "sku-52"
      ]
    ],
    "nameEn": "Pumpkin Seeds",
    "websiteCategories": [
      "nuts",
      "seeds"
    ],
    "masterSkus": {
      "52": "BH-SED-004",
      "53": "BH-SED-003"
    }
  },
  {
    "id": "sku-54",
    "name": "بذور دوار الشمس",
    "category": "seeds",
    "image": "sku-54",
    "options": [
      [
        "١٥٠ جم",
        110,
        150,
        55,
        "sku-55"
      ],
      [
        "٣٠٠ جم",
        190,
        300,
        54,
        "sku-54"
      ]
    ],
    "nameEn": "Sunflower Seeds",
    "websiteCategories": [
      "nuts",
      "seeds"
    ],
    "masterSkus": {
      "54": "BH-SED-006",
      "55": "BH-SED-005"
    }
  },
  {
    "id": "sku-56",
    "name": "بذور الشيا",
    "category": "seeds",
    "image": "sku-56",
    "options": [
      [
        "١٨٠ جم",
        120,
        180,
        56,
        null
      ]
    ],
    "nameEn": "Chia Seeds",
    "websiteCategories": [
      "seeds"
    ],
    "masterSkus": {
      "56": "BH-SED-007"
    }
  },
  {
    "id": "sku-57",
    "name": "بذور الكتان",
    "category": "seeds",
    "image": "sku-57",
    "options": [
      [
        "١٨٠ جم",
        60,
        180,
        58,
        "sku-58"
      ],
      [
        "٣٥٠ جم",
        99,
        350,
        57,
        "sku-57"
      ]
    ],
    "nameEn": "Flaxseeds",
    "websiteCategories": [
      "seeds"
    ],
    "masterSkus": {
      "57": "BH-SED-009",
      "58": "BH-SED-008"
    }
  },
  {
    "id": "sku-59",
    "name": "صمغ عربي",
    "category": "seeds",
    "image": "sku-59",
    "options": [
      [
        "٢٠٠ جم",
        210,
        200,
        59,
        null
      ]
    ],
    "nameEn": "Gum Arabic",
    "websiteCategories": [
      "seeds"
    ],
    "masterSkus": {
      "59": "BH-SED-010"
    }
  },
  {
    "id": "sku-60",
    "name": "قشور السيليوم",
    "category": "seeds",
    "image": "pack-60",
    "options": [
      [
        "١٠٠ جم",
        240,
        100,
        60,
        null
      ]
    ],
    "nameEn": "Psyllium Husk",
    "websiteCategories": [
      "seeds"
    ],
    "masterSkus": {
      "60": "BH-SED-011"
    }
  },
  {
    "id": "sku-61",
    "name": "دقيق اللوز",
    "category": "flour",
    "image": "pack-61",
    "options": [
      [
        "٥٠٠ جم",
        230,
        500,
        61,
        null
      ]
    ],
    "allergen": "يحتوي على لوز.",
    "nameEn": "Almond Flour",
    "websiteCategories": [
      "flour"
    ],
    "masterSkus": {
      "61": "BH-FLR-001"
    }
  },
  {
    "id": "sku-62",
    "name": "تلبينة – دقيق الشعير",
    "category": "flour",
    "image": "sku-62",
    "options": [
      [
        "١٢٥ جم",
        70,
        125,
        63,
        null
      ],
      [
        "٢٥٠ جم",
        130,
        250,
        62,
        null
      ]
    ],
    "allergen": "يحتوي على شعير.",
    "nameEn": "Talbina Barley Flour",
    "websiteCategories": [
      "flour"
    ],
    "masterSkus": {
      "62": "BH-FLR-006",
      "63": "BH-FLR-005"
    }
  },
  {
    "id": "sku-64",
    "name": "دقيق جوز الهند",
    "category": "flour",
    "image": "pack-64",
    "options": [
      [
        "٥٠٠ جم",
        120,
        500,
        64,
        null
      ]
    ],
    "nameEn": "Coconut Flour",
    "websiteCategories": [
      "flour"
    ],
    "masterSkus": {
      "64": "BH-FLR-002"
    }
  },
  {
    "id": "sku-65",
    "name": "شوفان كامل الحبة",
    "category": "flour",
    "image": "pack-65",
    "options": [
      [
        "٥٠٠ جم",
        100,
        500,
        65,
        null
      ]
    ],
    "nameEn": "Whole Grain Oats",
    "websiteCategories": [
      "flour"
    ],
    "masterSkus": {
      "65": "BH-FLR-003"
    }
  },
  {
    "id": "sku-66",
    "name": "دقيق الشوفان",
    "category": "flour",
    "image": "pack-66",
    "options": [
      [
        "٥٠٠ جم",
        110,
        500,
        66,
        null
      ]
    ],
    "nameEn": "Oat Flour",
    "websiteCategories": [
      "flour"
    ],
    "masterSkus": {
      "66": "BH-FLR-004"
    }
  },
  {
    "id": "sku-68",
    "name": "شاي الأنوثة",
    "category": "herbs",
    "image": "sku-68",
    "options": [
      [
        "٣٠٠ مل",
        130,
        null,
        68,
        null
      ]
    ],
    "nameEn": "Herbal Tea for Women",
    "websiteCategories": [
      "herbs"
    ],
    "masterSkus": {
      "68": "BH-HRB-001"
    }
  },
  {
    "id": "sku-69",
    "name": "مورينجا",
    "category": "herbs",
    "image": null,
    "options": [
      [
        "١٢٥ جم",
        90,
        125,
        69,
        null
      ]
    ],
    "nameEn": "Moringa",
    "websiteCategories": [
      "herbs"
    ],
    "masterSkus": {
      "69": "BH-HRB-002"
    }
  },
  {
    "id": "sku-70",
    "name": "أشواجندا",
    "category": "herbs",
    "image": "pack-70",
    "options": [
      [
        "١١٠ جم",
        180,
        110,
        70,
        null
      ]
    ],
    "nameEn": "Ashwagandha",
    "websiteCategories": [
      "herbs"
    ],
    "masterSkus": {
      "70": "BH-HRB-003"
    }
  },
  {
    "id": "sku-71",
    "name": "قسط هندي",
    "category": "herbs",
    "image": "sku-71",
    "options": [
      [
        "١٠٠ جم",
        140,
        100,
        71,
        null
      ]
    ],
    "nameEn": "Indian Costus",
    "websiteCategories": [
      "herbs"
    ],
    "masterSkus": {
      "71": "BH-HRB-004"
    }
  },
  {
    "id": "sku-72",
    "name": "سدر مطحون",
    "category": "natural-oils",
    "image": "sku-72",
    "options": [
      [
        "١٢٥ جم",
        80,
        125,
        73,
        null
      ],
      [
        "٢٥٠ جم",
        140,
        250,
        72,
        null
      ]
    ],
    "nameEn": "Sidr Powder",
    "websiteCategories": [
      "natural-oils"
    ],
    "masterSkus": {
      "72": "BH-HRB-006",
      "73": "BH-HRB-005"
    }
  },
  {
    "id": "sku-74",
    "name": "زعتر عرايشي",
    "category": "herbs",
    "image": "sku-74",
    "options": [
      [
        "٣٦٠ جم",
        70,
        360,
        74,
        null
      ]
    ],
    "nameEn": "Arish Za'atar",
    "websiteCategories": [
      "pantry",
      "herbs",
      "spices"
    ],
    "masterSkus": {
      "74": "BH-HRB-007"
    }
  },
  {
    "id": "sku-75",
    "name": "جينكو بيلوبا",
    "category": "herbs",
    "image": "sku-75",
    "options": [
      [
        "١٠٠ جم",
        160,
        100,
        75,
        null
      ]
    ],
    "nameEn": "Ginkgo Biloba",
    "websiteCategories": [
      "herbs"
    ],
    "masterSkus": {
      "75": "BH-HRB-008"
    }
  },
  {
    "id": "sku-76",
    "name": "سكر استيفيا",
    "category": "sweeteners",
    "image": "sku-76",
    "options": [
      [
        "٢٥٠ جم",
        210,
        250,
        76,
        null
      ]
    ],
    "nameEn": "Stevia Sweetener",
    "websiteCategories": [
      "flour",
      "sweeteners"
    ],
    "masterSkus": {
      "76": "BH-SWT-001"
    }
  },
  {
    "id": "sku-77",
    "name": "بودرة تمر",
    "category": "sweeteners",
    "image": null,
    "options": [
      [
        "١٨٠ جم",
        110,
        180,
        77,
        null
      ]
    ],
    "nameEn": "Date Powder",
    "websiteCategories": [
      "flour",
      "sweeteners"
    ],
    "masterSkus": {
      "77": "BH-SWT-002"
    }
  },
  {
    "id": "sku-78",
    "name": "كاكاو طبيعي فاتح",
    "category": "sweeteners",
    "image": null,
    "options": [
      [
        "١٠٠ جم",
        140,
        100,
        78,
        null
      ]
    ],
    "nameEn": "Light Cocoa Powder",
    "websiteCategories": [
      "flour",
      "sweeteners"
    ],
    "masterSkus": {
      "78": "BH-SWT-003"
    }
  },
  {
    "id": "sku-79",
    "name": "كاكاو طبيعي غامق",
    "category": "sweeteners",
    "image": "pack-79-dark-cocoa",
    "options": [
      [
        "١٠٠ جم",
        140,
        100,
        79,
        null
      ]
    ],
    "nameEn": "Dark Cocoa Powder",
    "websiteCategories": [
      "flour",
      "sweeteners"
    ],
    "masterSkus": {
      "79": "BH-SWT-004"
    }
  },
  {
    "id": "sku-80",
    "name": "قرفة",
    "category": "spices",
    "image": "sku-80",
    "options": [
      [
        "٧٥ جم",
        60,
        75,
        80,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Cinnamon",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "80": "BH-SPC-001"
    }
  },
  {
    "id": "sku-81",
    "name": "كاري",
    "category": "spices",
    "image": "sku-81",
    "options": [
      [
        "٨٥ جم",
        60,
        85,
        81,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Curry Powder",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "81": "BH-SPC-002"
    }
  },
  {
    "id": "sku-82",
    "name": "كمون",
    "category": "spices",
    "image": "sku-82",
    "options": [
      [
        "٧٥ جم",
        80,
        75,
        82,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Cumin",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "82": "BH-SPC-003"
    }
  },
  {
    "id": "sku-83",
    "name": "كركم",
    "category": "spices",
    "image": "sku-83",
    "options": [
      [
        "١٠٠ جم",
        65,
        100,
        83,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Turmeric",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "83": "BH-SPC-004"
    }
  },
  {
    "id": "sku-84",
    "name": "شطة أسواني",
    "category": "spices",
    "image": "sku-84",
    "options": [
      [
        "٦٠ جم",
        60,
        60,
        84,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Aswan Chili",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "84": "BH-SPC-005"
    }
  },
  {
    "id": "sku-85",
    "name": "فلفل أسود",
    "category": "spices",
    "image": "sku-85",
    "options": [
      [
        "٨٠ جم",
        99,
        80,
        85,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Black Pepper",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "85": "BH-SPC-006"
    }
  },
  {
    "id": "sku-86",
    "name": "كزبرة",
    "category": "spices",
    "image": "sku-86",
    "options": [
      [
        "٦٥ جم",
        50,
        65,
        86,
        null
      ]
    ],
    "imageNote": "صورة العبوة من عرض التوابل.",
    "nameEn": "Coriander",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "86": "BH-SPC-007"
    }
  },
  {
    "id": "sku-87",
    "name": "زنجبيل",
    "category": "spices",
    "image": null,
    "options": [
      [
        "٦٠ جم",
        60,
        60,
        87,
        null
      ]
    ],
    "nameEn": "Ginger",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "87": "BH-SPC-008"
    }
  },
  {
    "id": "sku-88",
    "name": "حبهان بودر",
    "category": "spices",
    "image": "pack-88",
    "options": [
      [
        "٣٠ جم",
        130,
        30,
        88,
        null
      ]
    ],
    "nameEn": "Cardamom Powder",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "88": "BH-SPC-009"
    }
  },
  {
    "id": "sku-89",
    "name": "ملح بحري طبيعي خشن",
    "category": "spices",
    "image": null,
    "options": [
      [
        "٥٠٠ جم",
        45,
        500,
        89,
        null
      ]
    ],
    "nameEn": "Coarse Sea Salt",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "89": "BH-SPC-010"
    }
  },
  {
    "id": "sku-90",
    "name": "ملح بحري طبيعي ناعم",
    "category": "spices",
    "image": null,
    "options": [
      [
        "٥٠٠ جم",
        50,
        500,
        90,
        null
      ]
    ],
    "nameEn": "Fine Sea Salt",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "90": "BH-SPC-011"
    }
  },
  {
    "id": "sku-91",
    "name": "ملح هيمالايا طبيعي خشن",
    "category": "spices",
    "image": null,
    "options": [
      [
        "٥٠٠ جم",
        70,
        500,
        91,
        null
      ]
    ],
    "nameEn": "Coarse Himalayan Salt",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "91": "BH-SPC-012"
    }
  },
  {
    "id": "sku-92",
    "name": "ملح هيمالايا طبيعي ناعم",
    "category": "spices",
    "image": "sku-92",
    "options": [
      [
        "٥٠٠ جم",
        80,
        500,
        92,
        null
      ]
    ],
    "nameEn": "Fine Himalayan Salt",
    "websiteCategories": [
      "spices"
    ],
    "masterSkus": {
      "92": "BH-SPC-013"
    }
  },
  {
    "id": "sku-93",
    "name": "زيت جوز الهند",
    "category": "pantry",
    "image": "sku-93",
    "options": [
      [
        "١٢٥ مل",
        190,
        null,
        93,
        null
      ]
    ],
    "nameEn": "Coconut Oil",
    "websiteCategories": [
      "pantry",
      "natural-oils"
    ],
    "masterSkus": {
      "93": "BH-NAT-003"
    }
  },
  {
    "id": "sku-94",
    "name": "زيت السعد",
    "category": "natural-oils",
    "image": "sku-94",
    "options": [
      [
        "٥٠ مل",
        180,
        null,
        94,
        null
      ]
    ],
    "nameEn": "Cyperus Oil",
    "websiteCategories": [
      "natural-oils"
    ],
    "masterSkus": {
      "94": "BH-NAT-002"
    }
  },
  {
    "id": "sku-95",
    "name": "زيت جوز الهند",
    "category": "pantry",
    "image": null,
    "options": [
      [
        "٢٥٠ مل",
        349,
        null,
        95,
        null
      ]
    ],
    "nameEn": "Coconut Oil",
    "websiteCategories": [
      "pantry",
      "natural-oils"
    ],
    "masterSkus": {
      "95": "BH-NAT-001"
    }
  },
  {
    "id": "breakfast",
    "category": "bundles",
    "image": "breakfast",
    "name": "باقة فطور الهنا",
    "description": "شوفان ٥٠٠ جم، زبدة فول سوداني كريمي ٢٠٠ جم، عسل الموالح ٦٠٠ جم، وقرفة ٧٥ جم. إجمالي الأصناف منفردة ٤٧٠ جنيه.",
    "allergen": "يحتوي على فول سوداني.",
    "options": [
      [
        "٤ منتجات",
        429,
        1375,
        null,
        null
      ]
    ],
    "nameEn": "Hana Breakfast Bundle",
    "websiteCategories": [
      "bundles"
    ],
    "masterSkus": {}
  }
];

// Source SKUs are in the same order as the contents printed on the offer cards.
const honeyOffers = [
  {
    id: "honey-offer-duo",
    name: "الاثنان اللذان لا نستغني عنهما",
    description: "عسل برسيم ١ كجم + عسل موالح ١ كجم.",
    components: [30, 32],
    options: [["عبوتين · ٢ كجم", 569, 2000, null, null]]
  },
  {
    id: "honey-offer-five",
    name: "الخير كله في بيتك",
    description: "برسيم، موالح، حبة البركة، أعشاب جبلي وبردقوش · ٦٠٠ جم من كل نوع.",
    components: [31, 33, 37, 35, 28],
    options: [["٥ عبوات · ٣ كجم", 799, 3000, null, null]]
  },
  {
    id: "honey-offer-kings",
    name: "ملوك العسل",
    description: "عسل سدر ٥٠٠ جم + عسل أعشاب جبلي ٦٠٠ جم + عسل بردقوش ٦٠٠ جم.",
    components: [26, 35, 28],
    options: [["٣ عبوات · ١٫٧ كجم", 999, 1700, null, null]]
  }
];

for (const offer of honeyOffers) {
  offer.category = "bundles";
  offer.image = offer.id;
  products.push(offer);
}

// Master 06/12/2026: legacy IDs remain stable for orders, offers and recipes.
const websiteCategoryOrder = {"olive-oil":["sku-5","olive"],"pantry":["sku-1","sku-5","olive","sku-93","sku-95","sku-8","sku-74","sku-9","sku-11","sku-13","sku-15","sku-23"],"spread":["peanut","sku-22","sku-20","sku-17","sku-18","sku-19","sku-23"],"honey":["clover","citrus","sku-36","sku-34","sku-28","sku-26","sku-25"],"nuts":["dates","nuts","sku-40","almonds","sku-44","sku-46","sku-52","sku-54"],"seeds":["sku-50","sku-52","sku-54","sku-56","sku-57","sku-59","sku-60"],"flour":["sku-66","sku-65","sku-61","sku-64","sku-62","sku-77","sku-76","sku-78","sku-79"],"herbs":["sku-68","sku-69","sku-70","sku-71","sku-75","sku-74"],"sweeteners":["sku-77","sku-76","sku-78","sku-79","sku-20","sku-17","dates"],"spices":["sku-8","sku-74","sku-80","sku-81","sku-82","sku-83","sku-84","sku-85","sku-86","sku-87","sku-88","sku-89","sku-90","sku-91","sku-92"],"natural-oils":["sku-72","sku-94","sku-93","sku-95"],"bundles":["breakfast","honey-offer-duo","honey-offer-five","honey-offer-kings"]};
const categoryArtwork = {"olive-oil":["sku-5","olive"],"pantry":["sku-1","sku-5","sku-9","sku-8"],"spread":["peanut","sku-20","sku-23"],"honey":["clover","citrus","sku-26"],"nuts":["dates","nuts","sku-46"],"seeds":["sku-50","sku-52","sku-54"],"flour":["sku-65","sku-61","sku-62"],"herbs":["sku-68","sku-69","sku-71"],"sweeteners":["sku-77","sku-78","sku-76"],"spices":["sku-83","sku-80","sku-85"],"natural-oils":["sku-72","sku-94","sku-95"],"bundles":["breakfast","honey-offer-duo","honey-offer-kings"]};
const crossSellGroups = [["sku-5","olive","sku-8","sku-9","sku-11","sku-23","sku-74"],["sku-65","clover","citrus","peanut","sku-80","sku-50"],["sku-77","sku-78","sku-79","sku-66","sku-20","sku-17","sku-22"],["dates","nuts","sku-52","sku-54","sku-50"],["sku-93","sku-95","sku-61","sku-64","sku-66"],["sku-72","sku-94","sku-93","sku-95"]];
const categoryMembership = p => p.websiteCategories ?? [p.category];
for (const p of honeyOffers) { p.websiteCategories = ['bundles']; p.nameEn = ({'honey-offer-duo':'Everyday Honey Duo','honey-offer-five':'Honey Discovery Set','honey-offer-kings':'Royal Honey Trio'})[p.id]; }

const productPageRoutes = {"sku-1":"/products/buffalo-ghee.html","olive":"/products/rasha-extra-virgin-olive-oil.html","sku-5":"/products/tabkha-olive-oil.html","sku-8":"/products/zaatar-blend.html","sku-9":"/products/apple-cider-vinegar-sku-9.html","sku-11":"/products/apple-cider-vinegar-sku-11.html","sku-13":"/products/garlic-vinegar.html","sku-15":"/products/grape-vinegar.html","sku-17":"/products/dark-chocolate-spread.html","sku-18":"/products/cappuccino-spread.html","sku-19":"/products/dark-coffee-spread.html","sku-20":"/products/chocolate-hazelnut-spread.html","peanut":"/products/creamy-peanut-butter.html","sku-22":"/products/chocolate-peanut-butter.html","sku-23":"/products/sesame-tahini.html","sku-25":"/products/honeycomb.html","sku-26":"/products/sidr-honey.html","sku-28":"/products/marjoram-honey.html","clover":"/products/clover-honey.html","citrus":"/products/citrus-blossom-honey.html","sku-34":"/products/mountain-honey.html","sku-36":"/products/black-seed-honey.html","dates":"/products/royal-sukkari-dates.html","sku-40":"/products/jumbo-walnuts.html","almonds":"/products/roasted-almonds.html","sku-44":"/products/roasted-salted-cashews.html","sku-46":"/products/roasted-salted-pistachios.html","nuts":"/products/mixed-nuts.html","sku-50":"/products/seed-mix.html","sku-52":"/products/pumpkin-seeds.html","sku-54":"/products/sunflower-seeds.html","sku-56":"/products/chia-seeds.html","sku-57":"/products/flaxseeds.html","sku-59":"/products/gum-arabic.html","sku-60":"/products/psyllium-husk.html","sku-61":"/products/almond-flour.html","sku-62":"/products/talbina-barley-flour.html","sku-64":"/products/coconut-flour.html","sku-65":"/products/whole-grain-oats.html","sku-66":"/products/oat-flour.html","sku-68":"/products/herbal-tea-for-women.html","sku-69":"/products/moringa.html","sku-70":"/products/ashwagandha.html","sku-71":"/products/indian-costus.html","sku-72":"/products/sidr-powder.html","sku-74":"/products/arish-zaatar.html","sku-75":"/products/ginkgo-biloba.html","sku-76":"/products/stevia-sweetener.html","sku-77":"/products/date-powder.html","sku-78":"/products/light-cocoa-powder.html","sku-79":"/products/dark-cocoa-powder.html","sku-80":"/products/cinnamon.html","sku-81":"/products/curry-powder.html","sku-82":"/products/cumin.html","sku-83":"/products/turmeric.html","sku-84":"/products/aswan-chili.html","sku-85":"/products/black-pepper.html","sku-86":"/products/coriander.html","sku-87":"/products/ginger.html","sku-88":"/products/cardamom-powder.html","sku-89":"/products/coarse-sea-salt.html","sku-90":"/products/fine-sea-salt.html","sku-91":"/products/coarse-himalayan-salt.html","sku-92":"/products/fine-himalayan-salt.html","sku-93":"/products/coconut-oil-125ml.html","sku-94":"/products/cyperus-oil.html","sku-95":"/products/coconut-oil-250ml.html","breakfast":"/products/hana-breakfast-bundle.html","honey-offer-duo":"/products/everyday-honey-duo.html","honey-offer-five":"/products/honey-discovery-set.html","honey-offer-kings":"/products/royal-honey-trio.html"};

// Commercial naming layer — stable legacy IDs and prices; approved 2026-12-07.
const commercialNaming = {
  "sku-1": [
    "سمنة بلدي جاموسي",
    "Buffalo Ghee",
    "طعم الأكل البيتي الأصيل"
  ],
  "olive": [
    "رَشّة – زيت زيتون بكر ممتاز",
    "Rasha Extra Virgin Olive Oil",
    "رَشّة صغيرة.. وطعم يفرق",
    "رَشّة"
  ],
  "sku-5": [
    "طَبْخة – زيت زيتون",
    "Tabkha Olive Oil",
    "من أول تتبيلة لآخر طبخة",
    "طَبْخة"
  ],
  "sku-8": [
    "دقة الزعتر",
    "Za'atar Blend",
    "نكهة تفرق في كل لقمة"
  ],
  "sku-9": [
    "خل التفاح الطبيعي",
    "Apple Cider Vinegar",
    "لمسة مميزة لتتبيلاتك",
    null,
    "عبوة زجاج"
  ],
  "sku-11": [
    "خل التفاح الطبيعي",
    "Apple Cider Vinegar",
    "لمسة مميزة لتتبيلاتك",
    null,
    "عبوة بلاستيك"
  ],
  "sku-13": [
    "خل الثوم",
    "Garlic Vinegar",
    "نكهة مميزة لتتبيلات البيت",
    null,
    "عبوة زجاج"
  ],
  "sku-15": [
    "خل العنب",
    "Grape Vinegar",
    "لمسة حامضية لسلطاتك",
    null,
    "عبوة زجاج"
  ],
  "sku-17": [
    "سبريد الشوكولاتة الدارك",
    "Dark Chocolate Spread",
    "لعشاق الشوكولاتة الغنية"
  ],
  "sku-18": [
    "سبريد الكابتشينو",
    "Cappuccino Spread",
    "لمحبي طعم القهوة"
  ],
  "sku-19": [
    "سبريد القهوة الدارك",
    "Dark Coffee Spread",
    "نكهة القهوة في كل لقمة"
  ],
  "sku-20": [
    "سبريد الشوكولاتة",
    "Chocolate Spread",
    "لمسة شوكولاتة تحلّي فطارك",
    "حلا الهنا"
  ],
  "peanut": [
    "زبدة الفول السوداني الكريمي",
    "Creamy Peanut Butter",
    "فطار ألذ.. واختيارات أكتر"
  ],
  "sku-22": [
    "زبدة الفول السوداني بالشوكولاتة",
    "Chocolate Peanut Butter",
    "نكهتان في لقمة واحدة"
  ],
  "sku-23": [
    "طحينة السمسم الخام",
    "Sesame Tahini",
    "من الفطار لأشهى الصوصات"
  ],
  "sku-25": [
    "لقمة الخلية – شمع العسل",
    "Honeycomb",
    "استمتع بالعسل في الشمع",
    "لقمة الخلية"
  ],
  "sku-26": [
    "عسل السدر",
    "Sidr Honey",
    "مذاق مميز لمحبي العسل"
  ],
  "sku-28": [
    "عسل البردقوش",
    "Marjoram Honey",
    "حلاوة بطابع مختلف"
  ],
  "clover": [
    "عسل البرسيم",
    "Clover Honey",
    "حلاوة طبيعية لكل يوم"
  ],
  "citrus": [
    "عسل زهور الموالح",
    "Citrus Blossom Honey",
    "حلاوة تكمل فطارك"
  ],
  "sku-34": [
    "عسل الأعشاب الجبلي",
    "Mountain Herb Honey",
    "مذاق مختلف على سفرتك"
  ],
  "sku-36": [
    "عسل حبة البركة",
    "Black Seed Honey",
    "اختيار مختلف لمحبي العسل"
  ],
  "dates": [
    "سكري القصيم الملكي – رطب",
    "Royal Sukkari Dates",
    "حلاوة تستاهل الضيافة",
    "سكري الهنا"
  ],
  "sku-40": [
    "عين جمل جامبو",
    "Jumbo Walnuts",
    "للضيافة ووصفات البيت"
  ],
  "almonds": [
    "لوز محمص",
    "Roasted Almonds",
    "قرمشة تحلى بيها القعدة"
  ],
  "sku-44": [
    "كاجو محمص ومملح",
    "Roasted Salted Cashews",
    "تسالي بطعم مميز"
  ],
  "sku-46": [
    "فستق محمص ومملح",
    "Roasted Salted Pistachios",
    "قرمشة لكل قعدة حلوة"
  ],
  "nuts": [
    "ميكس المكسرات",
    "Mixed Nuts",
    "تسالي تحلى بيها القعدة",
    "ضيافة الهنا"
  ],
  "sku-50": [
    "ميكس البذور",
    "Seed Mix",
    "إضافة صغيرة لفطارك ووصفاتك",
    "ميكس الهنا"
  ],
  "sku-52": [
    "بذور اليقطين",
    "Pumpkin Seeds",
    "لمسة قرمشة لفطارك وسلطاتك"
  ],
  "sku-54": [
    "بذور دوار الشمس",
    "Sunflower Seeds",
    "قرمشة تكمل سناكسك"
  ],
  "sku-56": [
    "بذور الشيا",
    "Chia Seeds",
    "إضافة لوصفاتك المفضلة"
  ],
  "sku-57": [
    "بذور الكتان",
    "Flaxseeds",
    "اختيار لوصفات وفطار متنوع"
  ],
  "sku-59": [
    "الصمغ العربي",
    "Gum Arabic",
    "تعرّف على طريقة الاستخدام على العبوة"
  ],
  "sku-60": [
    "قشور السيليوم",
    "Psyllium Husk",
    "استخدمها وفق تعليمات العبوة"
  ],
  "sku-61": [
    "دقيق اللوز",
    "Almond Flour",
    "اختيار مختلف لمخبوزات البيت"
  ],
  "sku-62": [
    "التلبينة – دقيق الشعير",
    "Talbina Barley Flour",
    "دفء وبساطة من مطبخنا"
  ],
  "sku-64": [
    "دقيق جوز الهند",
    "Coconut Flour",
    "لمسة جوز الهند في وصفاتك"
  ],
  "sku-65": [
    "شوفان كامل الحبة",
    "Whole Grain Oats",
    "بداية يوم بطريقتك"
  ],
  "sku-66": [
    "دقيق الشوفان",
    "Oat Flour",
    "من الفطار للمخبوزات"
  ],
  "sku-68": [
    "شاي الأنوثة",
    "Women's Herbal Blend",
    "لحظات دافئة لنفسك",
    "شاي الأنوثة"
  ],
  "sku-69": [
    "مورينجا",
    "Moringa",
    "من اختيارات الهنا النباتية"
  ],
  "sku-70": [
    "أشواجندا",
    "Ashwagandha",
    "تعرّف على إرشادات الاستخدام"
  ],
  "sku-71": [
    "القسط الهندي",
    "Indian Costus",
    "تعرّف على إرشادات الاستخدام"
  ],
  "sku-72": [
    "سدر مطحون",
    "Sidr Powder",
    "عناية بشعرك من خيرات الطبيعة"
  ],
  "sku-74": [
    "زعتر عرايشي",
    "Arish Za'atar",
    "نكهة تكمّل وصفاتك"
  ],
  "sku-75": [
    "جينكو بيلوبا",
    "Ginkgo Biloba",
    "تعرّف على إرشادات الاستخدام"
  ],
  "sku-76": [
    "سكر ستيفيا",
    "Stevia Sweetener",
    "حلّي وصفاتك بطريقتك"
  ],
  "sku-77": [
    "بودرة التمر",
    "Date Powder",
    "حلاوة التمر في وصفاتك"
  ],
  "sku-78": [
    "كاكاو طبيعي فاتح",
    "Light Cocoa Powder",
    "لمسة كاكاو لمشروباتك وحلوياتك"
  ],
  "sku-79": [
    "كاكاو طبيعي دارك",
    "Dark Cocoa Powder",
    "نكهة كاكاو غنية لوصفاتك"
  ],
  "sku-80": [
    "قرفة",
    "Cinnamon",
    "ريحة دافئة وطعم مميز"
  ],
  "sku-81": [
    "كاري",
    "Curry Powder",
    "نكهة مختلفة لطبخاتك"
  ],
  "sku-82": [
    "كمون",
    "Cumin",
    "لمسة أساسية في مطبخك"
  ],
  "sku-83": [
    "كركم",
    "Turmeric",
    "لون ونكهة لوصفاتك"
  ],
  "sku-84": [
    "شطة أسواني",
    "Aswan Chili",
    "لمحبي النكهة الحارة"
  ],
  "sku-85": [
    "فلفل أسود",
    "Black Pepper",
    "تتبيلة تكمّل طعم الأكل"
  ],
  "sku-86": [
    "كزبرة",
    "Coriander",
    "نكهة تكمل وصفات البيت"
  ],
  "sku-87": [
    "زنجبيل",
    "Ginger",
    "لمسة نكهة دافئة"
  ],
  "sku-88": [
    "حبهان مطحون",
    "Ground Cardamom",
    "رائحة مميزة لوصفاتك"
  ],
  "sku-89": [
    "ملح البحر الخشن",
    "Coarse Sea Salt",
    "اختيار لتتبيلات المطبخ"
  ],
  "sku-90": [
    "ملح البحر الناعم",
    "Fine Sea Salt",
    "اختيار لطبخاتك اليومية"
  ],
  "sku-91": [
    "ملح الهيمالايا الخشن",
    "Coarse Himalayan Salt",
    "اختيار للتتبيل حسب ذوقك"
  ],
  "sku-92": [
    "ملح الهيمالايا الناعم",
    "Fine Himalayan Salt",
    "اختيار لطبخاتك اليومية"
  ],
  "sku-93": [
    "زيت جوز الهند",
    "Coconut Oil",
    "استخدامات متعددة من الطبيعة"
  ],
  "sku-94": [
    "زيت السعد",
    "Cyperus Oil",
    "لمسة من العناية الطبيعية"
  ],
  "sku-95": [
    "زيت جوز الهند",
    "Coconut Oil",
    "استخدامات متعددة من الطبيعة"
  ],
  "breakfast": [
    "باقة فطور الهنا",
    "Hana Breakfast Bundle",
    "كل يوم بداية بطعم مختلف"
  ],
  "honey-offer-duo": [
    "الاثنان اللذان لا نستغني عنهما",
    "Everyday Honey Duo",
    "اختياران من عسل الهنا"
  ],
  "honey-offer-five": [
    "الخير كله في بيتك",
    "Honey Discovery Set",
    "تشكيلة من عسل الهنا"
  ],
  "honey-offer-kings": [
    "ملوك العسل",
    "Royal Honey Trio",
    "تشكيلة مميزة لمحبي العسل"
  ]
};
const commercialSearchAliases = {"sku-5":"زيت زيتون عرايشي بكر ممتاز (طبخة) زيت الطبخ","olive":"زيت زيتون عرايشي بكر ممتاز (رشة) زيت السلطات","sku-9":"خل تفاح زجاج","sku-11":"خل تفاح بلاستيك","sku-20":"بديل النوتيلا الصحي نوتيلا","dates":"تمر القصيم سكري رطب","sku-25":"شمع العسل"};
for(const product of products){const n=commercialNaming[product.id];if(!n)continue;product.legacyName=product.name;product.legacyNameEn=product.nameEn;[product.name,product.nameEn,product.tagline,product.brandName,product.packaging]=n;product.searchAliases=[product.legacyName,product.legacyNameEn,commercialSearchAliases[product.id]].filter(Boolean).join(" ");}
