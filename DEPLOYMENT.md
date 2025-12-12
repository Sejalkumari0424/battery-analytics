# Deployment Guide

This guide covers how to deploy the Battery Analytics Dashboard to various platforms.

## 🚀 Quick Deploy

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Sejalkumari0424/battery-analytics-dashboard)

1. **One-Click Deploy**: Click the button above
2. **Fork Repository**: Vercel will fork this repo to your GitHub
3. **Auto Deploy**: Vercel will automatically build and deploy
4. **Live URL**: You'll get a live URL immediately

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Sejalkumari0424/battery-analytics-dashboard)

1. **One-Click Deploy**: Click the button above
2. **Connect GitHub**: Authorize Netlify to access your GitHub
3. **Auto Deploy**: Netlify will build and deploy automatically
4. **Custom Domain**: Optional - set up custom domain

## 📋 Manual Deployment Steps

### Prerequisites
- Node.js 16+ installed
- Git installed
- GitHub account
- Vercel/Netlify account

### 1. GitHub Repository Setup

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Battery Analytics Dashboard"

# Create GitHub repository (replace with your username)
# Go to https://github.com/new and create a new repository named "battery-analytics-dashboard"

# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/battery-analytics-dashboard.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Vercel Deployment

#### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### Option B: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect settings
5. Click "Deploy"

### 3. Netlify Deployment

#### Option A: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

#### Option B: Netlify Dashboard
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Choose GitHub and select your repository
4. Build settings are auto-detected from netlify.toml
5. Click "Deploy site"

## 🔧 Environment Configuration

### Production API Configuration

The app automatically detects the environment:
- **Development**: Uses Vite proxy for CORS handling
- **Production**: Uses direct API calls with CORS proxy via deployment config

### Custom Domain Setup

#### Vercel
1. Go to your project dashboard
2. Click "Domains" tab
3. Add your custom domain
4. Follow DNS configuration instructions

#### Netlify
1. Go to site settings
2. Click "Domain management"
3. Add custom domain
4. Configure DNS records

## 🛠️ Build Configuration

### Build Commands
- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Dev**: `npm run dev`

### Output Directory
- **Dist folder**: `dist/`
- **Static files**: All assets are bundled and optimized

### API Proxy Configuration

Both platforms handle API proxying:
- **Vercel**: Uses `vercel.json` routes
- **Netlify**: Uses `netlify.toml` redirects

## 🔍 Troubleshooting

### Common Issues

1. **Build Fails**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **API CORS Issues**
   - Check proxy configuration in deployment files
   - Verify API endpoints are accessible

3. **Environment Variables**
   - No environment variables required for basic setup
   - API configuration is handled automatically

### Performance Optimization

The build includes:
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Tree shaking
- ✅ Minification
- ✅ Gzip compression

## 📊 Monitoring

### Analytics Setup
- Add Google Analytics ID to index.html if needed
- Vercel Analytics available in dashboard
- Netlify Analytics available in site settings

### Error Monitoring
- Console errors are logged in browser dev tools
- API errors are handled gracefully with fallback data

## 🔄 Continuous Deployment

Both platforms support automatic deployment:
- **Push to main branch** → Automatic deployment
- **Pull request previews** → Preview deployments
- **Branch deployments** → Feature branch testing

## 📱 Mobile Optimization

The dashboard is fully responsive:
- ✅ Mobile-first design
- ✅ Touch-friendly controls
- ✅ Optimized charts for small screens
- ✅ Progressive Web App ready

## 🎯 Performance Metrics

Expected performance scores:
- **Lighthouse Performance**: 90+
- **First Contentful Paint**: <2s
- **Largest Contentful Paint**: <3s
- **Cumulative Layout Shift**: <0.1