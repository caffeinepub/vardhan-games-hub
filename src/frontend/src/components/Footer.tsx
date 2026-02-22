import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'vardhan-games-hub'
  );

  return (
    <footer className="bg-black border-t border-red-900/20 py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <p className="text-gray-400">© {currentYear} Vardhan Games Hub – All Rights Reserved</p>
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            Built with <Heart className="h-4 w-4 text-red-600 fill-red-600 animate-pulse" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:text-red-500 transition-colors duration-300 font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
