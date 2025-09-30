# Databricks Deployment Guide

## Overview
This guide will help you deploy the MAUDE Safety Medical Tech App on Databricks.

## Prerequisites
- Databricks workspace with Apps feature enabled
- Databricks CLI installed (`databricks --version` to check)
- Access to create and deploy apps in your workspace

## Local Testing

### 1. Install Dependencies
```bash
npm install
```

### 2. Test Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### 3. Test Production Build Locally
```bash
npm run test:local
```
This builds the app and serves it on `http://localhost:8000` (same port as Databricks will use)

### 4. Build Only
```bash
npm run build
```
The production build will be in the `dist/` directory.

## Databricks Deployment

### Method 1: Using Databricks CLI (Recommended)

1. **Install Databricks CLI** (if not already installed):
```bash
# macOS
brew tap databricks/tap
brew install databricks

# Linux/Windows - download from https://docs.databricks.com/dev-tools/cli/install.html
```

2. **Configure Databricks CLI**:
```bash
databricks configure --token
```
You'll be prompted for:
- Databricks host (e.g., https://your-workspace.cloud.databricks.com)
- Personal access token (generate from User Settings > Access Tokens)

3. **Deploy the App**:
```bash
databricks apps deploy maude-safety-app
```

4. **Check App Status**:
```bash
databricks apps list
databricks apps get maude-safety-app
```

5. **Access Your App**:
The CLI will output the app URL, typically:
```
https://your-workspace.cloud.databricks.com/apps/maude-safety-app
```

### Method 2: Using Databricks UI

1. **Navigate to Apps**:
   - Open your Databricks workspace
   - Go to "Apps" in the left sidebar

2. **Create New App**:
   - Click "Create App"
   - Upload your project folder or connect via Git

3. **Configure App**:
   - The `app.yaml` file will be automatically detected
   - Review the configuration
   - Click "Deploy"

4. **Monitor Deployment**:
   - Watch the deployment logs
   - Once complete, click the app URL to access

## app.yaml Configuration

The `app.yaml` file defines how your app runs on Databricks:

```yaml
name: maude-safety-medtech-app
description: Post Market Surveillance App for FDA Medical Device Safety Signal Detection & Monitoring

resources:
  - name: maude-safety-app
    description: Medical Device Safety Surveillance Application
    properties:
      env:
        - name: NODE_ENV
          value: production

command:
  - npm install
  - npm run build

port: 8000

static_assets:
  url_prefix: "/"
  local_path: "./dist"
```

## Environment Variables (Optional)

If you need to add environment variables:

1. **In app.yaml**:
```yaml
properties:
  env:
    - name: VITE_API_URL
      value: https://your-api-endpoint.com
    - name: VITE_SUPABASE_URL
      value: your-supabase-url
    - name: VITE_SUPABASE_KEY
      value: your-supabase-key
```

2. **In your code** (access via `import.meta.env.VITE_*`):
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Troubleshooting

### Build Fails
- Ensure all dependencies are in `package.json`
- Run `npm install` locally to verify
- Check Databricks build logs for errors

### App Doesn't Load
- Verify port 8000 is configured correctly
- Check `vite.config.ts` base path is set to `/`
- Review browser console for errors

### Asset Loading Issues
- Ensure `vite.config.ts` has correct `base` path
- Check that `dist/` directory contains all built files
- Verify static assets are being served from correct path

### Permission Issues
- Ensure you have permission to deploy apps in the workspace
- Check that your Databricks token has appropriate scopes

## Updating the App

To update an existing deployment:

```bash
# Build new version
npm run build

# Redeploy
databricks apps deploy maude-safety-app --force
```

## Logs and Monitoring

View app logs:
```bash
databricks apps logs maude-safety-app
```

## Stopping/Deleting the App

```bash
# Stop the app
databricks apps stop maude-safety-app

# Delete the app
databricks apps delete maude-safety-app
```

## Production Checklist

Before deploying to production:

- [ ] Update environment variables with production values
- [ ] Test the build locally with `npm run test:local`
- [ ] Review security settings
- [ ] Set up proper authentication if needed
- [ ] Configure monitoring and logging
- [ ] Test on the target Databricks workspace
- [ ] Document any workspace-specific configurations
- [ ] Set up CI/CD pipeline for automated deployments (optional)

## Support

For issues related to:
- **Databricks Apps**: [Databricks Documentation](https://docs.databricks.com/apps/)
- **App Code**: Check the main README.md
- **Vite Build**: [Vite Documentation](https://vitejs.dev/)

## Next Steps

1. Test locally using `npm run test:local`
2. Configure Databricks CLI
3. Deploy to development workspace first
4. Test thoroughly
5. Deploy to production workspace
