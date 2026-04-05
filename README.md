# Sorting Visualizer (React)

This is a **React application** built using **Vite** to visualize how sorting algorithms work step-by-step.

It is designed for:

* Learning React basics
* Understanding sorting algorithms
* Visualizing data transformations

---

# Project Structure

```
sort-visualizer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx
```

---

# 🧰 Prerequisites 

## 1. Install Node.js

Install **Node.js**

### Check installation:

```
node -v
npm -v
```

### Recommended:

* Node: 18+ or 20+
* npm: 9+

---

## 2. No other tools required

You DO NOT need:

* Webpack
* Babel setup
* Any global React install

Everything is handled by Vite.

---

# Installation Steps

---

## Step 1: Create project folder

```
mkdir sort-visualizer
cd sort-visualizer
```

---

## Step 2: Add files

Create the following files:

```
index.html
package.json
vite.config.js
src/main.jsx
src/App.jsx
```

Paste the code provided earlier.

---

## Step 3: Install dependencies

```
npm install
```

### What happens here:

* Downloads React
* Installs Vite
* Creates `node_modules/`

---

## Step 4: Run application

```
npm run dev
```

---

## Step 5: Open in browser

```
http://localhost:3000
```

---

# How to Test the Project

---

## Test Case 1: Basic Input

Input:

```
5,3,8,1
```

Expected:

* Bars appear
* Heights reflect numbers

---

## Test Case 2: Sorting

Click **Sort**

Expected:

* Bars move step-by-step
* Active bars turn **red**
* Status shows:

  * `Sorting...`
  * then `Done`

---

## Test Case 3: Speed Control

Move slider:

* Left → slower animation
* Right → faster animation

---

## Test Case 4: Edge Cases

| Input      | Expected          |
| ---------- | ----------------- |
| empty      | no crash          |
| 1 number   | no movement       |
| duplicates | handled correctly |

---

# How the Application Works (Flow)

```
User Input → Convert to Array → Generate Sorting Steps → Animate → UI Updates
```

---

# File-by-File Explanation

---

# 1. index.html (Entry Point)

### Purpose:

* Root HTML file
* Loads React app

### Key Concepts:

```
<div id="root"></div>
```

👉 React renders UI inside this

```
<script type="module" src="/src/main.jsx"></script>
```

👉 Starts application

---

# 2. package.json (Project Configuration)

### Purpose:

* Manages dependencies
* Defines scripts

### Important Sections:

#### Scripts

```
"dev": "vite"
```

Runs development server

---

#### Dependencies

```
react
react-dom
```

Used to build UI

---

#### Dev Dependencies

```
vite
```

Used for:

* Dev server
* Build tool

---

# 3. vite.config.js (Configuration)

### Purpose:

* Configure Vite server

### Minimal Setup:

```
export default {
  server: {
    port: 3000
  }
}
```

---

### Why minimal?

* No plugin needed
* Keeps project lightweight

---

# 4. src/main.jsx (Bootstrap File)

### Purpose:

* Entry point for React

### Flow:

```
Find root → Create React app → Render App component
```

---

### Key Line:

```
ReactDOM.createRoot(document.getElementById("root")).render(...)
```

👉 Connects React to HTML

---

# 5. src/App.jsx (Core Logic)

### Purpose:

* Main UI + Sorting Logic

---

## Key Concepts Used

---

### 1. State

```
const [array, setArray] = useState([]);
```

Stores numbers and controls UI

---

### 2. Input Handling

```
value.split(",").map(Number)
```

Converts:

```
"5,3,8" → [5,3,8]
```

---

### 3. Sorting Algorithm

Bubble Sort:

```
compare → swap → store steps
```

---

### 4. Animation

```
setInterval(...)
```

Runs step-by-step updates

---

### 5. Visualization

```
height = value * 5
```

👉 Converts numbers → bars

---

### 6. Active Highlight

```
activeIndex.includes(i)
```

👉 Highlights comparing bars

---

### 7. Status Updates

```
Sorting... → Done
```

---

# 🎯 Key Learning Concepts

---

## 1. React Concepts

| Concept   | Meaning      |
| --------- | ------------ |
| Component | UI block     |
| State     | Data         |
| Re-render | UI update    |
| Props     | Data passing |

---

## 2. Algorithm Visualization

```
Algorithm → Steps → Animation → UI
```

---

## 3. Data → UI Mapping

```
Number → Height → Bar
```

---

## 4. Event Handling

```
User action → Function → State update
```

---

# 🚀 Why This Project is Important

This project teaches:

* React fundamentals
* State-driven UI
* Algorithm visualization
* Real-time UI updates

---

# 🔥 Possible Enhancements

You can extend this into:

* Multiple algorithms (Quick, Merge)
* Color coding:

  * Comparing → Yellow
  * Swapping → Red
  * Sorted → Green
* Pause / Resume
* Step-by-step mode
* Backend integration

---

# 📌 Summary

* Minimal React project using Vite
* No unnecessary dependencies
* Fully visual sorting simulator
* Ideal for training and learning

---
