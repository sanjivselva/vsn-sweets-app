// src/data/products.ts
export interface Product {
  id: number;
  nameTamil: string;
  nameEnglish: string;
  price: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  { id: 1, nameTamil: 'லட்டு', nameEnglish: 'Laddu', price: 60, image: 'https://i.postimg.cc/3J3L3q0v/mysore-pak.jpg' },
  { id: 2, nameTamil: 'ஜலேபி', nameEnglish: 'Jalebi', price: 50, image: 'https://i.postimg.cc/XY72f2vG/banana-chips.jpg' },
  { id: 3, nameTamil: 'முறுக்கு', nameEnglish: 'Murukku', price: 70, image: 'https://i.postimg.cc/LXbKJQ2C/murukku.jpg' },
  { id: 4, nameTamil: 'தட்டை', nameEnglish: 'Thattai', price: 65, image: 'https://i.postimg.cc/9QyT0z3m/mixture.jpg' },
  { id: 5, nameTamil: 'குலப் ஜாமுன்', nameEnglish: 'Gulab Jamun', price: 55, image: 'https://i.postimg.cc/TwHv1pGq/potato-chips.jpg' },
  { id: 6, nameTamil: 'பதுஷா', nameEnglish: 'Badusha', price: 75, image: 'https://i.postimg.cc/3J3L3q0v/mysore-pak.jpg' },
  { id: 7, nameTamil: 'மைசூர் பாக்', nameEnglish: 'Mysore Pak', price: 85, image: 'https://i.postimg.cc/9QyT0z3m/mixture.jpg' },
  { id: 8, nameTamil: 'அதிரசம்', nameEnglish: 'Adhirasam', price: 70, image: 'https://i.postimg.cc/TwHv1pGq/potato-chips.jpg' },
];