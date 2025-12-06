export interface Macros {
  protein: number;
  carbs: number;
  fats: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  macros: Macros;
  description: string;
  timestamp: number;
  imageUrl?: string; // Optional: if the user uploaded an image
  healthScore: number; // 1-10 scale
}

export interface FoodAnalysisResponse {
  name: string;
  calories: number;
  macros: Macros;
  description: string;
  healthScore: number;
}

export type LoadingState = 'idle' | 'analyzing' | 'success' | 'error';