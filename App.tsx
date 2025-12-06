import React, { useState, useEffect } from 'react';
import FoodInput from './components/FoodInput';
import DashboardStats from './components/DashboardStats';
import FoodCard from './components/FoodCard';
import { FoodItem } from './types';
import { UtensilsCrossed, Github } from 'lucide-react';

const App: React.FC = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedFoods = localStorage.getItem('nutriscan_foods');
    if (savedFoods) {
      try {
        setFoods(JSON.parse(savedFoods));
      } catch (e) {
        console.error("Failed to parse saved foods", e);
      }
    }
  }, []);

  // Save to local storage whenever foods change
  useEffect(() => {
    localStorage.setItem('nutriscan_foods', JSON.stringify(foods));
  }, [foods]);

  const handleAddFood = (food: FoodItem) => {
    setFoods(prev => [food, ...prev]);
  };

  const handleDeleteFood = (id: string) => {
    setFoods(prev => prev.filter(f => f.id !== id));
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear your entire history?")) {
      setFoods([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-20">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500">
              <UtensilsCrossed size={20} />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">NutriScan<span className="text-emerald-500">AI</span></h1>
          </div>
          <div className="text-sm text-gray-500 font-medium hidden sm:block">
            Powered by Gemini
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro Text */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl font-bold text-white">Hello, Healthy Eater! 👋</h2>
          <p className="text-gray-400 mt-1">Track your calories and macros accurately with AI.</p>
        </div>

        {/* Stats Dashboard */}
        <DashboardStats foods={foods} />

        {/* Input Form */}
        <FoodInput onFoodAdd={handleAddFood} />

        {/* History List */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Today's Meals</h3>
            {foods.length > 0 && (
              <button 
                onClick={handleClearHistory}
                className="text-sm text-gray-500 hover:text-red-400 transition-colors font-medium"
              >
                Clear History
              </button>
            )}
          </div>

          {foods.length === 0 ? (
            <div className="text-center py-12 bg-gray-900 rounded-2xl border border-dashed border-gray-800">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="text-gray-600" size={32} />
              </div>
              <h3 className="text-gray-200 font-medium">No meals tracked yet</h3>
              <p className="text-gray-500 text-sm mt-1">Add your first meal above to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {foods.map(food => (
                <FoodCard 
                  key={food.id} 
                  food={food} 
                  onDelete={handleDeleteFood} 
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;