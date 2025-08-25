import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Sparkles, Star, ArrowRight } from "lucide-react";
import type { ArtStyle } from "@shared/schema";

interface ArtStyleCardProps {
  artStyle: ArtStyle;
  isHighlighted?: boolean;
  showFullDetails?: boolean;
}

// Sample image URLs for different art styles
const getArtStyleImage = (artStyleName: string): string => {
  const imageMap: Record<string, string> = {
    'Warli Art': 'https://artbellz.com/wp-content/uploads/2024/04/Indian-tribal-Art-Warli-Painting-of-people-dancing-Painting-home-decor-white.webp',
    'Pochampally Ikat': 'https://mapacademy.io/wp-content/uploads/2022/04/pochampally-ikat-10Thumbnail.jpg',
    'Thanjavur Painting': 'https://5.imimg.com/data5/SELLER/Default/2023/6/318788257/ZT/MC/AM/30597499/gaja-lakshmi-tanjore-painting.jpg',
    'Madhubani Painting': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4sVlLc1XrhZXvPk3haP-bMeL0eqlGsZuRbQ&s',
    'Kalamkari': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZEbHyRDj6i9GLO3ldR0kd1opqHAJOx7iCNw&s',
    'Pattachitra': 'https://hobbyindia.store/cdn/shop/products/C1195_1200x1200.jpg?v=1720769027',
    'Gond Art': 'https://www.memeraki.com/cdn/shop/files/Bonds-of-Beauty-Gond-Art-Expressions-by-Kailash-Pradhan-2_800x.png?v=1726338113',
    'Pichwai Painting': 'https://cdn.shopify.com/s/files/1/0259/9737/7594/files/11c_a355f480-8a4e-46db-98a9-e8d4fb1e09d6_300x@2x.jpg?v=1693132118',
  };
  
  return imageMap[artStyleName] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400';
};

const getMarkerColor = (artStyleName: string) => {
  const colorMap: Record<string, string> = {
    'Warli Art': 'bg-orange-500',
    'Pochampally Ikat': 'bg-orange-600',
    'Thanjavur Painting': 'bg-orange-400',
    'Madhubani Painting': 'bg-orange-700',
    'Kalamkari': 'bg-orange-300',
    'Pattachitra': 'bg-blue-500',
    'Gond Art': 'bg-green-600',
    'Pichwai Painting': 'bg-orange-500',
  };
  
  return colorMap[artStyleName] || 'bg-orange-500';
};

const getGradientClass = (artStyleName: string) => {
  const gradientMap: Record<string, string> = {
    'Warli Art': 'from-orange-50 to-orange-100',
    'Pochampally Ikat': 'from-orange-50 to-red-100',
    'Thanjavur Painting': 'from-yellow-50 to-orange-100',
    'Madhubani Painting': 'from-orange-50 to-pink-100',
    'Kalamkari': 'from-blue-50 to-indigo-100',
    'Pattachitra': 'from-purple-50 to-blue-100',
    'Gond Art': 'from-green-50 to-emerald-100',
    'Pichwai Painting': 'from-orange-50 to-yellow-100',
  };
  
  return gradientMap[artStyleName] || 'from-orange-50 to-yellow-100';
};

export default function ArtStyleCard({ 
  artStyle, 
  isHighlighted = false, 
  showFullDetails = false 
}: ArtStyleCardProps) {
  const markerColorClass = getMarkerColor(artStyle.name);
  const gradientClass = getGradientClass(artStyle.name);
  const imageUrl = artStyle.imageUrl || getArtStyleImage(artStyle.name);
  
  return (
    <Card 
      className={`card-hover bg-gradient-to-br ${gradientClass} shadow-xl border-0 overflow-hidden group ${
        isHighlighted ? 'ring-4 ring-orange-400 ring-offset-4 scale-105' : ''
      }`}
      data-testid={`card-art-style-${artStyle.id}`}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={`${artStyle.name} example`}
          className="w-full h-56 object-cover image-hover group-hover:scale-110 transition-transform duration-700"
          data-testid={`img-art-style-${artStyle.id}`}
        />
        
        {/* Overlay with location */}
        <div className="absolute top-4 left-4 bg-black bg-opacity-60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
          <MapPin size={14} className="mr-1" />
          {artStyle.state}
        </div>
        
        {/* Highlight badge */}
        {isHighlighted && (
          <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center animate-pulse">
            <Star size={14} className="mr-1" />
            Matched!
          </div>
        )}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className={`w-4 h-4 ${markerColorClass} rounded-full mr-3 animate-pulse`} />
            <h4 className="text-xl font-display font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-300" data-testid={`text-name-${artStyle.id}`}>
              {artStyle.name}
            </h4>
          </div>
          {isHighlighted && (
            <div className="flex space-x-1">
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
            </div>
          )}
        </div>
        
        {/* Location */}
        <p className="text-gray-600 text-sm mb-4 flex items-center" data-testid={`text-location-${artStyle.id}`}>
          <MapPin className="mr-1" size={14} />
          {artStyle.state}, India
        </p>
        
        {/* Description */}
        <p className="text-gray-700 mb-6 leading-relaxed" data-testid={`text-description-${artStyle.id}`}>
          {artStyle.description}
        </p>
        
        {/* Fun Facts Section */}
        <div className="bg-white bg-opacity-70 backdrop-blur-sm p-4 rounded-xl border border-white/50">
          <div className="flex items-center mb-3">
            <Sparkles className="text-orange-500 mr-2" size={16} />
            <h5 className="font-semibold text-gray-800">Fun Facts</h5>
          </div>
          <ul className="text-sm text-gray-700 space-y-2" data-testid={`list-fun-facts-${artStyle.id}`}>
            {Array.isArray(artStyle.funFacts) ? (
              artStyle.funFacts.map((fact, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>{fact}</span>
                </li>
              ))
            ) : (
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                <span>Rich cultural heritage and traditional significance</span>
              </li>
            )}
          </ul>
        </div>
        
        {/* Cultural Significance (if showFullDetails) */}
        {showFullDetails && artStyle.culturalSignificance && (
          <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
            <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Sparkles className="text-blue-500 mr-2" size={16} />
              Cultural Significance
            </h5>
            <p className="text-sm text-gray-700 leading-relaxed" data-testid={`text-cultural-significance-${artStyle.id}`}>
              {artStyle.culturalSignificance}
            </p>
          </div>
        )}
        
        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <Button 
            className="w-full btn-primary text-white group-hover:scale-105 transition-transform duration-300"
            onClick={() => {
              // Navigate to search page with this art style
              window.location.href = `/search?category=${encodeURIComponent(artStyle.name)}`;
            }}
          >
            <span>Learn More</span>
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
