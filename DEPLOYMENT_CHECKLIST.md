# ✅ Deployment Checklist

Use this checklist to ensure a smooth deployment of your Snake Game.

## 🎯 Pre-Deployment

### Backend
- [ ] Backend code is ready
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend tested locally (`npm start`)
- [ ] Health endpoint works: `curl http://localhost:5000/api/health`
- [ ] Leaderboard endpoints work (GET and POST)

### Frontend
- [ ] Frontend code is ready
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend tested locally (`npm start`)
- [ ] Game plays correctly
- [ ] Audio works (after clicking start)
- [ ] Leaderboard connects to backend
- [ ] High score saves in localStorage
- [ ] Mobile controls work

## 🚀 Backend Deployment

- [ ] Navigate to `server` directory
- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Login to Vercel: `vercel login`
- [ ] Deploy: `vercel --prod`
- [ ] Copy deployment URL (e.g., `https://snake-backend-xxx.vercel.app`)
- [ ] Test health endpoint: `curl https://your-backend.vercel.app/api/health`
- [ ] Test leaderboard: `curl https://your-backend.vercel.app/api/leaderboard`

### Backend URL: _______________________________________________

## 🎨 Frontend Deployment

- [ ] Navigate to `frontend` directory
- [ ] Set environment variable `REACT_APP_API_URL` to backend URL
- [ ] Option A: Via `.env.production` file
- [ ] Option B: Via Vercel Dashboard (Settings → Environment Variables)
- [ ] Option C: Via Vercel CLI (`vercel env add REACT_APP_API_URL`)
- [ ] Deploy: `vercel --prod`
- [ ] Copy deployment URL (e.g., `https://snake-game-xxx.vercel.app`)

### Frontend URL: _______________________________________________

## 🔗 Post-Deployment Configuration

### Update Backend CORS
- [ ] Edit `server/index.js`
- [ ] Add frontend URL to CORS origins:
```javascript
app.use(cors({
  origin: [
    'https://your-frontend.vercel.app',
    'http://localhost:3000'
  ]
}));
```
- [ ] Redeploy backend: `vercel --prod`

## 🧪 Testing

### Backend Testing
- [ ] Health check works: `curl https://your-backend.vercel.app/api/health`
- [ ] Get leaderboard works: `curl https://your-backend.vercel.app/api/leaderboard`
- [ ] Submit score works:
```bash
curl -X POST https://your-backend.vercel.app/api/leaderboard \
  -H "Content-Type: application/json" \
  -d '{"name":"TestPlayer","score":100}'
```

### Frontend Testing
- [ ] Game loads without errors
- [ ] No console errors (check DevTools F12)
- [ ] Click "Start Game" works
- [ ] Snake moves correctly
- [ ] Food appears and snake grows
- [ ] Score increases
- [ ] Audio plays (food and game over sounds)
- [ ] Game over screen appears on collision
- [ ] High score persists after refresh
- [ ] Submit name to leaderboard works
- [ ] Leaderboard shows submitted scores
- [ ] Mobile controls work (on phone or in DevTools mobile view)
- [ ] Pause/Resume works
- [ ] Sound toggle works
- [ ] New Game button works

### Cross-Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Chrome
- [ ] Mobile Safari

## 🔐 Security Review

- [ ] No secrets in frontend code
- [ ] Backend CORS restricted to frontend domain
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] No console.log with sensitive data
- [ ] Input validation on backend

## 📊 Monitoring Setup

- [ ] Enable Vercel Analytics (optional)
- [ ] Check deployment logs
- [ ] Set up error monitoring (optional)

## 📝 Documentation

- [ ] README.md updated with live URLs
- [ ] Repository description updated
- [ ] Add demo GIF/screenshot (optional)
- [ ] Update package.json description
- [ ] Add license file

## 🎉 Launch

- [ ] Share URL with friends
- [ ] Test with real users
- [ ] Collect feedback
- [ ] Monitor performance
- [ ] Celebrate! 🎊

## 🔄 Future Improvements

- [ ] Add database for persistent leaderboard (see server/DEPLOYMENT.md)
- [ ] Add user authentication
- [ ] Add difficulty levels
- [ ] Add more sound effects
- [ ] Add animations
- [ ] Add power-ups
- [ ] Add themes/skins
- [ ] Add game modes (timed, endless, etc.)
- [ ] Add social sharing
- [ ] Add PWA support

## 📞 Support

If something doesn't work:
1. Check deployment logs in Vercel Dashboard
2. Check browser console for errors (F12)
3. Test backend API directly with curl
4. Review CORS configuration
5. Verify environment variables are set correctly

## 📚 Resources

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed deployment guide
- [ENV_SETUP.md](./ENV_SETUP.md) - Environment variables guide
- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [README.md](./README.md) - Full documentation

---

**Deployment Date:** _______________

**Deployed By:** _______________

**Status:** ⭕ Not Started | 🟡 In Progress | ✅ Completed

---

Good luck with your deployment! 🐍🚀

