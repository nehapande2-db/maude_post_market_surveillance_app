# Quick Start Guide

## 🚀 Local Testing (Running Now!)

Your app is currently running at: **http://localhost:8000**

### Commands for Local Development

```bash
# Development mode (with hot reload)
npm run dev
# Opens at: http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run serve
# Opens at: http://localhost:8000

# Full test (build + preview)
npm run test:local
```

## 📦 What's Been Set Up

### 1. **app.yaml** - Databricks Configuration
- Located at the project root
- Defines how your app runs on Databricks
- Configured for port 8000
- Serves static assets from `dist/` directory

### 2. **vite.config.ts** - Updated Build Configuration
- Optimized for Databricks deployment
- ES2015 target for compatibility
- Code splitting for better performance
- Preview server on port 8000

### 3. **package.json** - Added Scripts
- `npm run serve` - Preview production build
- `npm run test:local` - Build and preview in one command

### 4. **DEPLOYMENT.md** - Full Deployment Guide
- Detailed Databricks deployment instructions
- Troubleshooting tips
- Environment variable configuration

## 🔧 Testing Checklist

- [x] Dependencies installed
- [x] Production build successful
- [x] Preview server running on port 8000
- [ ] Test the app in your browser
- [ ] Verify all features work
- [ ] Check browser console for errors

## 🌐 Open the App

**Your app is running at:** http://localhost:8000

Open this URL in your browser to test the production build.

## 📊 What to Test

1. **Dashboard loads correctly**
   - Check that all safety signal cards display
   - Verify metrics are visible
   
2. **Filtering works**
   - Test manufacturer filter
   - Test device type filter
   - Test severity filter
   
3. **Chat interface**
   - Click the chat button (bottom right)
   - Send a test message
   - Verify agent responses
   
4. **Investigate button**
   - Click "Investigate" on any safety signal
   - Check that chat popup opens with query

## 🚀 Deploy to Databricks

Once local testing is complete:

### Step 1: Install Databricks CLI
```bash
# macOS
brew tap databricks/tap
brew install databricks

# Or download from:
# https://docs.databricks.com/dev-tools/cli/install.html
```

### Step 2: Configure CLI
```bash
databricks configure --token
```

Enter:
- Your Databricks workspace URL
- Your personal access token (from User Settings > Access Tokens)

### Step 3: Deploy
```bash
databricks apps deploy maude-safety-app
```

### Step 4: Access Your App
The CLI will provide your app URL:
```
https://your-workspace.cloud.databricks.com/apps/maude-safety-app
```

## 🔍 Troubleshooting

### Port Already in Use
If port 8000 is busy:
```bash
# Find and kill the process
lsof -ti:8000 | xargs kill -9

# Or change the port in vite.config.ts
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Can't Access Locally
- Check firewall settings
- Try http://127.0.0.1:8000 instead of localhost
- Check that the server is running (`ps aux | grep vite`)

## 📚 Next Steps

1. **Read DEPLOYMENT.md** for detailed Databricks deployment instructions
2. **Configure environment variables** if connecting to APIs
3. **Test on Databricks** development workspace first
4. **Set up CI/CD** for automated deployments (optional)

## 🛑 Stop Local Server

To stop the preview server running on port 8000:
```bash
# Find the process
lsof -ti:8000

# Kill it
lsof -ti:8000 | xargs kill -9
```

## 💡 Tips

- Always test locally before deploying to Databricks
- Use `npm run test:local` to simulate production environment
- Check browser DevTools console for any errors
- Test on different browsers (Chrome, Firefox, Safari)
- Keep dependencies up to date with `npm update`

## 📞 Need Help?

- Check **DEPLOYMENT.md** for detailed deployment guide
- Review **README.md** for app architecture
- Databricks Apps docs: https://docs.databricks.com/apps/
- Vite docs: https://vitejs.dev/
