import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const SearchBar = () => {
  return (
    <div className="pt-20 pb-6 bg-gradient-to-b from-black to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-red-600 h-5 w-5" />
          <Input
            type="text"
            placeholder="Search games..."
            className="w-full pl-12 pr-4 py-6 bg-black/50 border-red-900/30 text-white placeholder:text-gray-500 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 rounded-lg text-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
