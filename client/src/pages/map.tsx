import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, MapPin, Sparkles, Star, Trophy, Globe } from "lucide-react";
import IndiaMap from "@/components/india-map";
import ArtStyleCard from "@/components/art-style-card";
import LoadingSpinner from "@/components/loading-spinner";
import { useQuery } from "@tanstack/react-query";
import type { ArtStyle } from "@shared/schema";

interface ClassificationResult {
  classification: {
    id: string;
    confidence: number;
    reasoning: string;
  };
  artStyle: ArtStyle;
}

export default function Map() {
  const [, setLocation] = useLocation();
  const [classificationResult, setClassificationResult] = useState<ClassificationResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const { data: artStyles = [], isLoading: artStylesLoading } = useQuery<ArtStyle[]>({
    queryKey: ["/api/artstyles"],
  });

  useEffect(() => {
    // Get classification result from session storage
    const storedResult = sessionStorage.getItem('classificationResult');
    const storedImage = sessionStorage.getItem('uploadedImage');
    
    if (storedResult) {
      setClassificationResult(JSON.parse(storedResult));
    }
    
    if (storedImage) {
      setUploadedImage(storedImage);
    }
    
    // If no result, redirect to home
    if (!storedResult) {
      setLocation('/');
    }
  }, [setLocation]);

  const handleBackToUpload = () => {
    // Clear session storage
    sessionStorage.removeItem('classificationResult');
    sessionStorage.removeItem('uploadedImage');
    setLocation('/');
  };

  if (artStylesLoading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center text-white">
          <LoadingSpinner text="Loading map data..." variant="map" />
          <div className="mt-8 space-y-2">
            <div className="flex justify-center space-x-2">
              <Globe className="animate-pulse" size={20} />
              <span className="text-lg">Preparing your art journey...</span>
              <Globe className="animate-pulse" size={20} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-orange-50 to-yellow-50">
      {/* Enhanced Navigation */}
      <nav className="nav-glass sticky top-0 z-50" data-testid="navigation">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <MapPin className="text-orange-500" size={28} />
              <h1 className="text-2xl font-display font-bold gradient-text">
                Art Heritage Map
              </h1>
            </div>
            <Button 
              onClick={handleBackToUpload}
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300"
              data-testid="button-back-home"
            >
              <ArrowLeft className="mr-2" size={16} />
              Back to Upload
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6">
            <Globe size={16} />
            <span className="text-sm font-medium">Interactive Map</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6">
            Art Heritage Map of India
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Explore the geographical origins of different Indian art styles and discover their cultural significance
          </p>
        </div>

        {/* Enhanced Classification Result Card */}
        {classificationResult && (
          <Card className="max-w-4xl mx-auto mb-12 bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-2xl border-0 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center justify-between" data-testid="classification-result">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-white bg-opacity-20 p-4 rounded-full">
                    <Trophy size={32} />
                  </div>
                  <div className="ml-6">
                    <div className="flex items-center mb-2">
                      <h3 className="text-2xl font-bold" data-testid="text-art-style">
                        {classificationResult.artStyle.name}
                      </h3>
                      <div className="ml-4 flex space-x-1">
                        <Star className="text-yellow-300" size={20} />
                        <Star className="text-yellow-300" size={20} />
                        <Star className="text-yellow-300" size={20} />
                      </div>
                    </div>
                    <p className="text-lg opacity-90 mb-2" data-testid="text-confidence">
                      Confidence: <span className="font-bold">{classificationResult.classification.confidence}%</span>
                    </p>
                    <p className="text-lg" data-testid="text-description">
                      Your artwork has been classified as <span className="font-bold">{classificationResult.artStyle.name}</span> from {classificationResult.artStyle.state}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="bg-white bg-opacity-20 p-4 rounded-full">
                    <CheckCircle size={32} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Map Container */}
        <Card className="bg-white shadow-2xl border-0 overflow-hidden mb-16">
          <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="text-blue-600" size={24} />
                <h3 className="text-xl font-semibold text-gray-800">Interactive Heritage Map</h3>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>Art Style Origins</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <IndiaMap 
              artStyles={artStyles} 
              highlightedArtStyle={classificationResult?.artStyle}
            />
          </div>
        </Card>

        {/* Enhanced Art Style Details Cards */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6">
              <Sparkles size={16} />
              <span className="text-sm font-medium">All Art Styles</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-4">
              Explore All Art Styles
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover the rich diversity of Indian art forms and their cultural significance
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {artStyles.map((artStyle) => (
              <ArtStyleCard 
                key={artStyle.id} 
                artStyle={artStyle}
                isHighlighted={classificationResult?.artStyle.id === artStyle.id}
                showFullDetails={true}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-0 shadow-xl max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6">
                <div className="bg-orange-100 p-4 rounded-full">
                  <Sparkles className="text-orange-600" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                Ready for Another Discovery?
              </h3>
              <p className="text-gray-600 mb-8 text-lg">
                Upload another artwork and continue exploring India's rich artistic heritage
              </p>
              <div className="flex justify-center space-x-4">
                <Button 
                  onClick={handleBackToUpload}
                  className="btn-primary text-white px-8 py-3 text-lg"
                  data-testid="button-upload-another"
                >
                  <ArrowLeft className="mr-2" size={20} />
                  Upload Another Artwork
                </Button>
                <Button 
                  onClick={() => setLocation("/search")}
                  variant="outline"
                  className="border-orange-300 text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg"
                >
                  <MapPin className="mr-2" size={20} />
                  Explore All Styles
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
