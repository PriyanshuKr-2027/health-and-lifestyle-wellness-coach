---
name: nutritrack-ui-skill
description: "Build and fix UI screens for the NutriTrack AI React Native app. Use this skill for ANY NutriTrack screen — onboarding, dashboard, food logging, scanning, voice, history, profile, auth, or any new screen. Trigger when the user mentions NutriTrack, asks to build or fix a screen, mentions MultiItemConfirmView, CombinedOnboardingFlow, or any component from this app. This skill enforces the correct component structure, prop interfaces, NativeWind styling, Supabase schema, animation patterns, and navigation flow — preventing Antigravity from pulling stale or wrong versions."
---

# NutriTrack AI — UI Skill

React Native + Expo + NativeWind app. Dark theme, black backgrounds, green (#22c55e) as primary accent.

**CRITICAL RULE**: Always read `references/component-registry.md` before building or modifying ANY screen. It contains the canonical prop interfaces, correct component names, and known broken patterns to avoid.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React Native + Expo SDK 51+ |
| Styling | NativeWind v4 (Tailwind classes on RN components) |
| Animations | `react-native-reanimated` v3 — `Animated.View` with `entering`/`exiting` |
| Navigation | Expo Router (file-based) OR state-driven modal stack in App.tsx |
| Auth / DB | Supabase (`lib/supabase.ts`) with `useSession()` hook |
| Icons | `@expo/vector-icons` — always use `Feather` |
| Safe area | `react-native-safe-area-context` — always use `useSafeAreaInsets()` |
| Slider | `@react-native-community/slider` |
| Images | `./ImageWithFallback` component (never use raw `<Image>`) |

---

## Design System

**Colors (always use these exact Tailwind classes):**
- Background: `bg-black`
- Surface: `bg-zinc-900`, `bg-zinc-950`
- Border: `border-zinc-800`
- Text primary: `text-white`
- Text secondary: `text-zinc-400`
- Text muted: `text-zinc-500`, `text-zinc-600`
- Accent green: `bg-green-500`, `text-green-500`, `border-green-500`
- Accent subtle: `bg-green-500/10`, `border-green-500/30`
- Destructive: `text-red-400`, `bg-red-500/10`
- Warning: `text-amber-400`, `bg-amber-500/10`

**Typography:**
- Headings: `text-3xl font-bold text-white`
- Subheadings: `text-xl font-bold text-white`
- Body: `text-base text-zinc-300`
- Label: `text-sm text-zinc-400`
- Caption: `text-xs text-zinc-500`

**Spacing & Shape:**
- Card radius: `rounded-2xl` or `rounded-3xl`
- Input radius: `rounded-xl`
- Button radius: `rounded-xl` (standard), `rounded-full` (pill/FAB)
- Standard padding: `px-6 py-4`
- Gap between items: `flex-col gap-3` or `flex-col gap-6`

**Input fields (standard pattern):**
```tsx
<TextInput
  value={value}
  onChangeText={setValue}
  placeholder="..."
  placeholderTextColor="#52525b"
  className="w-full bg-zinc-900 text-white px-5 py-4 rounded-xl border border-zinc-800"
/>
```

**Primary button (standard pattern):**
```tsx
<Pressable
  onPress={onPress}
  disabled={!canProceed}
  style={({ pressed }) => [{ opacity: !canProceed ? 0.4 : pressed ? 0.8 : 1 }]}
  className="w-full bg-green-500 py-4 rounded-xl items-center"
>
  <Text className="text-black font-bold text-lg">Continue</Text>
</Pressable>
```

**Secondary button:**
```tsx
<Pressable
  onPress={onPress}
  style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
  className="w-full py-4 bg-transparent border border-zinc-800 rounded-2xl items-center"
>
  <Text className="text-zinc-400 font-medium text-base">Cancel</Text>
</Pressable>
```

---

## Animation Patterns

**ALWAYS use `react-native-reanimated` — never Framer Motion (web only).**

### Screen transition (slide in/out):
```tsx
import Animated, {
  SlideInRight, SlideOutLeft,
  SlideInLeft, SlideOutRight,
  FadeIn, FadeOut, ZoomIn, Layout
} from "react-native-reanimated";

// Forward navigation
<Animated.View
  key="screenName"
  entering={SlideInRight.duration(300).springify()}
  exiting={SlideOutLeft.duration(300)}
  className="absolute inset-0"
>
```

### Directional navigation (back vs forward):
```tsx
const [goingBack, setGoingBack] = useState(false);
const enteringAnim = goingBack
  ? SlideInLeft.duration(300).springify()
  : SlideInRight.duration(300).springify();
const exitingAnim = goingBack
  ? SlideOutRight.duration(300)
  : SlideOutLeft.duration(300);
```

### Modal/sheet slide up:
```tsx
entering={SlideInDown.springify().damping(20)}
exiting={SlideOutDown.duration(250)}
```

### Fade + zoom for confirmations:
```tsx
entering={ZoomIn.duration(300)}
// or
entering={FadeIn.duration(300)}
exiting={FadeOut.duration(300)}
```

### Animated list items (reorder):
```tsx
<Animated.View layout={Layout.springify()}>
```

---

## Screen Architecture

### App flow (state-driven in App.tsx):
```
LandingScreen
  → Auth (LoginView / SignUpView / ForgotPasswordView)
    → CombinedOnboardingFlow (new users)
      → Main App (tabs)
        ├── DashboardView (home tab)
        ├── HistoryView (history tab)
        ├── TrendsView (trends tab)
        └── ProfileView (profile tab)

Modal overlays (fixed inset-0, z-index layered):
  CameraView (z-100) → ScanningView (z-110) → MultiItemConfirmView (z-180)
  ScanLabelView (z-170) → LabelResultView (z-200)
  VoiceRecordView (z-190)
  SearchFoodView (z-150) → CreateCustomFoodView (z-160)
  EditEntryView (z-120) → AddIngredientView (z-130)
  FinalResultsView (z-140)
  DayDetailView (z-190) → MealDetailView (z-200)
```

### Bottom navigation tabs:
`home` | `history` | `trends` | `profile`

---

## Supabase Schema (canonical table names)

```typescript
// Tables
profiles          // user profile + nutrition goals
meal_logs         // individual food log entries
custom_foods      // user-created foods
ifct_foods        // Indian Food Composition Table (read-only)
ai_generated_foods // Groq-generated nutrition data
api_daily_usage   // round-robin API call tracking

// Key types from lib/nutritionCalc.ts
type Gender        = "male" | "female" | "other"
type ActivityLevel = "sedentary" | "light" | "moderate" | "active"
type Goal          = "lose" | "maintain" | "gain"

// profiles table columns
calorie_goal, protein_goal_g, carbs_goal_g, fat_goal_g
weight_kg, height_cm, age, gender, activity_level
goal, target_weight_kg, goal_weeks, bmr, tdee
```

**Always import supabase from `../lib/supabase` and use `useSession()` for auth.**

---

## Canonical Component Interfaces

Read `references/component-registry.md` for full prop types. Quick reference:

### CombinedOnboardingFlow (THE correct onboarding — 4 steps)
```tsx
// Steps: profile → goal → calculation → planReveal
interface CombinedOnboardingFlowProps {
  onComplete: (plan: NutritionPlan, rawStats: OnboardingRawStats) => void;
}
// Export: export function CombinedOnboardingFlow(...)
// File: components/CombinedOnboardingFlow.tsx
// DO NOT use OnboardingFlow or QuickOnboardingFlow — these are old/deprecated
```

### MultiItemConfirmView (canonical — has cacheMatch support)
```tsx
interface MultiItemConfirmViewProps {
  onBack: () => void;
  onConfirm: (items: FoodItem[]) => void | Promise<void>;
  initialItems: FoodItem[];
  capturedImage?: string;
  onAddItem?: () => void;
  cacheMatch?: CachedMealPattern | null;  // ← REQUIRED prop, often forgotten
}
// FoodItem imported from: ../lib/nutritionLookup
// CachedMealPattern imported from: ../lib/mealCache
```

### FoodItem type (from lib/nutritionLookup.ts)
```tsx
interface FoodItem {
  id: string;
  name: string;
  image?: string;
  quantity: number;
  calories: number;
  caloriesPerUnit: number;
  unit: string;
}
```

### ImageWithFallback (always use instead of Image)
```tsx
import { ImageWithFallback } from "./ImageWithFallback";
<ImageWithFallback source={uri} className="w-16 h-16 rounded-xl" />
```

---

## Groq Integration Pattern

```typescript
// Round-robin across 4 API keys (from lib/foodDetect.ts pattern)
const GROQ_KEYS = [
  process.env.EXPO_PUBLIC_GROQ_KEY_1!,
  process.env.EXPO_PUBLIC_GROQ_KEY_2!,
  process.env.EXPO_PUBLIC_GROQ_KEY_3!,
  process.env.EXPO_PUBLIC_GROQ_KEY_4!,
];
let groqKeyIndex = 0;
const getGroqKey = () => GROQ_KEYS[groqKeyIndex++ % GROQ_KEYS.length];

// Model: llama-3.3-70b-versatile (text), whisper-large-v3 (STT)
// Always track usage in api_daily_usage table
```

---

## Known Broken Patterns (NEVER do these)

1. **Never import from `OnboardingFlow` or `QuickOnboardingFlow`** — both deprecated. Use `CombinedOnboardingFlow` only.
2. **Never use `figma:asset/...` imports** — these are Figma-export artifacts. Use real image URIs or `ImageWithFallback`.
3. **Never use Framer Motion** (`motion/react`) — web only. Use `react-native-reanimated`.
4. **Never use `<Image>` directly** — always use `ImageWithFallback`.
5. **Never omit `cacheMatch` prop** on `MultiItemConfirmView` — pass `null` if unused.
6. **Never hardcode mock data in production components** — mock data belongs in `App.tsx` only.
7. **Never use `useState` with boolean flags for screen visibility** in individual components — that's App.tsx's job.
8. **Never forget `useSafeAreaInsets()`** on screens with fixed top/bottom bars.
9. **Never use `gap-x` Tailwind utilities alone** — use `flex-col gap-x` or `flex-row gap-x` explicitly.
10. **Never use `AnimatePresence` from framer-motion** — use `Animated.View` with `entering`/`exiting` from reanimated.

---

## Screen-Specific Notes

### DashboardView
- Props: `onOpenCam`, `onOpenSearch`, `onOpenScanLabel`, `onOpenDayDetail`, `onOpenVoice`
- Shows: daily calorie ring (CircularProgress), macro bars, meal list with MealItem components
- FAB triggers camera flow

### SearchFoodView
- Props: `onBack`, `onSelect: (foods: FoodItem[]) => void`, `onCustomFood`
- Multi-select supported — `onSelect` receives array
- Searches: ifct_foods → ai_generated_foods → Groq fallback

### VoiceRecordView
- Props: `onClose`, `onComplete: (transcript: string) => void`
- Uses `lib/voiceRecorder.ts` + Groq Whisper
- Shows animated waveform during recording

### ScanningView
- Props: `onClose`, `onComplete`, `onTimeout`
- `onTimeout` fires after 10s if detection fails → fallback to manual search

### CameraView
- Props: `onClose`, `onCapture: () => void`
- Uses Expo Camera

---

## File Structure Reference

```
app/                          # Expo Router pages (if used)
components/
  CombinedOnboardingFlow.tsx  # ← THE onboarding (4 steps)
  MultiItemConfirmView.tsx    # ← has cacheMatch prop
  DashboardView.tsx
  BottomNav.tsx
  ImageWithFallback.tsx       # ← always use for images
  SkeletonLoaders.tsx
  ErrorModal.tsx
  ErrorToast.tsx
  StreakScreen.tsx
  CircularProgress.tsx
  MealItem.tsx
  [auth/]
    LoginView.tsx
    SignUpView.tsx
    ForgotPasswordView.tsx
  [food-log/]
    EditEntryView.tsx
    AddIngredientView.tsx
    FinalResultsView.tsx
    SearchFoodView.tsx
    CreateCustomFoodView.tsx
  [scanning/]
    CameraView.tsx
    ScanningView.tsx
    ScanLabelView.tsx
    LabelResultView.tsx
  [history/]
    HistoryView.tsx
    MealDetailView.tsx
    DayDetailView.tsx
  VoiceRecordView.tsx
  TrendsView.tsx
  ProfileView.tsx
lib/
  supabase.ts         # client + useSession()
  database.types.ts   # all Supabase table types
  nutritionCalc.ts    # NutritionPlan, calculatePlan()
  nutritionLookup.ts  # FoodItem, DetectedFoodItem, INDIAN_PORTION_DEFAULTS
  mealCache.ts        # CachedMealPattern
  foodDetect.ts       # Groq vision detection
  voiceRecorder.ts    # Groq Whisper recording
  ocrParser.ts        # label OCR
  barcodeScanner.ts   # barcode lookup
  nutritionCalc.ts    # BMR/TDEE/macro calculations
  useNetInfo.ts       # offline detection
```
