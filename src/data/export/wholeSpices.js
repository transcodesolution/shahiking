export const WHOLE_SPICE_QUALITY_GRADES = [
  "Premium Grade",
  "Standard Grade",
  "Commercial Grade",
];

export const WHOLE_SPICE_PACK_SIZES = [
  "5 kg",
  "10 kg",
  "25 kg",
  "Custom Packaging (On Request)",
];

const COMMON_PACKAGING_OPTIONS = ["PP Bags", "Cartons", "Kraft Bags"];
const COMMON_VARIETY_OPTIONS = ["Conventional", "IPM"];

const COMMON_CONTAINER_CAPACITY =
  "Bulk container loading available for international shipments. Loading capacity depends on packaging type, container size and shipment requirements.";
const COMMON_CULTIVATION_TYPE =
  "Cultivation and sourcing options include Conventional and IPM, subject to availability.";
const COMMON_PACKAGING_SOLUTIONS =
  "Flexible packaging solutions for bulk exports, wholesale supply and private label requirements. Customization available based on buyer specifications and order quantity.";
const COMMON_STORAGE_TIPS =
  "Store in a cool, dry place away from direct sunlight and moisture. Keep the product sealed in an airtight package to maintain flavour and freshness.";

export const wholeSpiceProductDetails = {
  amchur: {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    cultivationTypeOptions: COMMON_VARIETY_OPTIONS,
    description:
      "Amchur is made from carefully selected dried mangoes and offers a tangy, fruity flavour that enhances the taste of curries, chutneys, sauces and traditional Indian dishes.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType:
      "Ingredient sourcing and cultivation type depend on the raw materials used. Conventional and IPM options are subject to availability.",
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Amchur adds a natural tangy flavour to food preparations and can enhance taste without requiring additional souring ingredients.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "bay-leaves": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Bay Leaves are carefully selected whole leaves with a distinctive herbal aroma and subtle flavour, widely used in soups, curries, rice dishes, sauces and spice blends. Carefully cleaned and packed to preserve their natural aroma, colour and quality for bulk supply and food-processing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Bay leaves add a natural herbal aroma and flavour to soups, stews, curries and rice dishes.",
    storageTips:
      "Store in a cool, dry place away from direct sunlight and moisture. Keep the product sealed in an airtight package to maintain aroma, colour and freshness.",
  },
  "black-pepper": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Whole black peppercorns bring sharp pungency and a recognisable pepper aroma to seasonings, marinades, sauces and processed foods. The berries are cleaned and graded to maintain consistent quality and preserve their natural character, with protective packing suited to bulk trade and onward food manufacturing.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Black pepper adds a distinctive pungent flavour and aroma to food preparations and spice blends.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "cigarette-cassia": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Cigarette Cassia offers a warm, sweet and aromatic spice flavour, making it suitable for seasoning blends, bakery products, beverages and various culinary preparations. Carefully selected and packed to preserve its natural aroma and quality for bulk supply and food-processing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Cigarette Cassia adds a naturally warm and aromatic flavour to food and beverage preparations.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  clove: {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: [...COMMON_PACKAGING_OPTIONS, "Tin Foil Packs"],
    description:
      "Clove is a carefully selected whole spice with a strong, distinctive aroma and warm flavour, widely used in spice blends, curries, bakery products and food preparations. Carefully cleaned and packed to preserve its natural aroma and quality for bulk supply and food-processing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Clove adds a naturally strong aroma and warm flavour to food and beverage preparations.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "coriander-seeds": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Coriander seeds add a mild citrus note and warm aroma to curries, sauces, marinades and seasoning blends. The seeds are cleaned and graded to support purity and even quality, with careful handling and protective packing helping preserve their characteristic flavour for food processing and spice distribution.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Coriander seeds add a mild, aromatic flavour to food preparations and spice blends.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "cumin-seeds": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Cumin seeds lend an earthy fragrance and warm, savoury flavour to curries, soups and spice mixtures. Modern cleaning and grading support purity and consistent seed quality, while careful packing helps retain the natural essential oils that give cumin its distinctive character during storage and transport.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Cumin seeds add a distinctive earthy aroma and warm flavour to culinary preparations and spice blends.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "dry-chilli": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: ["Sannam S4 (334)", "Teja", "Byadgi", "Guntur", "Kashmiri"],
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Whole dried red chillies offer natural red colour and a range of pungency levels for spice processing and culinary use. Available types include Sannam S4, Teja, Byadgi, Guntur and Kashmiri. Cleaning, sorting and suitable packing help provide consistent quality for bulk buyers and retail channels.\n\nPungency Specifications (SHU):\n• Sannam S4 (334): 18,000–22,000 SHU\n• Teja: 35,000–45,000 SHU\n• Byadgi: 8,000–15,000 SHU",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Dry chillies add natural colour, pungency and characteristic flavour to culinary preparations and spice blends.",
    storageTips:
      "Store in a cool, dry place away from direct sunlight and moisture. Keep the product sealed in an airtight package to maintain colour, flavour and freshness.",
  },
  "dry-ginger": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Dry Ginger is a carefully processed whole spice with a warm, distinctive aroma and pungent flavour, widely used in spice blends, curries, sauces, beverages and food preparations. Carefully cleaned and packed to preserve its natural character and quality for bulk supply and food-processing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Dry Ginger adds a warm, distinctive flavour and aroma to food and beverage preparations.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "fenugreek-seeds": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Golden-brown fenugreek seeds offer a distinctive aroma and a lightly bitter taste in spice blends, pickles and traditional recipes. Cleaning and careful processing help preserve their natural flavour and maintain even quality, while protective packing supports freshness for bulk supply and food manufacturing.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Fenugreek seeds add a distinctive aroma and characteristic flavour to culinary preparations and spice blends.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "mustard-seeds": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Black mustard seeds offer a distinctive pungent flavour and natural aroma, making them suitable for pickles, sauces, seasoning, spice blends and traditional cooking. Carefully cleaned and graded to support purity and consistent seed quality, they are handled and packed to help preserve their natural oil content, flavour and freshness for bulk supply and food manufacturing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Mustard seeds contain naturally occurring plant compounds and are commonly used to add flavour and aroma to a variety of dishes. They are valued as a traditional culinary spice.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  nutmeg: {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Nutmeg is a carefully selected whole spice known for its warm, sweet aroma and distinctive flavour. Widely used in curries, sauces, bakery products, desserts and spice blends, it is suitable for food manufacturing, wholesale distribution and bulk export requirements.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Nutmeg adds a distinctive aroma and flavour to food preparations. It is commonly used in culinary applications, including curries, sauces, bakery products and beverages.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "split-cassia": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Split Cassia consists of carefully selected cassia bark pieces with a distinctive warm aroma and sweet, woody flavour. Widely used in curries, sauces, spice blends and food preparations, it is suitable for bulk supply, wholesale distribution and food manufacturing applications.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Split Cassia adds a distinctive aroma and flavour to food preparations. It is commonly used in traditional cooking, spice blends and various culinary applications.",
    storageTips: COMMON_STORAGE_TIPS,
  },
  "star-anise": {
    shelfLife: "12 Months",
    qualityGradeOptions: WHOLE_SPICE_QUALITY_GRADES,
    varietyOptions: COMMON_VARIETY_OPTIONS,
    packSizeOptions: WHOLE_SPICE_PACK_SIZES,
    packagingOptions: COMMON_PACKAGING_OPTIONS,
    description:
      "Star Anise is a distinctive star-shaped whole spice known for its sweet, aromatic flavour and warm fragrance. It is widely used in curries, sauces, soups, rice dishes, spice blends and food processing. Carefully selected and packed to help preserve its natural aroma, appearance and quality for bulk supply and international food manufacturing requirements.",
    containerCapacity: COMMON_CONTAINER_CAPACITY,
    cultivationType: COMMON_CULTIVATION_TYPE,
    packagingSolutions: COMMON_PACKAGING_SOLUTIONS,
    healthBenefits:
      "Star Anise is valued for its distinctive aroma and flavour, making it a popular ingredient in various culinary preparations, spice blends and traditional recipes.",
    storageTips: COMMON_STORAGE_TIPS,
  },
};

export const WHOLE_SPICE_SLUGS = new Set(
  Object.keys(wholeSpiceProductDetails),
);
