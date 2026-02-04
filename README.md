# Nexus Sales Dashboard

A premium, dark-themed sales dashboard built with Node.js and Express, packaged as a single executable.

## 🚀 Quick Start

### Running the Application

**Option 1: Run the Executable (No Node.js required)**
```bash
.\dist\simple-nodejs-project.exe
```

**Option 2: Run from Source (Requires Node.js)**
```bash
npm install
npm start
```

Then open your browser to: **http://localhost:3000**

## 📦 Building the Executable

To rebuild the single executable binary:

```bash
npm run release
```

This will create `dist/simple-nodejs-project.exe` (~38 MB)

## ✨ Features

- **Real-time Metrics Dashboard**
  - Total Revenue tracking
  - Order statistics
  - Visitor analytics
  
- **Interactive Charts**
  - Revenue growth visualization using Chart.js
  - Monthly sales trends
  
- **Premium Design**
  - Dark mode with glassmorphism effects
  - Modern typography (Outfit font)
  - Responsive layout
  - Smooth animations and hover effects

## 🛠️ Tech Stack

- **Backend**: Express.js
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Charts**: Chart.js
- **Packaging**: pkg (for single executable)

## 📁 Project Structure

```
Bundle code/
├── dist/
│   └── simple-nodejs-project.exe    # Single executable binary
├── public/
│   ├── index.html                   # Dashboard UI
│   ├── style.css                    # Premium styling
│   └── app.js                       # Chart rendering & API calls
├── index.js                         # Express server
├── package.json                     # Dependencies & scripts
└── README.md                        # This file
```

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm run release` - Build single executable
- `npm run package` - Package only (after build)

### API Endpoints

- `GET /` - Dashboard UI
- `GET /api/stats` - JSON data for dashboard metrics

## 📝 Notes

- The executable bundles all assets (HTML, CSS, JS) internally
- No external dependencies needed to run the `.exe`
- Port 3000 is used by default (configurable via PORT env variable)

## 🎨 Customization

To modify the dashboard:

1. Edit files in `public/` folder
2. Update API data in `index.js` (line 14-28)
3. Rebuild with `npm run release`

---

**Built with ❤️ using Node.js and Express**
