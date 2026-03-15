import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const products = [
  { id: 1, name: "Raw Forest Honey", price: 449, originalPrice: 599, weight: "500g", rating: 4.8, reviews: 234, image: "/products/prod_1.png", tag: "Bestseller", description: "Pure unprocessed honey collected from deep forest hives. Rich in antioxidants and natural enzymes.", category: "Raw Honey" },
  { id: 2, name: "Himalayan Wild Honey", price: 699, originalPrice: 899, weight: "500g", rating: 4.9, reviews: 187, image: "/products/prod_2.png", tag: "Premium", description: "Harvested from pristine Himalayan meadows, this honey carries the essence of rare alpine flowers.", category: "Wild Honey" },
  { id: 3, name: "Multifloral Honey", price: 349, originalPrice: 449, weight: "500g", rating: 4.7, reviews: 312, image: "/products/prod_3.png", tag: "Popular", description: "A delightful blend of nectar from multiple flower varieties. Perfect for everyday use.", category: "Multifloral" },
  { id: 4, name: "Manuka Honey", price: 1299, originalPrice: 1599, weight: "250g", rating: 4.9, reviews: 98, image: "/products/prod_4.png", tag: "Rare", description: "Premium Manuka honey with high MGO content. Known for its exceptional medicinal properties.", category: "Premium" },
  { id: 5, name: "Lychee Blossom Honey", price: 549, originalPrice: 699, weight: "500g", rating: 4.6, reviews: 145, image: "/products/prod_5.png", tag: "Seasonal", description: "Harvested during lychee blossom season. Light golden color with a delicate fruity aroma.", category: "Floral" },
  { id: 6, name: "Jamun Honey", price: 499, originalPrice: 649, weight: "500g", rating: 4.7, reviews: 203, image: "/products/prod_1.png", tag: "Diabetic-friendly", description: "Made from Indian blackberry (jamun) blossoms. Known to help regulate blood sugar levels.", category: "Medicinal" },
]

export const cartItems = [
  { id: 1, name: "Raw Forest Honey", price: 449, weight: "500g", qty: 2, image: "🍯" },
  { id: 2, name: "Himalayan Wild Honey", price: 699, weight: "500g", qty: 1, image: "🌿" },
]
