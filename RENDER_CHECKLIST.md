# Render Deployment Checklist

Complete checklist before deploying to Render.

## Pre-Deployment Setup

### Local Setup
- [ ] Code is working locally (both frontend and backend)
- [ ] Frontend runs on http://localhost:3000
- [ ] Backend runs on http://localhost:5000
- [ ] Can login with user@example.com / password123
- [ ] Can register new user
- [ ] Can view menu after login

### Git Setup
- [ ] Git initialized in project root
- [ ] .gitignore file created
- [ ] All code committed
- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub main branch

### Environment Files
- [ ] Backend has `.env` file with JWT_SECRET
- [ ] Frontend `.env` (if needed) configured
- [ ] `.env.example` created for reference
- [ ] Sensitive data NOT in `.env` files on GitHub

## Render Account Setup

- [ ] Render account created (render.com)
- [ ] GitHub connected to Render
- [ ] Email verified on Render

## Backend Deployment

### Before Deployment
- [ ] Backend `package.json` has correct start script
- [ ] `server.js` is in `c:\food-ordering-app\backend\`
- [ ] CORS configured for production URLs
- [ ] Environment variables set in code:
  - [ ] `PORT` from env var
  - [ ] `JWT_SECRET` from env var
  - [ ] `NODE_ENV` checked

### Render Configuration
- [ ] Backend service created as "Web Service"
- [ ] Node environment selected
- [ ] Build command: `cd backend && npm install`
- [ ] Start command: `cd backend && npm start`
- [ ] Environment variables set:
  - [ ] `PORT = 5000`
  - [ ] `JWT_SECRET = (auto-generated)`
  - [ ] `NODE_ENV = production`

### After Deployment
- [ ] Backend service shows "Live"
- [ ] Health check passes: `/api/health`
- [ ] Backend URL obtained: `https://food-ordering-backend.onrender.com`
- [ ] Test login endpoint works
- [ ] Check logs for errors

## Frontend Deployment

### Before Deployment
- [ ] Frontend `package.json` has build script
- [ ] `package.json` removed `proxy` setting
- [ ] `src/api.js` uses `*REACT_APP_API_URL*` env var
- [ ] Build folder doesn't exist (gets created)

### Render Configuration
- [ ] Frontend service created as "Static Site"
- [ ] Build command: `cd frontend && npm install && npm run build`
- [ ] Publish directory: `frontend/build`
- [ ] Environment variables set:
  - [ ] `REACT_APP_API_URL = https://food-ordering-backend.onrender.com/api`

### After Deployment
- [ ] Frontend service shows "Live"
- [ ] Frontend URL obtained: `https://food-ordering-frontend.onrender.com`
- [ ] Page loads without errors
- [ ] Check logs for build/runtime errors

## Post-Deployment Testing

### Functionality Tests
- [ ] Frontend loads at Render URL
- [ ] Can navigate to login page
- [ ] Can navigate to register page
- [ ] Registration works with new email
- [ ] Login works with credentials
- [ ] Menu page loads with food items
- [ ] Can logout successfully

### API Tests
```bash
# Test backend health
curl https://food-ordering-backend.onrender.com/api/health

# Test registration
curl -X POST https://food-ordering-backend.onrender.com/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test12345"}'

# Test login
curl -X POST https://food-ordering-backend.onrender.com/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Browser Tests
- [ ] Open Developer Console (F12)
- [ ] Check for JavaScript errors
- [ ] Check Network tab for failing requests
- [ ] Check localStorage for token after login
- [ ] Test on mobile browser

### CORS Tests
- [ ] Login doesn't show CORS error
- [ ] Menu API calls don't show CORS error
- [ ] Check browser console for CORS headers

## Performance Checks

- [ ] Page loads within 3 seconds
- [ ] Menu items display without lag
- [ ] Login/register responds quickly
- [ ] No 500 errors in logs

## Security Checks

- [ ] JWT_SECRET is random (not hardcoded)
- [ ] No sensitive data in logs
- [ ] CORS allows only expected origins
- [ ] Password validation works
- [ ] Email validation works

## Troubleshooting Checklist

If deployed but not working:

### Frontend Issues
- [ ] Check `REACT_APP_API_URL` environment variable
- [ ] Verify backend URL in environment is correct
- [ ] Compare with actual backend URL
- [ ] Clear browser cache
- [ ] Check browser console for errors
- [ ] View Render frontend logs

### Backend Issues
- [ ] Check `NODE_ENV` is production
- [ ] Verify `JWT_SECRET` is set
- [ ] Check port is 5000
- [ ] View Render backend logs
- [ ] Test health endpoint
- [ ] Look for database/connection errors

### CORS Issues
- [ ] Check origin in corsOptions in server.js
- [ ] Verify frontend URL is in allowed origins
- [ ] Restart backend service after CORS changes
- [ ] Check browser Network tab for OPTIONS requests

### Database Issues (if you add database later)
- [ ] Verify connection string
- [ ] Check credentials
- [ ] Verify database is running
- [ ] Check firewall/security groups

## Final Verification

- [ ] [ ] Backend deployed and working
- [ ] [ ] Frontend deployed and working
- [ ] [ ] Can register new users
- [ ] [ ] Can login with credentials
- [ ] [ ] Can view menu
- [ ] [ ] Menu items load from API
- [ ] [ ] Logout works correctly
- [ ] [ ] Token expires (test after 24 hours if needed)
- [ ] [ ] No console errors
- [ ] [ ] No JavaScript errors

## Live URLs

Once deployed, your live application will be at:

**Frontend:**
```
https://food-ordering-frontend.onrender.com
```

**Backend API:**
```
https://food-ordering-backend.onrender.com/api
```

**Share with others:**
```
Share frontend URL: https://food-ordering-frontend.onrender.com
Users can register and login!
```

## Next Steps

1. Monitor the applications weekly
2. Check error logs for issues
3. Plan feature additions
4. Consider upgrading to paid plan for better performance
5. Set up custom domain when ready

---

**Date Deployed:** _______________  
**Frontend URL:** _______________  
**Backend URL:** _______________  
**Status:** ✅ Live
