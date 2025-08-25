import { Sparkles, Globe, Palette, MapPin } from "lucide-react";

interface LoadingSpinnerProps {
  text?: string;
  subtitle?: string;
  variant?: 'default' | 'art' | 'map' | 'search';
}

export default function LoadingSpinner({ 
  text = "Loading...", 
  subtitle,
  variant = 'default'
}: LoadingSpinnerProps) {
  const getIcon = () => {
    switch (variant) {
      case 'art':
        return <Palette className="text-orange-500 animate-pulse" size={32} />;
      case 'map':
        return <MapPin className="text-blue-500 animate-pulse" size={32} />;
      case 'search':
        return <Globe className="text-green-500 animate-pulse" size={32} />;
      default:
        return <Sparkles className="text-orange-500 animate-pulse" size={32} />;
    }
  };

  const getSpinnerClass = () => {
    switch (variant) {
      case 'art':
        return 'border-orange-500 border-t-orange-300';
      case 'map':
        return 'border-blue-500 border-t-blue-300';
      case 'search':
        return 'border-green-500 border-t-green-300';
      default:
        return 'border-orange-500 border-t-orange-300';
    }
  };

  return (
    <div className="text-center py-12 fade-in" data-testid="loading-spinner">
      <div className="flex justify-center mb-6">
        {getIcon()}
      </div>
      <div className={`loading-spinner mx-auto mb-6 ${getSpinnerClass()}`} />
      <h3 className="text-2xl font-semibold text-gray-800 mb-4 animate-pulse" data-testid="loading-text">
        {text}
      </h3>
      {subtitle && (
        <p className="text-gray-600 text-lg leading-relaxed" data-testid="loading-subtitle">
          {subtitle}
        </p>
      )}
      <div className="mt-8 flex justify-center space-x-2">
        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
}
