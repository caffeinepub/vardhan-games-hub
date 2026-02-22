import GameCard from './GameCard';
import type { Game } from '../backend';
import { ChevronRight } from 'lucide-react';

interface GameCategorySectionProps {
  title: string;
  games: Game[];
  isLoading?: boolean;
}

const GameCategorySection = ({ title, games, isLoading }: GameCategorySectionProps) => {
  if (isLoading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
            {title}
            <ChevronRight className="ml-2 text-red-600" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 bg-card/30 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!games || games.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white flex items-center group cursor-pointer">
            {title}
            <ChevronRight className="ml-2 text-red-600 group-hover:translate-x-2 transition-transform duration-300" />
          </h2>
          <button className="text-red-600 hover:text-red-500 font-medium transition-colors duration-300">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.name} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameCategorySection;
