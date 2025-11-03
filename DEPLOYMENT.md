# 🚀 Deploying Snake Game Frontend to Vercel

This guide will help you deploy the Snake Game React frontend to Vercel.

## 📋 Prerequisites

1. A [Vercel account](https://vercel.com/signup) (free)
2. [Vercel CLI](https://vercel.com/docs/cli) installed (optional but recommended)
3. Backend API already deployed (see backend DEPLOYMENT.md)

```bash
npm install -g vercel
```

## 🎯 Quick Deploy

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Navigate to the frontend directory:**
```bash
cd frontend
```

2. **Set up environment variables:**

Create a `.env.production` file:
```env
REACT_APP_API_URL=https://your-backend.vercel.app
```

Replace `your-backend.vercel.app` with your actual deployed backend URL.

3. **Login to Vercel:**
```bash
vercel login
```

4. **Deploy to preview:**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N** (first time)
- What's your project's name? `snake-game-frontend` (or any name)
- In which directory is your code located? `./`
- Want to override the settings? **N**

5. **Add environment variable:**
```bash
vercel env add REACT_APP_API_URL
```
When prompted, enter your backend API URL (e.g., `https://your-backend.vercel.app`)

6. **Deploy to Production:**
```bash
vercel --prod
```

### Method 2: Deploy via Vercel Dashboard (Easiest)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Import on Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New" → "Project"
   - Import your repository
   - Set **Root Directory** to `frontend`
   - Click "Deploy"

3. **Add Environment Variable:**
   - Go to Project Settings → Environment Variables
   - Add `REACT_APP_API_URL` = `https://your-backend.vercel.app`
   - Redeploy

### Method 3: Deploy Button (Quick Start)

Add this to your GitHub README:

```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPO_URL&root-directory=frontend)
```

## 🔧 Configuration

### Build Settings

Vercel will auto-detect React and use these settings:
- **Framework Preset:** Create React App
- **Build Command:** `npm run build` or `react-scripts build`
- **Output Directory:** `build`
- **Install Command:** `npm install`

### Environment Variables

You need to set one environment variable:

| Variable | Value | Description |
|----------|-------|-------------|
| `REACT_APP_API_URL` | `https://your-backend.vercel.app` | Your deployed backend URL |

**Important:**
- React requires env vars to start with `REACT_APP_`
- You must rebuild after changing environment variables
- Don't include trailing slashes in the URL

## 🌐 After Deployment

Once deployed, you'll receive a URL like:
```
https://snake-game-frontend-xxx.vercel.app
```

### Test Your Deployment:

1. **Open the game URL in your browser**
2. **Test gameplay:**
   - Start the game
   - Play and earn some points
   - Submit your name to the leaderboard
3. **Check leaderboard:**
   - Click the 🏆 Leaderboard button
   - Verify your score appears

## 🔗 Connect Frontend to Backend

### Update Backend CORS

After deploying your frontend, update the backend's CORS configuration:

**In `server/index.js`:**
```javascript
app.use(cors({
  origin: [
    'https://your-frontend.vercel.app',
    'http://localhost:3000' // Keep for local development
  ],
  credentials: true
}));
```

Redeploy your backend after this change.

## 🔄 Continuous Deployment

Vercel automatically redeploys when you push to your repository:
- **Main/Master branch** → Production deployment
- **Other branches** → Preview deployments

### Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. SSL certificate is automatic

## 🐛 Troubleshooting

### Leaderboard Not Working?

**Check:**
1. Backend is deployed and running
2. `REACT_APP_API_URL` is set correctly (no trailing slash)
3. Backend CORS includes your frontend URL
4. Backend API is accessible (visit `/api/health`)

**Test backend:**
```bash
curl https://your-backend.vercel.app/api/health
```

### CORS Errors in Browser Console?

Update backend CORS to include your frontend domain:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app']
}));
```

### Environment Variable Not Working?

- Verify it starts with `REACT_APP_`
- Check it's set in Vercel Dashboard
- Redeploy after adding environment variables
- Clear cache: `vercel --prod --force`

### Build Fails?

Check the build logs in Vercel Dashboard. Common issues:
- Missing dependencies (run `npm install` locally to verify)
- ESLint errors (fix or disable strict mode)
- TypeScript errors (if using TypeScript)

### Audio Not Working?

- Audio requires user interaction to start (browser policy)
- Click "Start Game" before audio can play
- Check browser console for errors
- Test on different browsers

## 📊 Monitoring & Analytics

### Enable Vercel Analytics

1. Go to Project Settings → Analytics
2. Enable Web Analytics (free tier available)
3. Track:
   - Page views
   - Unique visitors
   - Load times
   - Core Web Vitals

### Monitor Performance

Check your deployment performance:
- **Speed Insights**: Real user performance data
- **Function Logs**: (If using Vercel functions)
- **Build Logs**: Build history and duration

## 🎨 Custom Configurations

### Custom Build Command

If needed, override in `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start"
}
```

### Headers & Redirects

Add to `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/old-path",
      "destination": "/new-path",
      "permanent": true
    }
  ]
}
```

## 🔐 Security Best Practices

1. **Environment Variables:**
   - Never commit `.env` files to git
   - Use Vercel Dashboard for production secrets
   - Only use `REACT_APP_` prefix for client-side vars

2. **API Security:**
   - Always use HTTPS for API calls
   - Validate user input before submitting to backend
   - Implement rate limiting on backend

3. **Content Security:**
   - Vercel provides automatic HTTPS
   - SSL certificates are auto-renewed
   - DDoS protection included

## 📱 Preview Deployments

Every git push creates a preview deployment:
- Unique URL for each commit
- Test before merging to production
- Share with team for review

```bash
# Deploy to preview
vercel

# Get deployment URL
vercel --url
```

## 🚀 Production Deployment Checklist

Before deploying to production:

- [ ] Backend is deployed and tested
- [ ] `REACT_APP_API_URL` points to production backend
- [ ] Backend CORS includes frontend domain
- [ ] Test all game features locally
- [ ] Leaderboard works end-to-end
- [ ] Audio plays correctly
- [ ] Mobile controls work
- [ ] Check browser console for errors
- [ ] Test on multiple browsers
- [ ] Verify SSL certificate

## 🎉 Post-Deployment

### Share Your Game!

Your game is live! Share it:
- Copy the Vercel URL
- Add to your portfolio
- Share on social media
- Add to GitHub README

### Monitor Usage

Keep an eye on:
- Bandwidth usage (Vercel dashboard)
- Build minutes
- Function invocations
- Error rates

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/)
- [React Environment Variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [Vercel CLI Reference](https://vercel.com/docs/cli)

## 🆘 Need Help?

- [Vercel Support](https://vercel.com/support)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Discord](https://vercel.com/discord)

---

**Next Steps:**
1. ✅ Deploy frontend to Vercel
2. ✅ Set `REACT_APP_API_URL` environment variable
3. ✅ Test game and leaderboard
4. ✅ Update backend CORS
5. 🎮 Share your game!

Happy deploying! 🐍🎮

