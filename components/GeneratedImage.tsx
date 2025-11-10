import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import RetryIcon from './icons/RetryIcon';
import StyleSelector from './StyleSelector';

interface GeneratedImageProps {
  imageDataUrl: string;
  onRegenerate: () => void;
  onStartOver: () => void;
  onApplyStyle: (style: string) => void;
  isStyling: boolean;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ 
  imageDataUrl, 
  onRegenerate, 
  onStartOver,
  onApplyStyle,
  isStyling
}) => {

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageDataUrl;
    link.download = 'ai-couple-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-6">
      <div className="w-full aspect-square rounded-lg shadow-2xl overflow-hidden border-2 border-purple-500/50 relative">
        <img src={imageDataUrl} alt="Generated couple" className="w-full h-full object-cover" />
         {isStyling && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-purple-400"></div>
            <p className="text-gray-300 text-lg mt-4">Applying new style...</p>
          </div>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <button
          onClick={handleDownload}
          disabled={isStyling}
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Download
        </button>
        <button
          onClick={onRegenerate}
          disabled={isStyling}
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-purple-200 bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RetryIcon className="w-5 h-5 mr-2" />
          Generate Again
        </button>
      </div>

      <StyleSelector onStyleSelect={onApplyStyle} isStyling={isStyling} />

       <button 
        onClick={onStartOver}
        disabled={isStyling}
        className="text-gray-400 hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Start Over
      </button>
    </div>
  );
};

export default GeneratedImage;
