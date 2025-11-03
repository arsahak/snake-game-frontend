# 🔧 Environment Variables Setup

This guide helps you configure environment variables for the Snake Game frontend.

## 📝 Required Environment Variables

The frontend needs to know where your backend API is located. This is configured using the `REACT_APP_API_URL` environment variable.

## 🏠 Local Development

Create a file named `.env.local` in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

**Note:** This file is gitignored and won't be committed to your repository.

## 🚀 Production Deployment

### Option 1: Vercel Dashboard

1. Go to your project on [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Settings** → **Environment Variables**
3. Add:
   - **Name:** `REACT_APP_API_URL`
   - **Value:** `https://your-backend.vercel.app`
   - **Environment:** Production (or all)
4. Click **Save**
5. Redeploy your application

### Option 2: Vercel CLI

```bash
# Add environment variable
vercel env add REACT_APP_API_URL

# When prompted, enter:
# Value: https://your-backend.vercel.app
# Environment: Production
```

### Option 3: .env.production File

Create a file named `.env.production` in the `frontend` directory:

```env
REACT_APP_API_URL=https://your-backend.vercel.app
```

Commit this file to your repository if you want (it's public information anyway since it's exposed in the browser).

## 📋 Quick Reference

### Development

```env
REACT_APP_API_URL=http://localhost:5000
```

### Production

```env
REACT_APP_API_URL=https://your-backend.vercel.app
```

## ✅ Verification

After setting up, verify it works:

1. **Start your app:**

   ```bash
   npm start
   ```

2. **Check the console:**

   - Open browser DevTools (F12)
   - You can check the value with:

   ```javascript
   console.log(process.env.REACT_APP_API_URL);
   ```

3. **Test the leaderboard:**
   - Play the game
   - Click 🏆 Leaderboard button
   - If it loads, your API connection works!

## ⚠️ Important Notes

1. **React Prefix Required:**

   - All React environment variables MUST start with `REACT_APP_`
   - Without this prefix, React won't expose them to your code

2. **No Trailing Slash:**

   - ✅ Correct: `https://api.example.com`
   - ❌ Wrong: `https://api.example.com/`

3. **Rebuild Required:**

   - Environment variables are embedded at build time
   - After changing env vars, rebuild your app:

   ```bash
   npm run build
   ```

4. **Public Information:**
   - Frontend env vars are visible to users
   - Never put secrets or API keys here
   - Only use for public configuration like API URLs

## 🐛 Troubleshooting

### Variable is undefined?

- Check it starts with `REACT_APP_`
- Restart development server after adding env vars
- Rebuild production app

### Leaderboard not working?

- Verify the backend URL is correct
- Check backend is deployed and accessible
- Test backend directly: `curl https://your-backend.vercel.app/api/health`
- Check browser console for CORS errors

### CORS errors?

- Backend must allow your frontend domain
- Update backend CORS configuration to include your frontend URL

## 📚 Learn More

- [Create React App - Environment Variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [Vercel - Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

---

Need help? Check the main [README.md](./README.md) or [DEPLOYMENT.md](./DEPLOYMENT.md)!
