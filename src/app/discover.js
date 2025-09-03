"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Discover = () => {
  return (
    <section className="bg-gray-100 py-20 px-10 flex justify-center items-center gap-50 min-h-[850px]">
      <div className="">
        <h2 className="text-5xl font-bold mb-4 ">Discover Amazing Products</h2>
        <p className="text-gray-600 text-2xl mb-6 w-150">
          Shop the latest trends and find the perfect items for your lifestyle.
          Quality products at competitive prices.
        </p>
        <div className="flex gap-4">
          <Button
            variant="default"
            className="bg-black text-white transition-colors duration-300 hover:bg-gray-800 hover:text-gray-200"
          >
            Shop Now
          </Button>
          <Button
            variant="outline"
            className="border-gray-400 text-gray-800 transition-colors duration-300 hover:bg-gray-100 hover:border-black hover:text-black"
          >
            Learn More
          </Button>
        </div>
      </div>
      <div className="relative w-[700px] h-[600px] rounded-md overflow-hidden">
        <Image
          src="/e-commerce.jpg"
          fill
          alt="E-commerce"
          className="object-cover"
        />
      </div>
    </section>
  );
};
