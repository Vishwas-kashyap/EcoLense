# 🌱 EcoLens - Personal Pollution Exposure Tracker

> Track the pollution you actually breathe, not just the air around you.

## 🎯 Project Overview

EcoLens transforms how people understand air pollution by calculating **personal exposure** instead of just displaying area-wide AQI. This makes pollution visible at an individual level, enabling better health decisions and sustainable behavior.

### Key Features
- 📍 **Location-based tracking** with predefined AQI values
- ⏱️ **Time-weighted exposure calculation** (AQI × Time)
- 📊 **Visual dashboards** with charts and insights
- 🎨 **Color-coded risk levels** (Low/Moderate/High)
- 💡 **Personalized recommendations** for reducing exposure

---

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Extract the project ZIP**

2. **Navigate to project directory**
   ```bash
   cd ecolens
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

---

## 📋 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

---

## 📊 How It Works

### Exposure Calculation
```typescript
Exposure Score = AQI × Time (hours)
```

### Categorization
- **Low**: 0 - 500
- **Moderate**: 501 - 1,500
- **High**: 1,501+

---

## 🏆 Built For

**CodeWarz Hackathon '26**  
Theme: Technology for a Sustainable Future

---

## 👤 Author

**Vishwas**
