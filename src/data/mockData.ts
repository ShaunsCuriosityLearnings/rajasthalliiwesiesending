import { ProductType } from "@/types";

export interface SubCategoryType {
  name: string;
  slug: string;
}

export interface MainCategoryType {
  name: string;
  slug: string;
  categories: SubCategoryType[];
}

export const staticMainCategories: MainCategoryType[] = [
  {
    name: "Dresses",
    slug: "dresses",
    categories: [
      { name: "Bandhani Sarees", slug: "bandhani-sarees" },
      { name: "Rajputi Poshak", slug: "rajputi-poshak" },
      { name: "Ghagra Choli", slug: "ghagra-choli" },
      { name: "Kurtis", slug: "kurtis" },
      { name: "Suit Sets", slug: "suit-sets" },
      { name: "Angrakha Dresses", slug: "angrakha-dresses" },
      { name: "Dupattas", slug: "dupattas" },
      { name: "Wedding Collection", slug: "wedding-collection" },
    ],
  },
  {
    name: "Home & Interiors",
    slug: "home-interiors",
    categories: [
      { name: "Wall Decor", slug: "wall-decor" },
      { name: "Paintings", slug: "paintings" },
      { name: "Lamps", slug: "lamps" },
      { name: "Furniture", slug: "furniture" },
      { name: "Curtains", slug: "curtains" },
      { name: "Cushions", slug: "cushions" },
      { name: "Handicrafts", slug: "handicrafts" },
    ],
  },
  {
    name: "Bathroom",
    slug: "bathroom",
    categories: [
      { name: "Mirrors", slug: "mirrors" },
      { name: "Bath Mats", slug: "bath-mats" },
      { name: "Towels", slug: "towels" },
      { name: "Soap Dispensers", slug: "soap-dispensers" },
      { name: "Storage", slug: "storage" },
      { name: "Accessories", slug: "accessories" },
    ],
  },
];

export const staticProducts: ProductType[] = [
  {
    id: 1,
    name: "Royal Bandhani Saree",
    shortDescription: "Traditional handcrafted Bandhani saree featuring intricate tie-dye patterns.",
    description: "A premium Bandhani saree crafted by skilled artisans of Rajasthan. Perfect for weddings, festivals, and special occasions.",
    price: 4999,
    sizes: ["Free Size"],
    images: {
      frontView: "/products/bandhani-red.jpeg",
      sideView: "/products/bandhani-red.jpeg",
      backView: "/products/bandhani-red.jpeg",
    },
    category: {
      name: "Bandhani Sarees",
      slug: "bandhani-sarees",
    },
  },
  {
    id: 2,
    name: "Leheriya Silk Dupatta",
    shortDescription: "Elegant Leheriya dupatta with vibrant Rajasthani wave patterns.",
    description: "Made from premium silk and dyed using traditional Leheriya techniques for a festive look.",
    price: 1499,
    sizes: ["Free Size"],
    images: {
      frontView: "/products/leheriya-pink.jpeg",
      sideView: "/products/leheriya-pink.jpeg",
      backView: "/products/leheriya-pink.jpeg",
    },
    category: {
      name: "Dupattas",
      slug: "dupattas",
    },
  },
  {
    id: 3,
    name: "Mirror Work Ghagra Choli",
    shortDescription: "Traditional ghagra choli adorned with handcrafted mirror work.",
    description: "A stunning ethnic outfit designed for weddings, Garba nights, and cultural celebrations.",
    price: 6999,
    sizes: ["S", "M", "L", "XL"],
    images: {
      frontView: "/products/ghagra-green.jpeg",
      sideView: "/products/ghagra-green.jpeg",
      backView: "/products/ghagra-green.jpeg",
    },
    category: {
      name: "Ghagra Choli",
      slug: "ghagra-choli",
    },
  },
  {
    id: 4,
    name: "Jaipuri Printed Kurti",
    shortDescription: "Comfortable cotton kurti with authentic Jaipuri block prints.",
    description: "A versatile everyday wear kurti made from breathable cotton fabric.",
    price: 1199,
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      frontView: "/products/kurti-white.jpeg",
      sideView: "/products/kurti-white.jpeg",
      backView: "/products/kurti-white.jpeg",
    },
    category: {
      name: "Kurtis",
      slug: "kurtis",
    },
  },
  {
    id: 5,
    name: "Rajasthani Angrakha Dress",
    shortDescription: "Classic Angrakha-style dress inspired by royal Rajasthan.",
    description: "Combines traditional design with modern comfort, suitable for festive occasions.",
    price: 2499,
    sizes: ["S", "M", "L", "XL"],
    images: {
      frontView: "/products/angrakha-purple.jpeg",
      sideView: "/products/angrakha-purple.jpeg",
      backView: "/products/angrakha-purple.jpeg",
    },
    category: {
      name: "Angrakha Dresses",
      slug: "angrakha-dresses",
    },
  },
  {
    id: 6,
    name: "Hand Block Printed Saree",
    shortDescription: "Beautiful hand block printed cotton saree from Jaipur.",
    description: "Crafted using centuries-old block printing techniques by local artisans.",
    price: 2999,
    sizes: ["Free Size"],
    images: {
      frontView: "/products/block-beige.jpeg",
      sideView: "/products/block-beige.jpeg",
      backView: "/products/block-beige.jpeg",
    },
    category: {
      name: "Bandhani Sarees",
      slug: "bandhani-sarees",
    },
  },
  {
    id: 7,
    name: "Mojari Embroidered Footwear",
    shortDescription: "Traditional Rajasthani mojari with intricate embroidery.",
    description: "Handcrafted footwear designed for comfort and traditional elegance.",
    price: 899,
    sizes: ["6", "7", "8", "9", "10"],
    images: {
      frontView: "/products/mojari-brown.jpeg",
      sideView: "/products/mojari-brown.jpeg",
      backView: "/products/mojari-brown.jpeg",
    },
    category: {
      name: "Accessories",
      slug: "accessories",
    },
  },
  {
    id: 8,
    name: "Royal Rajputi Poshak",
    shortDescription: "Luxurious Rajputi Poshak inspired by Rajasthan's royal heritage.",
    description: "Designed with rich fabrics and traditional detailing for grand celebrations.",
    price: 8999,
    sizes: ["S", "M", "L", "XL"],
    images: {
      frontView: "/products/poshak-maroon.jpeg",
      sideView: "/products/poshak-maroon.jpeg",
      backView: "/products/poshak-maroon.jpeg",
    },
    category: {
      name: "Rajputi Poshak",
      slug: "rajputi-poshak",
    },
  },
  {
    id: 9,
    name: "Cotton Leheriya Kurta Set",
    shortDescription: "Lightweight kurta set featuring authentic Leheriya patterns.",
    description: "Perfect for summer wear, festivals, and casual traditional outings.",
    price: 1999,
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      frontView: "/products/kurta-yellow.jpeg",
      sideView: "/products/kurta-yellow.jpeg",
      backView: "/products/kurta-yellow.jpeg",
    },
    category: {
      name: "Suit Sets",
      slug: "suit-sets",
    },
  },
  {
    id: 10,
    name: "Traditional Bandhej Suit Set",
    shortDescription: "Premium Bandhej suit set showcasing Rajasthan's rich textile heritage.",
    description: "Includes kurta, dupatta, and bottom wear, ideal for festive occasions.",
    price: 3499,
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      frontView: "/products/suit-red.jpg",
      sideView: "/products/suit-red.jpg",
      backView: "/products/suit-red.jpg",
    },
    category: {
      name: "Suit Sets",
      slug: "suit-sets",
    },
  },
];
