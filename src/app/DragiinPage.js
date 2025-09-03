"use client";
import React, { useState, useEffect } from "react";
import { Pagination } from "./pagination";
import { ProductList } from "./ProductList";
import { Header } from "./Header";
import { Under } from "./Under";
import { Search } from "lucide-react";

export const NextPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);
  return (
    <div>
      <Header />
      <main className="p-10 max-w-400 mx-auto">
        <Search />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10 mt-10 max-w-400 mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="p-6 transform scale-110 hover:scale-115 transition-transform duration-300 h-full"
            >
              <ProductList product={product} />
            </div>
          ))}
        </div>

        <Pagination />
      </main>
      <Under />
    </div>
  );
};
