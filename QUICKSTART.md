# ⚡ Quick Start Guide

Get your Snake Game up and running in minutes!

## 🎯 Option 1: Play Locally (Fastest)

### 1. Start Backend
```bash
cd server
npm install
npm start
```
Backend runs on `http://localhost:5000`

### 2. Start Frontend (new terminal)
```bash
cd frontend
npm install
npm start
```
Game opens at `http://localhost:3000` 🎮

**That's it!** No environment variables needed for local development.

---

## 🌐 Option 2: Deploy to Vercel (Production)

### Prerequisites
- [Vercel account](https://vercel.com/signup) (free)
- Backend deployed first

### Step 1: Deploy Backend
```bash
cd server
npm install -g vercel
vercel login
vercel --prod
```
Copy your backend URL (e.g., `https://snake-backend-xxx.vercel.app`)

### Step 2: Deploy Frontend
```bash
cd frontend
vercel login
vercel
```

During setup, when asked about environment variables, add:
```
REACT_APP_API_URL = https://your-backend-url.vercel.app
```

Then deploy to production:
```bash
vercel --prod
```

### Step 3: Update Backend CORS
Edit `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'http://localhost:3000']
}));
```

Redeploy backend:
```bash
cd server
vercel --prod
```

**Done!** 🎉 Your game is live!

---

## 🎮 Testing Your Deployment

1. Open your frontend URL
2. Click "Start Game"
3. Play and earn some points
4. Submit your name to leaderboard
5. Click 🏆 to view leaderboard

---

## 🐛 Quick Troubleshooting

### Leaderboard not working?
```bash
# Test backend is alive
curl https://your-backend.vercel.app/api/health

# Should return: {"status":"ok","message":"Server is running"}
```

### CORS error in browser?
Update backend CORS to include your frontend domain.

### Environment variable not found?
```bash
# Add environment variable on Vercel
vercel env add REACT_APP_API_URL
```

---

## 📚 More Information

- **Full deployment guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Environment setup:** [ENV_SETUP.md](./ENV_SETUP.md)
- **Game documentation:** [README.md](./README.md)

---

## 🎯 Next Steps

1. ✅ Get game running locally or deployed
2. 🎨 Customize colors and speed (see README.md)
3. 💾 Add a database to backend (see server/DEPLOYMENT.md)
4. 🏆 Share with friends and compete on leaderboard!

**Have fun!** 🐍🎮

