# 🐍 Snake Game - Frontend

A modern, playable Snake game built with React.js featuring audio feedback, leaderboard, and mobile controls!

**Live Demo:** `https://your-app.vercel.app` (after deployment)

**Backend Repository:** [Link to your backend]

## 📖 Documentation

- 🚀 **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- 📦 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment guide
- 🔧 **[ENV_SETUP.md](./ENV_SETUP.md)** - Environment variables setup
- ✅ **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Deployment checklist

## ✨ Features

### Core Requirements ✅
- **Playable Snake Mechanics**
  - Snake moves automatically in a grid
  - Arrow keys or WASD controls
  - Snake grows after eating food
  - Collision detection (wall or self = Game Over)

- **Game UI**
  - Visual grid with smooth animations
  - Current score and high score display
  - Game Over message
  - Start/Pause/Reset buttons

- **Audio Feedback**
  - Food eat sound (Web Audio API)
  - Game over sound
  - Background music loop (optional)
  - Sound toggle button
  - No autoplay before user interaction

- **Persistence**
  - High score saved in localStorage
  - Leaderboard with backend API

### Bonus Features 🎁
- ✅ Prevents 180° instant reversal
- ✅ Mobile touch controls (D-pad buttons)
- ✅ Backend leaderboard API with Express.js
- ✅ Background music loop with pause functionality
- ✅ Sound on/off toggle

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend API running (see backend repository)

### Local Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**

Create a `.env.local` file:
```env
REACT_APP_API_URL=http://localhost:5000
```

Or use your deployed backend URL:
```env
REACT_APP_API_URL=https://your-backend.vercel.app
```

3. **Start the development server:**
```bash
npm start
```

The game will open at `http://localhost:3000`

### Deploy to Vercel

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed deployment instructions.

**Quick deploy:**
```bash
npm install -g vercel
vercel login
vercel --prod
```

Don't forget to set the `REACT_APP_API_URL` environment variable!

## 🎮 How to Play

### Controls
- **Arrow Keys** or **WASD**: Move the snake
- **Space**: Pause/Resume game
- **Sound Button**: Toggle audio on/off
- **New Game Button**: Restart the game

### Mobile Controls
- Use the on-screen D-pad buttons to control the snake

### Game Rules
1. The snake moves continuously in the current direction
2. Eat the red food to grow and increase your score (+10 points)
3. Avoid hitting the walls or yourself
4. Try to beat your high score!

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/
│   │   ├── Snake.js         # Main game component
│   │   └── Snake.css        # Game styles
│   ├── utils/
│   │   └── audioManager.js  # Web Audio API manager
│   ├── App.js               # Root component
│   ├── App.css              # App styles
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── .env.example             # Example environment variables
├── .env.local               # Local environment variables
├── vercel.json              # Vercel configuration
├── package.json             # Dependencies
├── README.md                # This file
└── DEPLOYMENT.md            # Deployment guide
```

## 🎵 Audio System

The game uses the Web Audio API to generate sounds dynamically:
- **Food Sound**: High-pitched sine wave (800Hz)
- **Game Over Sound**: Descending sawtooth wave (400Hz → 100Hz)
- **Background Music**: Subtle sine wave loop (220Hz)

Audio is only initialized after the first user interaction to comply with browser autoplay policies.

## 🏆 Leaderboard

The game includes a persistent leaderboard system:
- Submit your name and score after each game
- View top 10 players
- Backed by Express.js backend API
- Real-time score updates

### Backend Integration

The frontend connects to the backend API using the `REACT_APP_API_URL` environment variable:

```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

**API Endpoints Used:**
- `GET ${API_URL}/api/leaderboard` - Fetch top 10 scores
- `POST ${API_URL}/api/leaderboard` - Submit new score

## 🎨 Customization

### Change Game Speed
Edit `GAME_SPEED` in `src/components/Snake.js`:
```javascript
const GAME_SPEED = 150; // milliseconds (lower = faster)
```

### Change Grid Size
Edit `GRID_SIZE` in `src/components/Snake.js`:
```javascript
const GRID_SIZE = 20; // 20x20 grid
```

### Change Colors
Modify the CSS classes in `src/components/Snake.css`:
- `.cell.snake` - Snake body color
- `.cell.food` - Food color
- Background gradients

## 🛠️ Tech Stack

- **Framework**: React.js 18
- **Build Tool**: Create React App
- **Audio**: Web Audio API
- **Styling**: CSS3 (gradients, animations, flexbox, grid)
- **State Management**: React Hooks (useState, useEffect, useRef, useCallback)
- **Storage**: localStorage (high scores) + Backend API (leaderboard)
- **Deployment**: Vercel

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚙️ Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `REACT_APP_API_URL` | No | `http://localhost:5000` | Backend API URL |

**Example `.env.local`:**
```env
REACT_APP_API_URL=http://localhost:5000
```

**Example `.env.production`:**
```env
REACT_APP_API_URL=https://your-backend.vercel.app
```

## 🧪 Testing

```bash
# Run tests
npm test

# Build for production
npm run build

# Serve production build locally
npx serve -s build
```

## 🐛 Troubleshooting

### Audio not working?
- Click "Start Game" first (user interaction required)
- Check if sound toggle is enabled (🔊 button)
- Try different browser
- Check browser console for errors

### Leaderboard not working?
- Verify `REACT_APP_API_URL` is set correctly
- Check backend is running and accessible
- Open browser DevTools → Network tab
- Look for CORS errors
- Test backend health: `curl ${API_URL}/api/health`

### CORS errors?
- Backend must allow your frontend origin
- Update backend CORS configuration
- Include frontend domain in allowed origins

### Build fails?
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear React cache: `rm -rf node_modules/.cache`
- Check for ESLint errors

## 📦 Build & Deployment

### Local Production Build

```bash
# Create production build
npm run build

# Test production build
npx serve -s build
```

The `build` folder will contain optimized production files.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

### Deploy to Other Platforms

**Netlify:**
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

**GitHub Pages:**
1. Add `"homepage": "https://yourusername.github.io/repo-name"` to package.json
2. Run `npm run build`
3. Deploy `build` folder

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📝 License

MIT License - Free for personal and educational use.

## 🔗 Related

- **Backend Repository**: [Snake Game Backend](../server)
- **Live Demo**: Coming soon!

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Create React App](https://create-react-app.dev/)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Vercel Deployment](https://vercel.com/docs)

---

Built with ❤️ and React 🐍🎮

**Have fun playing Snake! Try to beat the high score and climb the leaderboard!** 🏆

