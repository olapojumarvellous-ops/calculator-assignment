# Mobile Scientific Calculator

A cross-platform mobile Scientific Calculator built using **React Native (Expo)** and **TypeScript** for the SEN 104 & SEN 214 university assignment. 

This application operates as a single-screen utility utilizing a pure TypeScript-based mathematical parser (based on the Shunting-Yard algorithm) and complies strictly with the randomized design selection requirements.

---

## 🎨 Design Selection Specification

This project implements a randomly selected visual theme according to the **Design Randomization Rules** defined in the assignment PRD. The active configuration is as follows:

| Design Category | Selected Option | Specification Detail / Values |
| :--- | :--- | :--- |
| **Color Scheme** | `Volcanic Black` (Index 3) | Background: `#110F0F`<br>Surface/Keys: `#251E1E`<br>Text: `#E8D5D5`<br>Subtle Border: `#3A2E2E` |
| **Key Shape** | `Rounded Squares` (Index 1) | `borderRadius: 14`<br>Gaps: `4px`<br>Subtle shadow offsets for keys |
| **Typography** | `Fira Code` (Index 5) | Package: `@expo-google-fonts/fira-code`<br>Font: `FiraCode_400Regular` |
| **Accent Color** | `Violet` (Index 4) | `#7C4DFF` (pressed state: `#9D73FF`) |
| **Display Style** | `Full-Width Flush` (Index 2)| Edge-to-edge display layout separated from keypad by a thin `1px` divider line |

---

## 🧠 Custom Mathematics Engine

The application employs a custom-written mathematical parser in [mathEngine.ts](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/mathEngine.ts) with **zero external math library dependencies**. It uses only standard JavaScript `Math` built-ins.

### Compilation & Evaluation Pipeline
1. **Tokenizer:** Splits input string into digits, decimal numbers, constants ($\pi$, $e$), operators, bracket structures, and mathematical functions.
   - *Unary Minus Support:* Safely distinguishes between binary subtraction (e.g. `5 - 3`) and unary negation (e.g. `-5` or `sin(-45)`), preprocessing negative tokens as unique `u-` symbols.
2. **Implicit Multiplication Injection:** Detects math notation shortcuts and inserts explicit multiplication operator (`*`). E.g. `2π` $\rightarrow$ `2 * π`, `2(3)` $\rightarrow$ `2 * (3)`, and `(2)(3)` $\rightarrow$ `(2) * (3)`.
3. **Shunting-Yard Parser:** Converts infix tokens into Reverse Polish Notation (RPN) according to operator precedence and associativity. The power operator (`^`) is correctly treated as right-associative.
4. **RPN Evaluator:** Evaluates the RPN stack using a stack machine representation.
5. **Float Noise Correction:** Cleans float arithmetic (e.g. `0.1 + 0.2`) by rounding final calculations to 10 significant figures.

### Supported Operations
- **Basic:** Addition (`+`), Subtraction (`-`), Multiplication (`*`), Division (`/`), Brackets (`(`, `)`), Factorial (`!`), Square (`²`), Power (`^`).
- **Trig (in Degrees):** `sin`, `cos`, `tan`, `asin` ($\sin^{-1}$), `acos` ($\cos^{-1}$), `atan` ($\tan^{-1}$).
- **Hyperbolic Trig:** `sinh`, `cosh`, `tanh`.
- **Logarithms & Powers:** `sqrt` ($\sqrt{}$), Natural Log (`ln`), Common Log (`log`).
- **Constants:** $\pi$ (`π`), $e$.
- **Combinatorics (via Modal):** Permutations (`nPr`), Combinations (`nCr`).
- **Statistics (via Modal):** Population Mean, Variance ($\sigma^2$), and Standard Deviation ($\sigma$).

---

## 📁 Project Structure

Following the PRD specification, the code is structured as follows:

```
calculator-app/
├── App.tsx                     # Main entrypoint, state management, and font loaders
├── app.json                    # Expo project configuration
├── eas.json                    # EAS build profile configurations
├── package.json                # Project dependencies and script scripts
├── tsconfig.json               # TypeScript rules
└── src/
    ├── mathEngine.ts           # Math compilation & evaluation logic
    ├── theme.ts                # App styles (Colors, Typography, Key shape definitions)
    ├── keyLayouts.ts           # Layout configurations for Basic & Scientific grids
    └── components/
        ├── CalcButton.tsx      # Reusable button with scale & opacity feedback
        ├── Display.tsx         # Full-Width Flush screen rendering inputs & results
        ├── InputModal.tsx      # Modal prompting for nPr, nCr, and STAT inputs
        └── ScientificModal.tsx # Slide-up panel exposing scientific functions
```

### Component Details
*   **[App.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/App.tsx):** Coordinates overall calculator state (current expression, live preview, final evaluated results), handles keypress routing, and manages the visibility of modals.
*   **[Display.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/components/Display.tsx):** Implements the *Full-Width Flush* style. It features two scrollable lines (one for expression scrolling, one for result scrolling). Displays a live muted evaluation preview as the user types.
*   **[CalcButton.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/components/CalcButton.tsx):** Represents a physical key. Integrates visual pressed state changes using scale shrinks (`0.95`) and opacity adjustments.
*   **[Keypad.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/components/Keypad.tsx):** Displays basic arithmetic inputs and contains a segmented picker to view scientific options.
*   **[ScientificModal.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/components/ScientificModal.tsx):** A slide-up bottom modal containing layout buttons for secondary mathematical functions.
*   **[InputModal.tsx](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/src/components/InputModal.tsx):** Handles parameters for permutations/combinations or statistical lists. Users can input values and easily insert final results (like mean, variance, or standard deviation) directly into their current formula.

---

## 🚀 Execution & Build Guide

### Prerequisites
Ensure you have Node.js and NPM installed. Install dependencies inside the `calculator-app` folder:

```bash
# Navigate to app directory
cd calculator-app

# Install dependencies (expo, react-native, typescript, and fira-code font)
npm install
```

### Run Locally on Expo Go
To run the server and test on iOS/Android simulators or physical devices using the Expo Go app:

```bash
# Start expo dev client
npx expo start
```
*Press `a` for Android Emulator, `i` for iOS Simulator, or scan the QR code using your phone's camera / Expo Go app.*

### Build Android APK (Release)
To create an installable Android `.apk` package using EAS Build:

1. **Verify EAS CLI Installation:**
   ```bash
   npm install -g eas-cli
   ```
2. **Log into Expo Account:**
   ```bash
   eas login
   ```
3. **Execute Build Command:**
   ```bash
   npx eas build -p android --profile preview
   ```

The preview profile configured in [eas.json](file:///c:/Users/HP/Documents/calculator-assignment/calculator-app/eas.json) compiles directly to an `.apk` file instead of an `.aab` package, allowing you to install the app on Android devices directly for testing.

## 📦 Download

- [Android APK](https://github.com/olapojumarvellous-ops/calculator-assignment/releases/download/v1.0.0/application-479a2245-bac4-4835-91eb-37d8bbeb57b4.1.apk)  
- [ios simulation file](https://github.com/olapojumarvellous-ops/calculator-assignment/releases/download/v1.0.0/application-ba796233-481a-4646-b0b1-a5d89b6b4bfc.tar.gz)
