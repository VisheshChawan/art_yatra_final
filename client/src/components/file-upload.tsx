import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileImage, Sparkles, CheckCircle, AlertCircle } from "lucide-react";

interface FileUploadProps {
  onImageUpload: (imageData: string) => void;
}

export default function FileUpload({ onImageUpload }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    setUploadStatus('uploading');
    setErrorMessage('');

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select an image file (JPG, PNG, GIF)');
      setUploadStatus('error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setErrorMessage('File size must be less than 10MB');
      setUploadStatus('error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setUploadStatus('success');
        setTimeout(() => {
          onImageUpload(e.target.result as string);
          setUploadStatus('idle');
        }, 500);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read file. Please try again.');
      setUploadStatus('error');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetStatus = () => {
    setUploadStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="relative">
      <div
        className={`upload-zone rounded-2xl p-12 text-center bg-gradient-to-br from-white to-orange-50 cursor-pointer transition-all duration-500 ${
          isDragOver ? 'drag-over' : ''
        } ${uploadStatus === 'success' ? 'border-green-500 bg-green-50' : ''} ${
          uploadStatus === 'error' ? 'border-red-500 bg-red-50' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        data-testid="upload-zone"
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileInputChange}
          data-testid="input-file"
        />
        
        {/* Status-based content */}
        {uploadStatus === 'idle' && (
          <div className="fade-in">
            <div className="relative mb-6">
              <FileImage className="text-orange-500 mx-auto" size={80} />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                <Sparkles className="text-orange-500" size={16} />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Drop your artwork image here
            </h3>
            <p className="text-gray-600 mb-8 text-lg">
              or click to browse from your device
            </p>
            <Button 
              className="btn-primary text-white px-8 py-3 text-lg shadow-lg"
              data-testid="button-choose-image"
            >
              <Upload className="mr-2" size={20} />
              Choose Image
            </Button>
            
            <div className="mt-8 space-y-2">
              <div className="flex justify-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  JPG, PNG, GIF
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Max 10MB
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  High Quality
                </div>
              </div>
            </div>
          </div>
        )}

        {uploadStatus === 'uploading' && (
          <div className="fade-in-scale">
            <div className="loading-spinner mx-auto mb-6"></div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Processing your image...
            </h3>
            <p className="text-gray-600">
              Please wait while we prepare your artwork for analysis
            </p>
          </div>
        )}

        {uploadStatus === 'success' && (
          <div className="fade-in-scale">
            <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <CheckCircle className="text-green-600" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Image uploaded successfully!
            </h3>
            <p className="text-green-600">
              Your artwork is ready for analysis
            </p>
          </div>
        )}

        {uploadStatus === 'error' && (
          <div className="fade-in-scale">
            <div className="bg-red-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <AlertCircle className="text-red-600" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-red-800 mb-2">
              Upload failed
            </h3>
            <p className="text-red-600 mb-4">
              {errorMessage}
            </p>
            <Button 
              onClick={resetStatus}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2"
            >
              Try Again
            </Button>
          </div>
        )}
      </div>

      {/* Drag overlay */}
      {isDragOver && (
        <div className="absolute inset-0 bg-orange-500 bg-opacity-20 rounded-2xl flex items-center justify-center">
          <div className="text-center text-orange-700">
            <Upload className="mx-auto mb-4" size={48} />
            <p className="text-xl font-semibold">Drop your image here</p>
          </div>
        </div>
      )}
    </div>
  );
}
