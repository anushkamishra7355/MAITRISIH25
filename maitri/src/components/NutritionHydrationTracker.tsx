import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Apple, 
  Droplets, 
  Utensils, 
  Plus, 
  Minus, 
  Target, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Heart,
  Brain,
  Shield,
  Calendar,
  BarChart3
} from 'lucide-react';

interface NutritionEntry {
  id: string;
  food: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins: {
    vitaminC: number;
    vitaminD: number;
    vitaminB12: number;
    folate: number;
    iron: number;
    calcium: number;
  };
  timestamp: Date;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

interface HydrationEntry {
  id: string;
  amount: number; // ml
  type: 'water' | 'electrolyte' | 'juice' | 'other';
  timestamp: Date;
}

interface NutritionGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  water: number; // ml
  vitamins: {
    vitaminC: number;
    vitaminD: number;
    vitaminB12: number;
    folate: number;
    iron: number;
    calcium: number;
  };
}

export function NutritionHydrationTracker() {
  const [nutritionEntries, setNutritionEntries] = useState<NutritionEntry[]>([]);
  const [hydrationEntries, setHydrationEntries] = useState<HydrationEntry[]>([]);
  const [nutritionGoals, setNutritionGoals] = useState<NutritionGoals>({
    calories: 2500,
    protein: 120,
    carbs: 300,
    fat: 80,
    fiber: 25,
    water: 3000,
    vitamins: {
      vitaminC: 90,
      vitaminD: 20,
      vitaminB12: 2.4,
      folate: 400,
      iron: 18,
      calcium: 1000
    }
  });
  const [showAddFood, setShowAddFood] = useState(false);
  const [newFoodEntry, setNewFoodEntry] = useState({
    food: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    mealType: 'snack' as const
  });

  // Space-specific food database
  const spaceFoods = [
    { name: 'Freeze-dried Chicken', calories: 150, protein: 25, carbs: 2, fat: 3, fiber: 0 },
    { name: 'Space Bread', calories: 80, protein: 3, carbs: 15, fat: 1, fiber: 2 },
    { name: 'Dehydrated Vegetables', calories: 30, protein: 2, carbs: 6, fat: 0, fiber: 3 },
    { name: 'Space Ice Cream', calories: 200, protein: 4, carbs: 30, fat: 8, fiber: 1 },
    { name: 'Protein Bar', calories: 250, protein: 20, carbs: 20, fat: 10, fiber: 5 },
    { name: 'Electrolyte Drink', calories: 50, protein: 0, carbs: 12, fat: 0, fiber: 0 },
    { name: 'Space Coffee', calories: 5, protein: 0, carbs: 1, fat: 0, fiber: 0 },
    { name: 'Multivitamin', calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  ];

  useEffect(() => {
    loadTodayData();
  }, []);

  const loadTodayData = () => {
    // Simulate loading today's data
    const today = new Date();
    const sampleNutrition: NutritionEntry[] = [
      {
        id: '1',
        food: 'Space Bread',
        calories: 80,
        protein: 3,
        carbs: 15,
        fat: 1,
        fiber: 2,
        vitamins: { vitaminC: 0, vitaminD: 0, vitaminB12: 0, folate: 0, iron: 0, calcium: 0 },
        timestamp: new Date(today.getTime() - 4 * 60 * 60 * 1000), // 4 hours ago
        mealType: 'breakfast'
      },
      {
        id: '2',
        food: 'Freeze-dried Chicken',
        calories: 150,
        protein: 25,
        carbs: 2,
        fat: 3,
        fiber: 0,
        vitamins: { vitaminC: 0, vitaminD: 0, vitaminB12: 0, folate: 0, iron: 0, calcium: 0 },
        timestamp: new Date(today.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
        mealType: 'lunch'
      }
    ];

    const sampleHydration: HydrationEntry[] = [
      {
        id: '1',
        amount: 250,
        type: 'water',
        timestamp: new Date(today.getTime() - 3 * 60 * 60 * 1000)
      },
      {
        id: '2',
        amount: 500,
        type: 'electrolyte',
        timestamp: new Date(today.getTime() - 1 * 60 * 60 * 1000)
      }
    ];

    setNutritionEntries(sampleNutrition);
    setHydrationEntries(sampleHydration);
  };

  const addNutritionEntry = () => {
    if (!newFoodEntry.food) return;

    const entry: NutritionEntry = {
      id: Date.now().toString(),
      ...newFoodEntry,
      vitamins: { vitaminC: 0, vitaminD: 0, vitaminB12: 0, folate: 0, iron: 0, calcium: 0 },
      timestamp: new Date()
    };

    setNutritionEntries(prev => [entry, ...prev]);
    setNewFoodEntry({
      food: '',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      mealType: 'snack'
    });
    setShowAddFood(false);
  };

  const addHydrationEntry = (amount: number, type: 'water' | 'electrolyte' | 'juice' | 'other') => {
    const entry: HydrationEntry = {
      id: Date.now().toString(),
      amount,
      type,
      timestamp: new Date()
    };

    setHydrationEntries(prev => [entry, ...prev]);
  };

  const getTodayTotals = () => {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const todayNutrition = nutritionEntries.filter(entry => entry.timestamp >= startOfDay);
    const todayHydration = hydrationEntries.filter(entry => entry.timestamp >= startOfDay);

    const nutritionTotals = todayNutrition.reduce((totals, entry) => ({
      calories: totals.calories + entry.calories,
      protein: totals.protein + entry.protein,
      carbs: totals.carbs + entry.carbs,
      fat: totals.fat + entry.fat,
      fiber: totals.fiber + entry.fiber
    }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });

    const hydrationTotal = todayHydration.reduce((total, entry) => total + entry.amount, 0);

    return { nutritionTotals, hydrationTotal };
  };

  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getMealTypeColor = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return 'text-yellow-600';
      case 'lunch': return 'text-blue-600';
      case 'dinner': return 'text-purple-600';
      case 'snack': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getHydrationTypeColor = (type: string) => {
    switch (type) {
      case 'water': return 'text-blue-500';
      case 'electrolyte': return 'text-green-500';
      case 'juice': return 'text-orange-500';
      case 'other': return 'text-gray-500';
      default: return 'text-gray-500';
    }
  };

  const { nutritionTotals, hydrationTotal } = getTodayTotals();

  return (
    <div className="space-y-6">
      {/* Daily Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calories */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-orange-500" />
              Calories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {nutritionTotals.calories}/{nutritionGoals.calories}
            </div>
            <Progress value={getProgressPercentage(nutritionTotals.calories, nutritionGoals.calories)} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(getProgressPercentage(nutritionTotals.calories, nutritionGoals.calories))}% of daily goal
            </div>
          </CardContent>
        </Card>

        {/* Protein */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-red-500" />
              Protein
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {nutritionTotals.protein.toFixed(1)}/{nutritionGoals.protein}g
            </div>
            <Progress value={getProgressPercentage(nutritionTotals.protein, nutritionGoals.protein)} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(getProgressPercentage(nutritionTotals.protein, nutritionGoals.protein))}% of daily goal
            </div>
          </CardContent>
        </Card>

        {/* Hydration */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Droplets className="w-4 h-4 text-blue-500" />
              Hydration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {hydrationTotal}/{nutritionGoals.water}ml
            </div>
            <Progress value={getProgressPercentage(hydrationTotal, nutritionGoals.water)} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(getProgressPercentage(hydrationTotal, nutritionGoals.water))}% of daily goal
            </div>
          </CardContent>
        </Card>

        {/* Fiber */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Apple className="w-4 h-4 text-green-500" />
              Fiber
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {nutritionTotals.fiber.toFixed(1)}/{nutritionGoals.fiber}g
            </div>
            <Progress value={getProgressPercentage(nutritionTotals.fiber, nutritionGoals.fiber)} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(getProgressPercentage(nutritionTotals.fiber, nutritionGoals.fiber))}% of daily goal
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Hydration Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-500" />
            Quick Hydration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              variant="outline"
              onClick={() => addHydrationEntry(250, 'water')}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Droplets className="w-5 h-5 text-blue-500" />
              <span className="text-sm">250ml Water</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => addHydrationEntry(500, 'water')}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Droplets className="w-5 h-5 text-blue-500" />
              <span className="text-sm">500ml Water</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => addHydrationEntry(250, 'electrolyte')}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Zap className="w-5 h-5 text-green-500" />
              <span className="text-sm">250ml Electrolyte</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => addHydrationEntry(200, 'juice')}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Apple className="w-5 h-5 text-orange-500" />
              <span className="text-sm">200ml Juice</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Add Food Entry */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-green-500" />
            Food Intake
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddFood(!showAddFood)}
              className="ml-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Food
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {showAddFood && (
            <div className="space-y-4 mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Food Item</label>
                  <Input
                    value={newFoodEntry.food}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, food: e.target.value }))}
                    placeholder="Enter food name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Meal Type</label>
                  <select
                    value={newFoodEntry.mealType}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, mealType: e.target.value as any }))}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <label className="text-sm font-medium">Calories</label>
                  <Input
                    type="number"
                    value={newFoodEntry.calories}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, calories: Number(e.target.value) }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Protein (g)</label>
                  <Input
                    type="number"
                    value={newFoodEntry.protein}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, protein: Number(e.target.value) }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Carbs (g)</label>
                  <Input
                    type="number"
                    value={newFoodEntry.carbs}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, carbs: Number(e.target.value) }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Fat (g)</label>
                  <Input
                    type="number"
                    value={newFoodEntry.fat}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, fat: Number(e.target.value) }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Fiber (g)</label>
                  <Input
                    type="number"
                    value={newFoodEntry.fiber}
                    onChange={(e) => setNewFoodEntry(prev => ({ ...prev, fiber: Number(e.target.value) }))}
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={addNutritionEntry}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Entry
                </Button>
                <Button variant="outline" onClick={() => setShowAddFood(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Space Food Database */}
          <div className="mb-4">
            <h4 className="font-medium text-sm mb-2">Space Food Database</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {spaceFoods.map((food, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setNewFoodEntry(prev => ({
                    ...prev,
                    food: food.name,
                    calories: food.calories,
                    protein: food.protein,
                    carbs: food.carbs,
                    fat: food.fat,
                    fiber: food.fiber
                  }))}
                  className="justify-start text-left h-auto py-2"
                >
                  <div>
                    <div className="font-medium text-xs">{food.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {food.calories} cal • {food.protein}g protein
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Recent Entries */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Today's Entries</h4>
            {nutritionEntries.slice(0, 5).map((entry) => (
              <div key={entry.id} className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <Badge variant="outline" className={`text-xs ${getMealTypeColor(entry.mealType)}`}>
                  {entry.mealType}
                </Badge>
                <div className="flex-1">
                  <div className="font-medium text-sm">{entry.food}</div>
                  <div className="text-xs text-muted-foreground">
                    {entry.calories} cal • {entry.protein}g protein • {entry.carbs}g carbs
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {entry.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hydration History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-500" />
            Hydration History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {hydrationEntries.slice(0, 8).map((entry) => (
              <div key={entry.id} className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <div className={`w-3 h-3 rounded-full ${getHydrationTypeColor(entry.type)}`} />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {entry.amount}ml {entry.type}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {entry.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Space Nutrition Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            Space Nutrition Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Critical Nutrients</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Vitamin D: Essential for bone health in space</li>
                <li>• Protein: Prevents muscle atrophy</li>
                <li>• Calcium: Maintains bone density</li>
                <li>• Iron: Prevents space anemia</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Hydration Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Drink 3L+ water daily in space</li>
                <li>• Include electrolyte drinks</li>
                <li>• Monitor urine color for hydration</li>
                <li>• Space affects taste perception</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
