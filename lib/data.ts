export const products = [
  { id: 1, name: "Himalayan Wild Honey", price: 499, originalPrice: 699, weight: "500g", rating: 4.8, reviews: 128, image: "🍯", tag: "Bestseller", category: "raw", description: "Collected from the pristine forests of the Himalayas. Rich in antioxidants, dark amber in colour with a bold, complex flavour." },
  { id: 2, name: "Multifloral Forest Honey", price: 349, originalPrice: 449, weight: "500g", rating: 4.6, reviews: 94, image: "🌸", tag: "Pure", category: "raw", description: "A blend of nectar from multiple wildflowers. Light golden colour, mild sweetness with floral undertones." },
  { id: 3, name: "Tulsi Infused Honey", price: 429, originalPrice: 549, weight: "250g", rating: 4.9, reviews: 212, image: "🌿", tag: "Immunity", category: "infused", description: "Raw honey infused with fresh tulsi leaves. A powerful immunity booster with a herbal, aromatic finish." },
  { id: 4, name: "Ajwain Honey", price: 399, originalPrice: 499, weight: "250g", rating: 4.7, reviews: 76, image: "✨", tag: "Digestive", category: "infused", description: "Honey infused with ajwain seeds. Excellent for digestion and respiratory health." },
  { id: 5, name: "Litchi Honey", price: 549, originalPrice: 699, weight: "500g", rating: 4.9, reviews: 156, image: "🍈", tag: "Premium", category: "raw", description: "Single-origin honey from litchi orchards of Bihar. Exceptionally light, delicate, with a fruity aroma." },
  { id: 6, name: "Honey Gift Box", price: 999, originalPrice: 1299, weight: "3×150g", rating: 4.8, reviews: 203, image: "🎁", tag: "Gift Set", category: "gift", description: "A curated gift set of three premium honey varieties — perfect for gifting to loved ones." },
];

export const orders = [
  { id: "RN-2025-001", date: "12 Jan 2025", status: "Delivered", total: 848, items: ["Himalayan Wild Honey", "Tulsi Infused Honey"] },
  { id: "RN-2025-002", date: "28 Jan 2025", status: "In Transit", total: 549, items: ["Litchi Honey"] },
  { id: "RN-2025-003", date: "5 Feb 2025", status: "Processing", total: 999, items: ["Honey Gift Box"] },
];

export const cartItems = [
  { id: 1, name: "Himalayan Wild Honey", price: 499, qty: 1, weight: "500g", image: "🍯" },
  { id: 3, name: "Tulsi Infused Honey", price: 429, qty: 2, weight: "250g", image: "🌿" },
];

export const statusColors: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  "In Transit": "bg-blue-100 text-blue-700",
  Processing: "bg-[#FEF3C7] text-[#B56500]",
  Cancelled: "bg-red-100 text-red-700",
};
