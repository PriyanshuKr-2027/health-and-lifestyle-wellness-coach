# NutriTrack Component Registry

Full canonical prop interfaces for every component. Always reference this before generating or modifying any screen.

---

## CombinedOnboardingFlow ✅ (CANONICAL — use this, not OnboardingFlow or QuickOnboardingFlow)

```tsx
// components/CombinedOnboardingFlow.tsx
import { NutritionPlan } from "../lib/nutritionCalc";

export interface OnboardingRawStats {
  name:           string;
  weight_kg:      number;
  height_cm:      number;
  age:            number;
  gender:         Gender;
  activity_level: ActivityLevel;
}

interface CombinedOnboardingFlowProps {
  onComplete: (plan: NutritionPlan, rawStats: OnboardingRawStats) => void;
}

// 4 internal steps: "profile" | "goal" | "calculation" | "planReveal"
// Step dots: 2 dots (profile = 1 filled, goal = 2 filled)
// Slide direction: tracks goingBack boolean for correct animation direction
```

---

## MultiItemConfirmView ✅ (CANONICAL)

```tsx
// components/MultiItemConfirmView.tsx
import type { FoodItem } from "../lib/nutritionLookup";
import type { CachedMealPattern } from "../lib/mealCache";

interface MultiItemConfirmViewProps {
  onBack: () => void;
  onConfirm: (items: FoodItem[]) => void | Promise<void>;
  initialItems: FoodItem[];
  capturedImage?: string;
  onAddItem?: () => void;
  cacheMatch?: CachedMealPattern | null; // ALWAYS pass, even if null
}

// FoodItem shape:
interface FoodItem {
  id: string;
  name: string;
  image?: string;
  quantity: number;
  calories: number;
  caloriesPerUnit: number;
  unit: string;
}

// cacheMatch triggers a "usual meal?" prompt UI before showing items
// If cacheMatch is provided and user accepts → use cacheMatch.items
// If declined → show initialItems
```

---

## DashboardView

```tsx
interface DashboardViewProps {
  onOpenCam: () => void;
  onOpenSearch: () => void;
  onOpenScanLabel: () => void;
  onOpenDayDetail: () => void;
  onOpenVoice: () => void;
}
```

---

## SearchFoodView

```tsx
interface SearchFoodViewProps {
  onBack: () => void;
  onSelect: (foods: FoodItem[]) => void;  // array, multi-select supported
  onCustomFood: () => void;
}
```

---

## EditEntryView

```tsx
export type PortionType = "quantity" | "size";

export interface Ingredient {
  id: string;
  name: string;
  detail: string;
  amount: string;
  icon?: React.ReactNode;
}

export interface FoodItemData {
  name: string;
  image: string;
  type: PortionType;
  mealType: string;
  timestamp: string;
  unit: string;
  defaultQuantity: number;
  ingredients: Ingredient[];
  sizes?: string[];
}

interface EditEntryViewProps {
  onBack: () => void;
  onConfirm: () => void;
  onAddIngredient: () => void;
  initialData?: FoodItemData;
  addedIngredients: Ingredient[];
}
```

---

## CameraView

```tsx
interface CameraViewProps {
  onClose: () => void;
  onCapture: () => void;
}
```

---

## ScanningView

```tsx
interface ScanningViewProps {
  onClose: () => void;
  onComplete: () => void;
  onTimeout: () => void;  // fires after ~10s if no detection
}
```

---

## ScanLabelView

```tsx
interface ScanLabelViewProps {
  onClose: () => void;
  onCapture: () => void;
  onGallery: () => void;
}
```

---

## LabelResultView

```tsx
export interface LabelData {
  servingSize: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  sodium: string;
  sugar: string;
}

interface LabelResultViewProps {
  initialData: LabelData;
  capturedImage: string;
  onBack: () => void;
  onConfirm: (data: LabelData, servings: number) => void;
}
```

---

## FinalResultsView

