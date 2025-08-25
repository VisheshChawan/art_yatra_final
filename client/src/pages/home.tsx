import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Palette, Search, MapPin, Sparkles, ArrowRight, Star, CheckCircle } from "lucide-react"; // merged: include Search here
import FileUpload from "@/components/file-upload";
import ArtStyleCard from "@/components/art-style-card";
import LoadingSpinner from "@/components/loading-spinner";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import type { ArtStyle } from "@shared/schema";

export default function Home() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Optionally redirect to login after logout
    window.location.href = "/login";
  }
  
  const [, setLocation] = useLocation();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);

  const { data: artStyles = [], isLoading: artStylesLoading } = useQuery<ArtStyle[]>({
    queryKey: ["/api/artstyles"],
  });

  const handleImageUpload = (imageData: string) => {
    setUploadedImage(imageData);
  };

  const handleClassify = async () => {
    if (!uploadedImage) return;

    setIsClassifying(true);

    try {
      // Convert base64 to file for upload
      const base64Data = uploadedImage.split(",")[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const file = new File([byteArray], "artwork.jpg", { type: "image/jpeg" });

      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/classify", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Classification failed");
      }

      const result = await response.json();

      // Navigate to map with classification result
      sessionStorage.setItem("classificationResult", JSON.stringify(result));
      sessionStorage.setItem("uploadedImage", uploadedImage);
      setLocation("/map");
    } catch (error) {
      console.error("Classification error:", error);
      alert("Failed to classify artwork. Please try again.");
    } finally {
      setIsClassifying(false);
    }
  };

  const resetUpload = () => {
    setUploadedImage(null);
  };

  if (isClassifying) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center text-white">
          <LoadingSpinner
            text="Analyzing your artwork..."
            subtitle="Our AI is identifying the art style and cultural origins"
            variant="art"
          />
          <div className="mt-8 space-y-2">
            <div className="flex justify-center space-x-2">
              <Sparkles className="animate-pulse" size={20} />
              <span className="text-lg">Discovering cultural heritage...</span>
              <Sparkles className="animate-pulse" size={20} />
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
              <div className="relative">
                <Palette className="text-orange-500" size={32} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
              </div>
              <h1 className="text-2xl font-display font-bold gradient-text">
                ArtYatra
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105">
                Home
              </a>
              <Button 
                onClick={handleLogout} 
                className="btn-primary text-white px-6 py-2 rounded-lg shadow-lg"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="gradient-bg text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="fade-in-up">
            <div className="flex justify-center mb-6">
              <div className="flex space-x-2">
                <Star className="text-yellow-300 animate-pulse" size={24} />
                <Star className="text-yellow-300 animate-pulse" size={24} style={{ animationDelay: '0.2s' }} />
                <Star className="text-yellow-300 animate-pulse" size={24} style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
              Discover India's Rich
              <span className="block text-yellow-200">Artistic Heritage</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-95 leading-relaxed">
              Upload artwork images and explore their origins through AI-powered classification and interactive mapping
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-sm">🎨 8+ Art Styles</span>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-sm">🗺️ Interactive Maps</span>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-sm">🤖 AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Upload Section */}
      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6">
                <Sparkles size={16} />
                <span className="text-sm font-medium">Start Your Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6">
                Begin Your Art Adventure
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
                Upload an image of Indian artwork to discover its style, cultural origins, and fascinating history
              </p>
            </div>

            <Card className="bg-gradient-to-br from-white to-orange-50 shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-8 md:p-12">
                {!uploadedImage ? (
                  <FileUpload onImageUpload={handleImageUpload} />
                ) : (
                  <div className="text-center fade-in-scale" data-testid="image-preview">
                    <div className="relative inline-block">
                      <img
                        src={uploadedImage}
                        alt="Uploaded artwork preview"
                        className="max-w-md mx-auto rounded-2xl shadow-2xl image-hover"
                        data-testid="preview-image"
                      />
                      <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-2">
                        <CheckCircle size={20} />
                      </div>
                    </div>
                    <div className="mt-8 space-y-4">
                      <p className="text-lg text-gray-700 font-medium">Ready to analyze your artwork?</p>
                      <div className="flex justify-center space-x-4">
                        <Button
                          onClick={handleClassify}
                          className="btn-primary text-white px-8 py-3 text-lg"
                          data-testid="button-classify"
                        >
                          <Upload className="mr-2" size={20} />
                          Classify Artwork
                        </Button>
                        <Button 
                          onClick={resetUpload} 
                          variant="outline" 
                          className="border-orange-300 text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg"
                          data-testid="button-reset"
                        >
                          Upload Different Image
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Enhanced Feature Cards */}
            <div className="grid md:grid-cols-2 gap-6 mt-12">
              {/* Upload to Database Card */}
              <Card 
                className="card-hover bg-gradient-to-br from-blue-50 to-indigo-50 border-0 cursor-pointer group" 
                onClick={() => setLocation("/upload-db")}
              >
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="bg-blue-100 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Upload to Database</h3>
                  <p className="text-gray-600 mb-4">Contribute your art to Swecha Corpus</p>
                  <div className="flex items-center text-blue-600 group-hover:translate-x-1 transition-transform duration-300">
                    <span className="text-sm font-medium">Get Started</span>
                    <ArrowRight className="ml-2" size={16} />
                  </div>
                </CardContent>
              </Card>

              {/* Search Card */}
              <Card 
                className="card-hover bg-gradient-to-br from-green-50 to-emerald-50 border-0 cursor-pointer group" 
                onClick={() => setLocation("/search")}
              >
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="bg-green-100 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Search className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Art Explorer</h3>
                  <p className="text-gray-600 mb-4">Find by category or location (AP & Telangana)</p>
                  <div className="flex items-center text-green-600 group-hover:translate-x-1 transition-transform duration-300">
                    <span className="text-sm font-medium">Explore Now</span>
                    <ArrowRight className="ml-2" size={16} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Art Styles Gallery Preview */}
            <div className="mt-24">
              <div className="text-center mb-12">
                <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6">
                  <Palette size={16} />
                  <span className="text-sm font-medium">Featured Styles</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-4">
                  Supported Art Styles
                </h3>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Explore the diverse range of Indian art forms our AI can identify and classify
                </p>
              </div>

              {artStylesLoading ? (
                <div className="flex justify-center">
                  <LoadingSpinner text="Loading art styles..." variant="art" />
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-8 stagger-children" data-testid="art-styles-grid">
                  {artStyles.slice(0, 3).map((artStyle) => (
                    <ArtStyleCard key={artStyle.id} artStyle={artStyle} showFullDetails={false} />
                  ))}
                </div>
              )}
              
              {artStyles.length > 3 && (
                <div className="text-center mt-12">
                  <Button 
                    onClick={() => setLocation("/search")}
                    className="btn-primary text-white px-8 py-3 text-lg"
                  >
                    <MapPin className="mr-2" size={20} />
                    Explore All Art Styles
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex justify-center items-center mb-6">
              <Palette className="text-orange-400 mr-3" size={32} />
              <h3 className="text-2xl font-display font-bold text-orange-400">ArtYatra</h3>
            </div>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
              Discovering and preserving India's rich artistic heritage through cutting-edge technology and AI innovation
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">8+</div>
                <div className="text-sm text-gray-400">Art Styles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">2</div>
                <div className="text-sm text-gray-400">States</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">100%</div>
                <div className="text-sm text-gray-400">AI Powered</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ArtYatra. Preserving cultural heritage through innovation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}