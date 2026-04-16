import mongoose from "mongoose";
import "dotenv/config";
import productModel from "./models/productModel.js";

const baseUrl = "https://via.placeholder.com/400x500.png?text=Product";

const products = [
  { _id: "aaaaa", name: "Women Round Neck Cotton Top", price: 100, category: "Women", subCategory: "Topwear", sizes: ["S","M","L"], bestSeller: true },
  { _id: "aaaab", name: "Men Round Neck Pure Cotton T-shirt", price: 200, category: "Men", subCategory: "Topwear", sizes: ["M","L","XL"], bestSeller: true },
  { _id: "aaaac", name: "Girls Round Neck Cotton Top", price: 220, category: "Kids", subCategory: "Topwear", sizes: ["S","L","XL"], bestSeller: true },
  { _id: "aaaad", name: "Men Round Neck Pure Cotton T-shirt", price: 110, category: "Men", subCategory: "Topwear", sizes: ["S","M","XXL"], bestSeller: true },
  { _id: "aaaae", name: "Women Round Neck Cotton Top", price: 130, category: "Women", subCategory: "Topwear", sizes: ["M","L","XL"], bestSeller: true },
  { _id: "aaaaf", name: "Girls Round Neck Cotton Top", price: 140, category: "Kids", subCategory: "Topwear", sizes: ["S","L","XL"], bestSeller: true },
  { _id: "aaaag", name: "Men Tapered Fit Flat-Front Trousers", price: 190, category: "Men", subCategory: "Bottomwear", sizes: ["S","L","XL"], bestSeller: false },
  { _id: "aaaah", name: "Men Round Neck Pure Cotton T-shirt", price: 140, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaai", name: "Girls Round Neck Cotton Top", price: 100, category: "Kids", subCategory: "Topwear", sizes: ["M","L","XL"], bestSeller: false },
  { _id: "aaaaj", name: "Men Tapered Fit Flat-Front Trousers", price: 110, category: "Men", subCategory: "Bottomwear", sizes: ["S","L","XL"], bestSeller: false },
  { _id: "aaaak", name: "Men Round Neck Pure Cotton T-shirt", price: 120, category: "Men", subCategory: "Topwear", sizes: ["S","M","L"], bestSeller: false },
  { _id: "aaaal", name: "Men Round Neck Pure Cotton T-shirt", price: 150, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaam", name: "Women Round Neck Cotton Top", price: 130, category: "Women", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaan", name: "Boy Round Neck Pure Cotton T-shirt", price: 160, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaao", name: "Men Tapered Fit Flat-Front Trousers", price: 140, category: "Men", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaap", name: "Girls Round Neck Cotton Top", price: 170, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaaq", name: "Men Tapered Fit Flat-Front Trousers", price: 150, category: "Men", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaar", name: "Boy Round Neck Pure Cotton T-shirt", price: 180, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaas", name: "Boy Round Neck Pure Cotton T-shirt", price: 160, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaat", name: "Women Palazzo Pants with Waist Belt", price: 190, category: "Women", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaau", name: "Women Zip-Front Relaxed Fit Jacket", price: 170, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaav", name: "Women Palazzo Pants with Waist Belt", price: 200, category: "Women", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaaw", name: "Boy Round Neck Pure Cotton T-shirt", price: 180, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaax", name: "Boy Round Neck Pure Cotton T-shirt", price: 210, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaay", name: "Girls Round Neck Cotton Top", price: 190, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaaz", name: "Women Zip-Front Relaxed Fit Jacket", price: 220, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaba", name: "Girls Round Neck Cotton Top", price: 200, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabb", name: "Men Slim Fit Relaxed Denim Jacket", price: 230, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabc", name: "Women Round Neck Cotton Top", price: 210, category: "Women", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabd", name: "Girls Round Neck Cotton Top", price: 240, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabe", name: "Men Round Neck Pure Cotton T-shirt", price: 220, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabf", name: "Men Round Neck Pure Cotton T-shirt", price: 250, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabg", name: "Girls Round Neck Cotton Top", price: 230, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabh", name: "Women Round Neck Cotton Top", price: 260, category: "Women", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabi", name: "Women Zip-Front Relaxed Fit Jacket", price: 240, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabj", name: "Women Zip-Front Relaxed Fit Jacket", price: 270, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabk", name: "Women Round Neck Cotton Top", price: 250, category: "Women", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabl", name: "Men Round Neck Pure Cotton T-shirt", price: 280, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabm", name: "Men Printed Plain Cotton Shirt", price: 260, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabn", name: "Men Slim Fit Relaxed Denim Jacket", price: 290, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabo", name: "Men Round Neck Pure Cotton T-shirt", price: 270, category: "Men", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabp", name: "Boy Round Neck Pure Cotton T-shirt", price: 300, category: "Kids", subCategory: "Topwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabq", name: "Kid Tapered Slim Fit Trouser", price: 280, category: "Kids", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabr", name: "Women Zip-Front Relaxed Fit Jacket", price: 310, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabs", name: "Men Slim Fit Relaxed Denim Jacket", price: 290, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabt", name: "Men Slim Fit Relaxed Denim Jacket", price: 320, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabu", name: "Kid Tapered Slim Fit Trouser", price: 300, category: "Kids", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabv", name: "Men Slim Fit Relaxed Denim Jacket", price: 330, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabw", name: "Kid Tapered Slim Fit Trouser", price: 310, category: "Kids", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabx", name: "Kid Tapered Slim Fit Trouser", price: 340, category: "Kids", subCategory: "Bottomwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaaby", name: "Women Zip-Front Relaxed Fit Jacket", price: 320, category: "Women", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
  { _id: "aaabz", name: "Men Slim Fit Relaxed Denim Jacket", price: 350, category: "Men", subCategory: "Winterwear", sizes: ["S","M","L","XL"], bestSeller: false },
];

const description = "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.";

const docs = products.map((p, i) => {
  const { _id, ...rest } = p;
  return {
    ...rest,
    description,
    image: [`https://picsum.photos/seed/${_id}/400/500`],
    date: Date.now() + i,
  };
});

await mongoose.connect(`${process.env.MONGODB_URI}/ecom`);
await productModel.deleteMany({});
await productModel.insertMany(docs);
console.log(`Seeded ${docs.length} products successfully`);
process.exit(0);