```tsx
interface FinalResultsViewProps {
  onBack: () => void;
  onDone: () => void;
}
```

---

## AddIngredientView

```tsx
interface AddIngredientViewProps {
  onBack: () => void;
  onAdd: (ingredient: { name: string; detail: string; amount: string }) => void;
}
```

---

## VoiceRecordView

```tsx
interface VoiceRecordViewProps {
  onClose: () => void;
  onComplete: (transcript: string) => void;
}
// Uses lib/voiceRecorder.ts for recording
// Sends to Groq Whisper for transcription
// Shows animated waveform (react-native-reanimated)
```

---

## HistoryView

```tsx
export interface HistoryItem {
  id: string;
  name: string;
  image: string;
  calories: number;
  mealType: string;
  time: string;
}

interface HistoryViewProps {
  onBack: () => void;
  onLogMeal: () => void;
  onSelectMeal: (item: HistoryItem, dateContext: string) => void;
}
```

---

## MealDetailView

```tsx
export interface MealDetailData {
  id: string;
  name: string;
  image: string;
  calories: number;
  mealType: string;
  timestamp: string;
  macros: {
    protein: { value: number; max: number; color: string };
    carbs:   { value: number; max: number; color: string };
    fat:     { value: number; max: number; color: string };
  };
  ingredients: { name: string; amount: string }[];
}

interface MealDetailViewProps {
  data: MealDetailData;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
```

---

## DayDetailView

```tsx
interface DayDetailViewProps {
  onBack: () => void;
  onMealTypeSelect: (type: string) => void;
}
```

---

## LoginView

```tsx
interface LoginViewProps {
  onLogin: () => void;
  onSignUp: () => void;
  onForgotPassword: () => void;
  onGoogleSignIn: () => void;
}
```

---

## SignUpView

```tsx
interface SignUpViewProps {
  onSignUp: () => void;
  onLogin: () => void;
  onGoogleSignIn: () => void;
  onBack: () => void;
}
```

---

## ForgotPasswordView

```tsx
interface ForgotPasswordViewProps {
  onBack: () => void;
  onSubmit: () => void;
}
```

---

## ProfileView

```tsx
interface ProfileViewProps {
  onLogout: () => void;
}
```

---

## BottomNav

```tsx
interface BottomNavProps {
  activeTab: string;  // "home" | "history" | "trends" | "profile"
  setActiveTab: (tab: string) => void;
}
```

---

## CircularProgress

```tsx
interface CircularProgressProps {
  current: number;
  goal: number;
  size?: number;
  strokeWidth?: number;
  color?: string;  // default: "#22c55e"
}
```

---

## ErrorModal

```tsx
interface ErrorModalProps {
  visible: boolean;
  title: string;
  message: string;
  onDismiss: () => void;
}
```

---

## ErrorToast

```tsx
interface ErrorToastProps {
  visible: boolean;
  message: string;
  onHide: () => void;
}
```

---

## SkeletonLoaders

```tsx
// Named exports — use as needed:
export function MealItemSkeleton() {}
export function DashboardSkeleton() {}
export function SearchResultSkeleton() {}
```

---

## StreakScreen

```tsx
interface StreakScreenProps {
  streak: number;
  onContinue: () => void;
}
```

---

## NutritionPlan (from lib/nutritionCalc.ts)

```tsx
export interface NutritionPlan {
  goalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  bmr: number;
  tdee: number;
  dailyDelta: number;
  goal: Goal;
  targetWeight?: number;
  estimatedWeeks: number;
  weeklyWeightChange: number;
  warningCapped?: boolean;
  warningExtendedTimeline?: boolean;
  warningAggressiveGain?: boolean;
}
```

---

## DetectedFoodItem (from lib/nutritionLookup.ts)

```tsx
export interface DetectedFoodItem {
  name: string;
  portion: string;
  calories_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
  fiber_per_100g?: number;
  source: 'ifct' | 'usda' | 'ai_generated' | 'openfoodfacts';
  confidence: number;
}
```
