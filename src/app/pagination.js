import { Button } from "@/components/ui/button";

export const Pagination = () => {
  return (
    <div className="flex justify-center mt-8 space-x-2 text-black">
      <Button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
        1
      </Button>
      <Button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
        2
      </Button>
      <Button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
        3
      </Button>
      <span className="px-3 py-1 text-black-400">...</span>
      <Button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
        Next
      </Button>
    </div>
  );
};
