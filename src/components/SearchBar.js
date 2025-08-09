export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search contacts..."
      onChange={(e) => onSearch(e.target.value)}
      className="w-full p-2 mb-4 rounded-lg border border-gray-300 dark:border-gray-600 
                 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}
