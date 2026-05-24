import { type Product } from "../types/index";

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Simsiz Quloqchinlar Pro",
    price: 99,
    description:
      "Shovqinni bostiruvchi va yuqori sifatli ovozga ega simsiz quloqchinlar.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Elektronika",
  },
  {
    id: 2,
    name: "Aqlli Soat Series 9",
    price: 299,
    description:
      "Sog'liqni kuzatish va AMOLED ekanga ega eng so'nggi aqlli soat.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Elektronika",
  },
  {
    id: 3,
    name: "Dizaynerlik Ryukzaki",
    price: 49,
    description:
      "Noutbuk va kundalik buyumlar uchun qulay hamda suv o'tkazmaydigan ryukzak.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Aksessuarlar",
  },
];
