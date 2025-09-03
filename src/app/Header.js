import { ShoppingBag } from "lucide-react";
export const Header = () => {
  return (
    <div>
      <div className="border-b border-gray-300">
        <div className="container mx-auto flex justify-center items-center h-16">
          <a
            className="flex items-center gap-2 text-xl font-bold text-gray-800"
            href="/"
          >
            <ShoppingBag />
            <span className="font-bold">E-Commerce</span>
          </a>
        </div>
      </div>
    </div>
  );
};
