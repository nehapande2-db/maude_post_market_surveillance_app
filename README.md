# MAUDE Data Safety Medical Tech App

FDA Medical Device Post-Market Surveillance Application with Multi-Agent AI powered by Databricks Unity Catalog.

## 🎯 Overview

This application provides real-time safety signal detection and monitoring for FDA medical devices using MAUDE (Manufacturer and User Facility Device Experience) data. It features:

- **Safety Signal Detection**: AI-powered identification of trending issues, new failure modes, and severity escalations
- **Multi-Agent AI**: Integrated chat interface with specialized agents for structured data analysis and narrative insights
- **Compliance Monitoring**: FDA 21 CFR Part 803 compliant with audit-ready tracking
- **Interactive Dashboard**: Real-time metrics, filtering, and investigation tools

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Opens at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run serve
# Opens at http://localhost:8000
```

### Local Testing

Your app is **currently running** at: **http://localhost:8000** ✅

Test it now by opening that URL in your browser!

## 📦 Databricks Deployment

This app is ready for Databricks Apps deployment with the included `app.yaml` configuration.

### Quick Deploy

```bash
# Install Databricks CLI
brew tap databricks/tap
brew install databricks

# Configure
databricks configure --token

# Deploy
databricks apps deploy maude-safety-app
```

### Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Quick reference and testing guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete Databricks deployment guide
- **[SETUP_SUMMARY.md](SETUP_SUMMARY.md)** - Overview of configuration changes

## 🏗️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (optional)
- **Deployment**: Databricks Apps

## 🎨 Features

### Safety Signal Monitoring
- Trending increase detection
- New failure mode identification
- Geographic clustering analysis
- Severity escalation tracking

### Multi-Agent AI Chat
- **Genie Agent**: Structured MAUDE data analysis
- **Knowledge Assistant**: Narrative pattern analysis
- **Supervisor Agent**: Comprehensive safety assessments

### Interactive Filtering
- Filter by manufacturer
- Filter by device type
- Filter by severity level
- Search by keywords
- Date range filtering

### Surveillance Metrics
- Total reports tracking
- Active signals monitoring
- Critical events counting
- Compliance scoring
- Trend analysis

## 📊 Project Structure

```
maude-data-safety-medtech-app/
├── app.yaml                    # Databricks deployment config
├── src/
│   ├── App.tsx                 # Main application
│   ├── components/             # React components
│   │   ├── SafetySignalCard.tsx
│   │   ├── ChatPopup.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── SurveillanceMetrics.tsx
│   │   └── ...
│   └── types/
│       └── index.ts            # TypeScript definitions
├── dist/                       # Production build (generated)
├── QUICKSTART.md              # Quick reference guide
├── DEPLOYMENT.md              # Deployment documentation
└── SETUP_SUMMARY.md           # Configuration overview
```

## 🔧 Configuration

### Build Configuration
Build settings are optimized for Databricks in `vite.config.ts`:
- ES2015 target for compatibility
- Code splitting for performance
- Static asset serving on port 8000

### Environment Variables
Add environment variables in `app.yaml`:

```yaml
properties:
  env:
    - name: VITE_API_URL
      value: https://your-api.com
    - name: VITE_SUPABASE_URL
      value: your-supabase-url
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🧪 Testing

### Test Locally
```bash
# Full production test
npm run test:local

# Development mode
npm run dev
```

### Test on Databricks
1. Deploy to development workspace
2. Verify all features work
3. Check console for errors
4. Test filtering and chat
5. Deploy to production

## 📝 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run serve        # Preview production build
npm run test:local   # Build and preview
npm run lint         # Run ESLint
npm run typecheck    # Check TypeScript types
```

## 🔒 Compliance

This application is designed for FDA compliance:
- **21 CFR Part 803** - Medical Device Reporting
- Audit-ready tracking
- Comprehensive logging
- Secure data handling

## 🐛 Troubleshooting

### Build Issues
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Port Conflicts
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

### Databricks Deployment
See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed troubleshooting.

## 📚 Documentation

- [Quick Start Guide](QUICKSTART.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Setup Summary](SETUP_SUMMARY.md)
- [Databricks Apps Docs](https://docs.databricks.com/apps/)

## 🤝 Contributing

1. Test locally before committing
2. Follow TypeScript best practices
3. Update documentation for new features
4. Ensure build passes

## 📄 License

Private - All rights reserved

## 🆘 Support

- Databricks Apps: https://docs.databricks.com/apps/
- Vite: https://vitejs.dev/
- React: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/

---

**Status**: ✅ Ready for Databricks deployment

**Current Version**: 1.0.0

Built with ❤️ for FDA-compliant medical device post-market surveillance