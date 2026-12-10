// src/data/products.js


export type ProductCategoryType = "All" | "Tops" | "Bottoms" | "Outerwear" | "Accessories"

export type ProductType = {
  id: number,
  name: string,
  category: ProductCategoryType,
  price: number,
  image : string
}

export const PRODUCTS : ProductType[] = [
  {
    id: 1,
    name: "Oversized Heavyweight Tee",
    category: "Tops",
    price: 249000,
    image: "https://placehold.co/400x400/14213D/FCA311?text=Heavyweight+Tee",
  },
  {
    id: 2,
    name: "Cargo Parachute Pants",
    category: "Bottoms",
    price: 459000,
    image: "https://placehold.co/400x400/1F2937/F9FAFB?text=Cargo+Pants",
  },
  {
    id: 3,
    name: "Boxy Work Jacket",
    category: "Outerwear",
    price: 599000,
    image: "https://placehold.co/400x400/111827/FCA311?text=Work+Jacket",
  },
  {
    id: 4,
    name: "Vintage Washed Hoodie",
    category: "Outerwear",
    price: 489000,
    image: "https://placehold.co/400x400/111827/FCA311?text=Washed+Hoodie",
  },
  {
    id: 5,
    name: "Nylon Crossbody Bag",
    category: "Accessories",
    price: 199000,
    image: "https://placehold.co/400x400/374151/E5E7EB?text=Crossbody+Bag",
  },
  {
    id: 6,
    name: "Ribbed Knit Beanie",
    category: "Accessories",
    price: 129000,
    image: "https://placehold.co/400x400/374151/E5E7EB?text=Knit+Beanie",
  },
  {
    id: 7,
    name: "Relaxed Denim Jeans",
    category: "Bottoms",
    price: 529000,
    image: "https://placehold.co/400x400/1F2937/F9FAFB?text=Denim+Jeans",
  },
  {
    id: 8,
    name: "Graphic Camp Collar Shirt",
    category: "Tops",
    price: 319000,
    image: "https://placehold.co/400x400/14213D/FCA311?text=Collar+Shirt",
  },
  {
    id: 9,
    name: "Ripstop Utility Vest",
    category: "Outerwear",
    price: 389000,
    image: "https://placehold.co/400x400/111827/FCA311?text=Utility+Vest",
  },
  {
    id: 10,
    name: "Pleated Wide Trousers",
    category: "Bottoms",
    price: 429000,
    image: "https://placehold.co/400x400/1F2937/F9FAFB?text=Wide+Trousers",
  },
  {
    id: 11,
    name: "Waffle Knit Longsleeve",
    category: "Tops",
    price: 279000,
    image: "https://placehold.co/400x400/14213D/FCA311?text=Waffle+Longsleeve",
  },
  {
    id: 12,
    name: "Canvas Tote Bag",
    category: "Accessories",
    price: 159000,
    image: "https://placehold.co/400x400/374151/E5E7EB?text=Canvas+Tote",
  },
];
