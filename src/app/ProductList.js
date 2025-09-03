import { Button } from "@/components/ui/button";

export const ProductList = (props) => {
  const { product } = props;

  return (
    <div className="bg-white shadow rounded p-4">
      <img
        src={product.thumbnail}
        alt="Product"
        className="w-full h-full object-cover rounded mb-4"
      />
      <h3 className="text-lg font-medium text-gray-800 line-clamp-1">
        {product.title}
      </h3>
      <p className="text-gray-500 text-sm line-clamp-2">
        {product.description}
      </p>
      <div className="flex justify-between items-center">
        <p className="text-black font-bold mt-4">{product.price}</p>

        <Button variant="outline" className="mt-4 px-5 py-2">
          View details
        </Button>
      </div>
    </div>
  );
};
