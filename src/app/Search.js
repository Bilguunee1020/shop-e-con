export const Search = () => {
  return (
    <div className="flex  mt-4">
      <input
        data-slot="input"
        placeholder="Search..."
        className="text-gray-800 placeholder-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border border-gray-300 flex h-9 w-100 min-w-0 rounded-md bg-transparent px-6 py-1 pr-5 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed"
      />
    </div>
  );
};
