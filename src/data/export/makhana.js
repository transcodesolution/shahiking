export const makhanaProductOptions = [
  "Premium Raw Makhana",
  "Peri-Peri Makhana",
  "Himalayan Salt Makhana",
  "Chaat Masala Makhana",
  "Cheesy Masala Makhana",
  "Cream & Onion Makhana",
  "Mint Pudina Makhana",
  "Pepper Punch Makhana",
];

export const makhanaPackagingOptions = [
  "PP Bags",
  "Cartons",
  "Kraft Bags",
  "Tin foil packs",
];

export const makhanaQualityGrades = [
  "Premium Quality",
  "Standard Quality",
  "Economy Quality",
];

export const makhanaVarieties = ["Conventional", "IPM"];
export const makhanaSizes = ["4 mm", "5 mm", "6 mm", "7 mm", "8 mm"];

const commonSections = {
  containerCapacity:
    "Bulk container loading available for international shipments. Loading capacity depends on packaging type, container size and shipment requirements.",
  cultivationType:
    "Available in Conventional and IPM varieties to meet different international buyer preferences, subject to availability.",
  packagingSolutions:
    "Flexible packaging solutions for bulk exports, wholesale supply and private label requirements. Customization available based on buyer specifications and order quantity.",
  healthBenefits:
    "Fox nuts are a light and crunchy snack option that can be enjoyed in different ways. They are naturally gluten-free and contain plant-based protein and dietary fibre. They can be enjoyed roasted or included as part of a balanced diet, making them a versatile snacking choice.",
  storageTips:
    "Store in a cool, dry place away from direct sunlight and moisture. Keep the product sealed in an airtight package to maintain freshness and crunch.",
};

const makhanaProducts = {
  "premium-raw-makhana": {
    name: "Premium Raw Makhana",
    description:
      "Premium natural fox nuts, carefully selected for quality and freshness. Suitable for bulk supply, roasting, wholesale distribution and private label requirements.",
  },
  "raw-makhana": { name: "Premium Raw Makhana" },
  "himalayan-fox-nuts": { name: "Premium Raw Makhana" },
  "peri-peri-makhana": {
    name: "Peri-Peri Makhana",
    subheading:
      "Premium Peri-Peri Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crunchy fox nuts coated with bold Peri-Peri flavour, delivering a spicy and exciting snacking experience. Ideal for bulk supply and private label markets.",
  },
  "himalayan-salt-makhana": {
    name: "Himalayan Salt Makhana",
    subheading:
      "Premium Himalayan Salted Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Light and crunchy fox nuts seasoned with Himalayan salt for a simple and satisfying taste. Available for bulk supply and private label requirements.",
  },
  "himalayan-salted": { name: "Himalayan Salt Makhana" },
  "chat-masala": {
    name: "Chaat Masala Makhana",
    subheading:
      "Premium Chaat Masala Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crispy fox nuts seasoned with tangy Chaat Masala flavour, offering a delightful blend of savoury and zesty taste.",
  },
  "chat-masala-makhana": { name: "Chaat Masala Makhana" },
  "cheesy-masala": {
    name: "Cheesy Masala Makhana",
    subheading:
      "Premium Cheesy Masala Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crunchy fox nuts blended with rich cheesy masala flavour for a delicious savoury experience.",
  },
  "cream-and-onion": {
    name: "Cream & Onion Makhana",
    subheading:
      "Premium Cream & Onion Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crunchy fox nuts with a smooth Cream & Onion flavour, offering a balanced and savoury taste.",
  },
  "mint-pudina": {
    name: "Mint Pudina Makhana",
    subheading:
      "Premium Mint Pudina Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crispy fox nuts infused with refreshing Mint Pudina flavour, delivering a fresh and savoury snacking experience.",
  },
  "mint-pudina-makhana": { name: "Mint Pudina Makhana" },
  "pepper-punch": {
    name: "Pepper Punch Makhana",
    subheading:
      "Premium Pepper Flavoured Fox Nuts for Bulk Supply & Private Label.",
    description:
      "Crunchy fox nuts with a bold pepper flavour, creating a distinctive spicy and savoury taste.",
  },
};

export function getMakhanaProductDetails(product) {
  if (!product) return null;

  const details = makhanaProducts[product.slug];
  if (!details) return null;

  return {
    ...details,
    sections: {
      description: details.description,
      ...commonSections,
    },
  };
}
