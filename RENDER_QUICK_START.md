# Render Deployment - Quick Reference

**Deploy your Food Ordering App to Render in 5 minutes!**

## What is Render?

Render is a modern cloud platform for hosting web applications:
- Free tier available (with limitations)
- Auto-deploys from GitHub
- No credit card needed for free tier
- Supports Node.js, React, Python, and more

## Quick Steps

### 1. Push Code to GitHub

```bash
cd c:\food-ordering-app
git init
git add .
git commit -m "Food ordering app"
git remote add origin https://github.com/YOUR_USERNAME/food-ordering-app.git
git branch -M main
git push -u origin main
```

### 2. Deploy Backend

1. Go to https://render.com
2. Sign up with GitHub
3. Click "+ New" → "Web Service"
4. Select your `food-ordering-app` repo
5. Fill in:
   - **Name:** `food-ordering-backend`
   - **Environment:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
6. Add environment variables:
   - `JWT_SECRET` → Click "Generate"
   - `NODE_ENV` → `production`
7. Click "Create Web Service"
8. **Wait 2-3 minutes for deployment**
9. Note your backend URL: `https://food-ordering-backend.onrender.com`

### 3. Deploy Frontend

1. Click "+ New" → "Static Site"
2. Select your `food-ordering-app` repo
3. Fill in:
   - **Name:** `food-ordering-frontend`
   - **Build Command:** `cd frontend && npm install && npm run build`
   - **Publish Directory:** `frontend/build`
4. Add environment variables:
   - `REACT_APP_API_URL` → `https://food-ordering-backend.onrender.com/api`
5. Click "Create Static Site"
6. **Wait 3-5 minutes for deployment**
7. Note your frontend URL: `https://food-ordering-frontend.onrender.com`

### 4. Test Your Deployment

1. Open: https://food-ordering-frontend.onrender.com
2. Login: `user@example.com` / `password123`
3. Verify menu loads
4. Try registration with new email

## Your Live URLs

- **Frontend:** `https://food-ordering-frontend.onrender.com`
- **Backend API:** `https://food-ordering-backend.onrender.com/api`

## Troubleshooting

### "Failed to load data" on menu page
→ Check `REACT_APP_API_URL` in frontend environment variables

### Login fails with network error
→ Check backend logs in Render dashboard

### Service shows error
→ Check "Logs" tab → scroll up to see build errors

## Update Your App

After making changes:

```bash
git add .
git commit -m "Your changes"
git push
```

Render automatically redeploys!

## Free Tier Limits

- Services sleep after 15 minutes (auto-wake on request)
- 750 free hours/month
- Shared resources
- No database storage

## Upgrade for Better Performance

- Paid tier: $7/month per service
- Always-on service
- Better performance
- Monitoring & analytics

## Key Files Updated

- ✅ `render.yaml` - Deployment configuration
- ✅ `app.json` - App manifest
- ✅ `backend/server.js` - CORS for Render
- ✅ `frontend/src/api.js` - Environment variable API URL
- ✅ `frontend/package.json` - Removed proxy setting

## Documentation

- Full guide: [DEPLOY_TO_RENDER.md](DEPLOY_TO_RENDER.md)
- Checklist: [RENDER_CHECKLIST.md](RENDER_CHECKLIST.md)
- Render docs: https://render.com/docs

---

**That's it! Your app is now live on the internet!** 🚀
