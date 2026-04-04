# 🌱 EcoLens - Setup Instructions

## 📋 What You Need
- **Node.js** installed (download from https://nodejs.org/)

## 🚀 Super Easy Setup (3 Steps)

### Step 1: Extract This Folder
Right-click `ecolens-project.zip` → Extract All

### Step 2: Run Setup
Double-click on `SETUP.bat`

That's it! The script will:
- ✅ Install all dependencies
- ✅ Start the development server
- ✅ Open at http://localhost:5173

---

## 🛑 If SETUP.bat Doesn't Work

Open PowerShell or Command Prompt in this folder and run:

```
npm install
npm run dev
```

---

## 📂 What's Inside

```
ecolens/
├── src/
│   ├── types/          ✅ All TypeScript types ready
│   ├── config/         ✅ Settings & data configured
│   ├── lib/            ✅ Utilities ready
│   ├── components/     ⏳ TO BE BUILT (ask Claude)
│   ├── pages/          ⏳ TO BE BUILT (ask Claude)
│   └── services/       ⏳ TO BE BUILT (ask Claude)
└── SETUP.bat           👈 Double-click this!
```

---

## ❓ Troubleshooting

**"Node.js is not installed"**
→ Download and install from https://nodejs.org/

**"Port 5173 already in use"**
→ Close other apps or change port in `vite.config.ts`

**"npm command not found"**
→ Restart your computer after installing Node.js

---

## 🎯 Next Steps

Ask Claude:
1. "Build the Dashboard page"
2. "Create all UI components"
3. "Generate mock data"
4. "Build the landing page"

---

**Made with ❤️ for CodeWarz Hackathon '26**
