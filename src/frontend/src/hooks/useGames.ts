import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Category, Game } from '../backend';

export function useGamesByCategory(category: Category) {
  const { actor, isFetching } = useActor();

  return useQuery<Game[]>({
    queryKey: ['games', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGamesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllGames() {
  const { actor, isFetching } = useActor();

  return useQuery<Game[]>({
    queryKey: ['games', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGame(name: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Game | null>({
    queryKey: ['game', name],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getGame(name);
    },
    enabled: !!actor && !isFetching && !!name,
  });
}
