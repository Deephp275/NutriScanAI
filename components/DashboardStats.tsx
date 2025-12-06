import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FoodItem } from '../types';
import { Activity, Flame, Zap, Droplet } from 'lucide-react';

interface DashboardStatsProps {
  foods: FoodItem[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ foods }) => {
  const totalCalories = foods.reduce((acc, curr) => acc + curr.calories, 0);
  const totalProtein = foods.reduce((acc, curr) => acc + curr.macros.protein, 0);
  const totalCarbs = foods.reduce((acc, curr) => acc + curr.macros.carbs, 0);
  const totalFats = foods.reduce((acc, curr) => acc + curr.macros.fats, 0);

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#10B981' }, // Emerald 500
    { name: 'Carbs', value: totalCarbs, color: '#3B82F6' },    // Blue 500
    { name: 'Fats', value: totalFats, color: '#F59E0B' },     // Amber 500
  ];

  // If no data, show a dark grey placeholder
  const chartData = totalCalories > 0 ? macroData : [{ name: 'Empty', value: 1, color: '#374151' }];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Calorie Card */}
      <div className="bg-gray-900 rounded-2xl shadow-sm p-6 flex flex-col justify-between border border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-100">Calories Today</h2>
          <div className="p-2 bg-orange-900/20 rounded-full text-orange-500">
            <Flame size={20} />
          </div>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold text-white">{Math.round(totalCalories)}</span>
          <span className="text-gray-400 mb-2 font-medium">kcal</span>
        </div>
        <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-1000" 
            style={{ width: `${Math.min((totalCalories / 2500) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">Target: 2500 kcal (Example)</p>
      </div>

      {/* Macros Card */}
      <div className="bg-gray-900 rounded-2xl shadow-sm p-6 border border-gray-800">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-100">Macronutrients</h2>
           <div className="p-2 bg-blue-900/20 rounded-full text-blue-500">
            <Activity size={20} />
          </div>
        </div>
        
        <div className="flex items-center">
          {/* Chart */}
          <div className="w-32 h-32 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F3F4F6', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#F3F4F6' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xs font-bold text-gray-500">MACROS</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 ml-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-gray-300">Protein</span>
              </div>
              <span className="text-sm font-bold text-white">{Math.round(totalProtein)}g</span>
            </div>
             <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-gray-300">Carbs</span>
              </div>
              <span className="text-sm font-bold text-white">{Math.round(totalCarbs)}g</span>
            </div>
             <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="text-sm text-gray-300">Fats</span>
              </div>
              <span className="text-sm font-bold text-white">{Math.round(totalFats)}g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;