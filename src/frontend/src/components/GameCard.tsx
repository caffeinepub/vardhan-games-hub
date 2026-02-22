import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Game } from '../backend';

interface GameCardProps {
  game: Game;
}

const GameCard = ({ game }: GameCardProps) => {
  const formatFileSize = (bytes: bigint) => {
    const kb = Number(bytes);
    if (kb < 1024) return `${kb} KB`;
    const mb = kb / 1024;
    if (mb < 1024) return `${mb.toFixed(1)} MB`;
    const gb = mb / 1024;
    return `${gb.toFixed(2)} GB`;
  };

  return (
    <Card className="group bg-card/50 backdrop-blur-sm border-red-900/20 hover:border-red-600/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-600/20 overflow-hidden">
      <div className="relative overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-red-950/30 to-black overflow-hidden">
          <img
            src={game.thumbnailUrl}
            alt={game.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          {formatFileSize(game.fileSize)}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-white group-hover:text-red-600 transition-colors duration-300">
          {game.name}
        </CardTitle>
        <CardDescription className="text-gray-400 line-clamp-2">{game.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{Number(game.downloads).toLocaleString()} downloads</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-red-600 hover:bg-red-700 text-white transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-600/50">
          <Download className="mr-2 h-4 w-4" />
          Download Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default GameCard;
