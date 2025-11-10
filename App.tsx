import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PoseSelector from './components/PoseSelector';
import GeneratedImage from './components/GeneratedImage';
import Loader from './components/Loader';
import { POSE_OPTIONS } from './constants';
import { generateCombinedImage, applyStyleTransfer } from './services/geminiService';

const App: React.FC = () => {
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [selectedPose, setSelectedPose] = useState<string>(POSE_OPTIONS[0].value);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isStyling, setIsStyling] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!image1 || !image2) {
      setError('Please upload both images.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedImage(null);

    try {
      const result = await generateCombinedImage(image1, image2, selectedPose);
      setGeneratedImage(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Generation failed: ${err.message}`);
      } else {
        setError('An unknown error occurred during image generation.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [image1, image2, selectedPose]);

  const handleApplyStyle = async (style: string) => {
    if (!generatedImage) {
        setError("No generated image available to apply style.");
        return;
    }
    setError(null);
    setIsStyling(true);

    try {
      const result = await applyStyleTransfer(generatedImage, style);
      setGeneratedImage(result);
    } catch (err) {
       if (err instanceof Error) {
        setError(`Styling failed: ${err.message}`);
      } else {
        setError('An unknown error occurred during style transfer.');
      }
    } finally {
        setIsStyling(false);
    }
  };


  const handleStartOver = () => {
    setImage1(null);
    setImage2(null);
    setSelectedPose(POSE_OPTIONS[0].value);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };
  
  const isButtonDisabled = !image1 || !image2 || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4">
      <div className="w-full max-w-5xl mx-auto">
        <Header />
        <main className="mt-8">
          {generatedImage ? (
             <div className="flex flex-col items-center gap-4">
               {error && <div className="bg-red-900/50 text-red-200 border border-red-700 p-3 rounded-md text-center max-w-lg w-full">{error}</div>}
               <GeneratedImage 
                  imageDataUrl={generatedImage} 
                  onRegenerate={handleGenerate} 
                  onStartOver={handleStartOver}
                  onApplyStyle={handleApplyStyle}
                  isStyling={isStyling}
               />
             </div>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
                <ImageUploader id="image1" label="Upload First Person" onImageChange={setImage1} />
                <ImageUploader id="image2" label="Upload Second Person" onImageChange={setImage2} />
              </div>
              <div className="w-full max-w-md">
                 <PoseSelector selectedPose={selectedPose} onPoseChange={setSelectedPose} />
              </div>

              {error && <div className="bg-red-900/50 text-red-200 border border-red-700 p-3 rounded-md text-center">{error}</div>}

              {isLoading ? (
                <div className="mt-6">
                    <Loader />
                </div>
              ) : (
                <button
                  onClick={handleGenerate}
                  disabled={isButtonDisabled}
                  className="mt-6 px-12 py-4 text-lg font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                  Generate Image
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
