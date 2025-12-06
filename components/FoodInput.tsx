import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Camera, Send, Loader2, Image as ImageIcon, X, Sparkles } from 'lucide-react';
import { analyzeFood } from '../services/geminiService';
import { FoodItem } from '../types';

// Simple ID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

interface FoodInputProps {
  onFoodAdd: (food: FoodItem) => void;
}

const FoodInput: React.FC<FoodInputProps> = ({ onFoodAdd }) => {
  const [text, setText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoSubmit, setAutoSubmit] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Effect to handle auto-submission when image is selected
  useEffect(() => {
    if (autoSubmit && selectedImage && !loading) {
      handleSubmit(new Event('submit') as any);
      setAutoSubmit(false); // Reset flag
    }
  }, [selectedImage, autoSubmit]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        // Trigger auto-submit logic
        setAutoSubmit(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault();
    if (!text && !selectedImage) return;

    setLoading(true);
    setError(null);

    try {
      let imageBase64 = undefined;
      let mimeType = undefined;

      if (selectedImage) {
        const matches = selectedImage.match(/^data:(.+);base64,(.+)$/);
        if (matches && matches.length === 3) {
            mimeType = matches[1];
            imageBase64 = matches[2];
        }
      }

      const result = await analyzeFood(text, imageBase64, mimeType);

      const newFood: FoodItem = {
        id: generateId(),
        ...result,
        timestamp: Date.now(),
        imageUrl: selectedImage || undefined,
      };

      onFoodAdd(newFood);
      setText('');
      handleRemoveImage();
    } catch (err) {
      console.error(err);
      setError("Failed to analyze food. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 border border-gray-800 transition-all hover:shadow-xl hover:shadow-black/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
           Track Your Meal
           <span className="text-xs font-normal text-emerald-500 bg-emerald-900/20 px-2 py-1 rounded-full border border-emerald-900/30 flex items-center gap-1">
             <Sparkles size={12} /> AI Powered
           </span>
        </h3>
      </div>
      
      {error && (
        <div className="mb-4 p-3 bg-red-900/20 text-red-400 border border-red-900/30 rounded-lg text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Main Input Area */}
        <div className="relative group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a description or upload a photo..."
            className="w-full pl-4 pr-12 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all placeholder-gray-500 text-gray-100"
            disabled={loading}
          />
          
          {/* Quick Camera Button inside input for desktop/backup */}
          <button
            type="button"
            onClick={handleCameraClick}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-emerald-500 transition-colors"
            title="Upload photo"
            disabled={loading}
          >
            <Camera size={20} />
          </button>
        </div>

        {/* Big Action Buttons */}
        {!selectedImage && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
             <button
               type="button"
               onClick={handleCameraClick}
               disabled={loading}
               className="flex items-center justify-center gap-2 py-3 bg-gray-800 hover:bg-gray-700 text-emerald-400 border border-gray-700 border-dashed rounded-xl transition-all font-medium"
             >
               <Camera size={18} />
               Snap / Upload Photo
             </button>
             <button
               type="submit"
               disabled={loading || !text}
               className={`flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all
                 ${!text 
                   ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700' 
                   : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20'
                 }`}
             >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                Track Text
             </button>
           </div>
        )}

        {/* Image Preview Area */}
        {selectedImage && (
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 animate-in fade-in zoom-in duration-300">
            <div className="flex items-start gap-4">
              <div className="relative">
                <img 
                  src={selectedImage} 
                  alt="Preview" 
                  className="h-24 w-24 object-cover rounded-lg border border-gray-600 shadow-sm"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"
                  disabled={loading}
                >
                  <X size={12} />
                </button>
              </div>
              
              <div className="flex-1 flex flex-col justify-center gap-2">
                 <p className="text-gray-300 text-sm italic">
                   {loading ? "Analyzing image for nutrients..." : "Ready to track!"}
                 </p>
                 {loading && (
                   <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500 animate-[loading_1s_ease-in-out_infinite]" style={{width: '50%'}}></div>
                   </div>
                 )}
                 {!loading && (
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-900/20"
                    >
                      Calculate Calories
                    </button>
                 )}
              </div>
            </div>
          </div>
        )}

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        <div className="text-center">
          <p className="text-xs text-gray-500">
            <span className="text-emerald-500 font-semibold">Tip:</span> Uploading a photo gives the most 100% accurate results!
          </p>
        </div>
      </form>
    </div>
  );
};

export default FoodInput;