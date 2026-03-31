# Deploy to Render - Step by Step Guide

Complete guide to deploy your Food Ordering App to Render (free tier available).

## Prerequisites

- GitHub account (to push code)
- Render account (free at render.com)
- Git installed locally

## Step 1: Prepare Your Code for Deployment

### 1.1 Create a root `.env.example` file

```bash
# Create at: c:\food-ordering-app\.env.example
PORT=5000
JWT_SECRET=your_secret_key_here
NODE_ENV=production
REACT_APP_API_URL=http://localhost:5000/api
```

### 1.2 Verify folder structure

```
c:\food-ordering-app\
├── frontend\          (React app)
├── backend\           (Express app)
├── render.yaml        ← Deployment config
├── app.json          ← App manifest
├── package.json      ← Root package.json (add below)
└── README.md
```

### 1.3 Create root `package.json`

Create: `c:\food-ordering-app\package.json`

```json
{
  "name": "food-ordering-app",
  "version": "1.0.0",
  "description": "Full-stack food ordering application",
  "main": "backend/server.js",
  "scripts": {
    "start": "cd backend && npm start",
    "dev": "cd backend && npm run dev",
    "build": "cd frontend && npm run build",
    "install-all": "npm install && cd backend && npm install && cd ../frontend && npm install"
  }
}
```

## Step 2: Push Code to GitHub

### 2.1 Initialize Git (if not already)

```bash
cd c:\food-ordering-app
git init
git add .
git commit -m "Initial commit: Food ordering app"
```

### 2.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create repo: `food-ordering-app`
3. Don't initialize with README (you have one)
4. Click "Create repository"

### 2.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/food-ordering-app.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend to Render

### 3.1 Create Backend Service

1. Go to https://render.com/dashboard
2. Click "+ New +" → "Web Service"
3. Connect your GitHub account (if not connected)
4. Select `food-ordering-app` repository
5. Click "Connect"

### 3.2 Configure Backend Service

Fill in these settings:

| Setting | Value |
|---------|-------|
| Name | `food-ordering-backend` |
| Environment | `Node` |
| Region | Choose nearest region |
| Branch | `main` |
| Build Command | `cd backend && npm install` |
| Start Command | `cd backend && npm start` |
| Plan | `Free` |

### 3.3 Add Environment Variables

Click "Environment" and add:

```
PORT = 5000
JWT_SECRET = (click "Generate") ← Auto-generates random key
NODE_ENV = production
```

### 3.4 Deploy

- Click "Create Web Service"
- Render builds and deploys (takes 2-3 minutes)
- You'll get a URL like: `https://food-ordering-backend.onrender.com`
- Check "Logs" tab to see deployment progress

### 3.5 Test Backend

```
https://food-ordering-backend.onrender.com/api/health

Should return:
{"status":"Backend is running"}
```

## Step 4: Deploy Frontend to Render

### 4.1 Create Frontend Service

1. In Render dashboard, click "+ New +" → "Static Site"
2. Select `food-ordering-app` repository
3. Click "Connect"

### 4.2 Configure Frontend Service

Fill in these settings:

| Setting | Value |
|---------|-------|
| Name | `food-ordering-frontend` |
| Branch | `main` |
| Build Command | `cd frontend && npm install && npm run build` |
| Publish Directory | `frontend/build` |
| Plan | `Free` |

### 4.3 Add Environment Variables

Click "Environment" and add:

```
REACT_APP_API_URL = https://food-ordering-backend.onrender.com/api
```

(Replace with your actual backend URL from Step 3.4)

### 4.4 Deploy

- Click "Create Static Site"
- Render builds and deploys (takes 3-5 minutes)
- You'll get a URL like: `https://food-ordering-frontend.onrender.com`

### 4.5 Test Frontend

- Open: `https://food-ordering-frontend.onrender.com`
- Try demo login: `user@example.com` / `password123`
- Test registration with new email
- Verify menu loads

## Step 5: Configure CORS

Your backend needs to allow frontend requests.

### 5.1 Update Backend CORS

Edit: `c:\food-ordering-app\backend\server.js`

Find the `cors()` line and update:

```javascript
// Before:
app.use(cors());

// After:
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://food-ordering-frontend.onrender.com'
  ],
  credentials: true
}));
```

### 5.2 Push Changes

```bash
cd c:\food-ordering-app
git add .
git commit -m "Add Render deployment config and CORS"
git push
```

Render automatically redeploys on push!

## Step 6: Verify Deployment

### 6.1 Test Backend API

```bash
curl https://food-ordering-backend.onrender.com/api/health
```

### 6.2 Test Frontend

1. Open frontend URL
2. Try login/register
3. Check browser console (F12) for any errors
4. Verify menu items load

### 6.3 Check Logs

In Render dashboard:
- Backend service → "Logs" tab
- Frontend service → "Logs" tab
- Look for errors (CORS, 404, etc.)

## Troubleshooting

### Frontend shows "Failed to load data"
- Check REACT_APP_API_URL in frontend settings
- Compare with actual backend URL
- Verify CORS configuration in backend

### Login fails with network error
- Check backend logs for errors
- Verify backend is running (check status)
- Test health endpoint manually

### Port already in use error
- Change `PORT` environment variable to different port
- Render manages this automatically

### Free tier limitations
- Services sleep after 15 min inactivity
- Takes 30 seconds to wake up on first request
- Upgrade to paid plan for better performance

## Custom Domain (Optional)

1. Go to service settings
2. Click "Custom Domain"
3. Enter your domain (e.g., `myapp.com`)
4. Follow DNS setup instructions

## Monitoring

In Render Dashboard:
- Check service status (green = running)
- View CPU/Memory usage
- Monitor error logs
- Track deployments

## Making Changes

### Deploy code updates:

1. Make changes locally
2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Your message"
   git push
   ```
3. Render automatically redeploys!

### Update environment variables:

1. Go to service settings
2. Edit environment variables
3. Changes take effect on next deployment

## Cost

**Free Tier:**
- 0.5GB RAM per service
- 1 shared vCPU
- Limited to 750 free hours/month
- Auto-spins down after 15 min inactivity

**Paid Plans:**
- Start at $7/month per service
- Better performance & uptime

## Next Steps

1. ✅ Deploy backend to Render
2. ✅ Deploy frontend to Render
3. ✅ Add custom domain (optional)
4. ✅ Set up monitoring
5. Share your app URL with others!

## Getting Help

- Render Docs: https://render.com/docs
- GitHub Actions: Auto-deploy on push
- Discord Community: https://discord.gg/render

---

**Your app is now live on the internet!** 🚀

Frontend: `https://food-ordering-frontend.onrender.com`  
Backend: `https://food-ordering-backend.onrender.com`
