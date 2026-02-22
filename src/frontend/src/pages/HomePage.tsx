import GameCategorySection from '../components/GameCategorySection';
import { useGamesByCategory } from '../hooks/useGames';
import { Category } from '../backend';

const HomePage = () => {
  const trendingGames = useGamesByCategory(Category.trending);
  const actionGames = useGamesByCategory(Category.action);
  const battlegroundGames = useGamesByCategory(Category.battleground);
  const racingGames = useGamesByCategory(Category.racing);
  const popularGames = useGamesByCategory(Category.popular);

  return (
    <main className="min-h-screen">
      <GameCategorySection
        title="Trending Games"
        games={trendingGames.data || []}
        isLoading={trendingGames.isLoading}
      />
      <GameCategorySection
        title="Action Games"
        games={actionGames.data || []}
        isLoading={actionGames.isLoading}
      />
      <GameCategorySection
        title="Battleground Games"
        games={battlegroundGames.data || []}
        isLoading={battlegroundGames.isLoading}
      />
      <GameCategorySection
        title="Racing Games"
        games={racingGames.data || []}
        isLoading={racingGames.isLoading}
      />
      <GameCategorySection
        title="Popular Downloads"
        games={popularGames.data || []}
        isLoading={popularGames.isLoading}
      />
    </main>
  );
};

export default HomePage;
