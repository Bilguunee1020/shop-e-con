import { Link } from "lucide-react";

export const Under = () => {
  return (
    <div className="border-t  border-gray-300 w-full mt-20 flex justify-between items-center py-5 px-80 ">
      <p className="text-gray-500">© 2025 E-Commerce. All rights reserved.</p>
      <div className="flex text-gray-500 gap-8">
        <Link />
        <Link />
        <Link />
      </div>
    </div>
  );
};
