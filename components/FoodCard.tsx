import React from 'react';
import { FoodItem } from '../types';
import { Leaf, Clock, Trash2 } from 'lucide-react';

interface FoodCardProps {
  food: FoodItem;
  onDelete: (id: string) => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ food, onDelete }) => {
  const date = new Date(food.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Determine health color based on score (dark mode optimized)
  const getHealthColor = (score: number) => {
    if (score >= 8) return 'text-emerald-400 bg-emerald-900/30 border border-emerald-900/50';
    if (score >= 5) return 'text-yellow-400 bg-yellow-900/30 border border-yellow-900/50';
    return 'text-red-400 bg-red-900/30 border border-red-900/50';
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-5 mb-4 shadow-sm border border-gray-800 flex flex-col md:flex-row gap-4 transition-all hover:shadow-md hover:shadow-black/20 group">
      {/* Image Section */}
      <div className="flex-shrink-0">
        {food.imageUrl ? (
          <img 
            src={food.imageUrl} 
            alt={food.name} 
            className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover border border-gray-800"
          />
        ) : (
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-gray-800 flex items-center justify-center border border-gray-700">
            <Leaf className="text-emerald-800" size={32} />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className="text-lg font-bold text-gray-100 leading-tight">{food.name}</h4>
            <div className={`px-2 py-1 rounded-lg text-xs font-bold ${getHealthColor(food.healthScore)}`}>
              Score: {food.healthScore}/10
            </div>
          </div>
          <p className="text-gray-400 text-sm mt-1 line-clamp-2">{food.description}</p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-4">
             <div className="text-center">
                <span className="block text-xs text-gray-500 font-medium">Protein</span>
                <span className="block text-sm font-bold text-gray-300">{Math.round(food.macros.protein)}g</span>
             </div>
             <div className="text-center">
                <span className="block text-xs text-gray-500 font-medium">Carbs</span>
                <span className="block text-sm font-bold text-gray-300">{Math.round(food.macros.carbs)}g</span>
             </div>
             <div className="text-center">
                <span className="block text-xs text-gray-500 font-medium">Fats</span>
                <span className="block text-sm font-bold text-gray-300">{Math.round(food.macros.fats)}g</span>
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
                <span className="block text-lg font-bold text-white">{Math.round(food.calories)}</span>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">kcal</span>
            </div>
          </div>
        </div>
      </div>
      
       {/* Actions & Meta - absolute positioning for delete on desktop, relative on mobile */}
       <div className="flex md:flex-col justify-between items-end md:items-end mt-2 md:mt-0 md:ml-2">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock size={12} />
            <span>{date}</span>
          </div>
          <button 
            onClick={() => onDelete(food.id)}
            className="p-2 text-gray-500 hover:text-red-400 transition-colors rounded-full hover:bg-red-900/20 opacity-100 md:opacity-0 md:group-hover:opacity-100"
            title="Delete entry"
          >
            <Trash2 size={16} />
          </button>
       </div>
    </div>
  );
};

export default FoodCard;