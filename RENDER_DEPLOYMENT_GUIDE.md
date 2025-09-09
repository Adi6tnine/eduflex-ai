# 🚀 EduFlex AI - Render Deployment Guide

## 📋 Prerequisites

Before deploying to Render, ensure you have:

- ✅ **Node.js 18+** installed locally
- ✅ **Google Gemini API key** (get from [Google AI Studio](https://makersuite.google.com/app/apikey))
- ✅ **Git** installed and configured
- ✅ **GitHub account** (for repository hosting)
- ✅ **Render account** (sign up at [render.com](https://render.com))

## 🎯 Step-by-Step Deployment Process

### Step 1: Prepare Your Code

1. **Get your Gemini API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the generated API key (starts with `AIzaSy...`)

2. **Update Environment Variables**
   - Open the `.env` file in your project root
   - Replace `your_gemini_api_key_here` with your actual API key:
   ```env
   GEMINI_API_KEY=AIzaSyC0ub2BU4EsWp8wLw2IG-GDiipab6EOiso
   ```

3. **Test Locally** (Optional but recommended)
   ```bash
   npm install
   npm start
   ```
   - Open http://localhost:5000
   - Test the AI timetable generation feature
   - Ensure everything works correctly

### Step 2: Push to GitHub

1. **Initialize Git Repository** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial EduFlex AI commit"
   ```

2. **Create GitHub Repository**
   - Go to [GitHub.com](https://github.com)
   - Click "New repository"
   - Name it `eduflex-ai` (or any name you prefer)
   - Make it **Public** (required for free Render deployment)
   - Don't initialize with README (since you already have files)

3. **Push to GitHub**
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/eduflex-ai.git
   git push -u origin main
   ```

### Step 3: Deploy to Render

1. **Sign up for Render**
   - Go to [render.com](https://render.com)
   - Click "Get Started for Free"
   - Sign up with your GitHub account (recommended)

2. **Create New Web Service**
   - Click "New +" button
   - Select "Web Service"
   - Click "Connect GitHub account" (if not already connected)
   - Select your `eduflex-ai` repository

3. **Configure the Service**
   - **Name**: `eduflex-ai` (or your preferred name)
   - **Environment**: `Node`
   - **Branch**: `main`
   - **Root Directory**: Leave empty (uses root)
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Select "Free" (or "Starter" for better performance)

4. **Set Environment Variables**
   - Scroll down to "Environment Variables" section
   - Click "Add Environment Variable"
   - Add these variables:
     ```
     GEMINI_API_KEY = AIzaSyC0ub2BU4EsWp8wLw2IG-GDiipab6EOiso
     PORT = 5000
     NODE_ENV = production
     NODE_OPTIONS = --max-old-space-size=4096
     ```

5. **Deploy**
   - Click "Create Web Service"
   - Render will start building and deploying your app
   - This process takes 2-5 minutes

### Step 4: Verify Deployment

1. **Check Build Logs**
   - Monitor the build process in the Render dashboard
   - Look for "Build successful" message
   - Check for any error messages

2. **Test Your Live Application**
   - Once deployed, you'll get a URL like: `https://eduflex-ai.onrender.com`
   - Open the URL in your browser
   - Test all features:
     - ✅ Add courses, faculty, students
     - ✅ Generate AI timetable
     - ✅ Export PDF/Excel
     - ✅ Working days selection
     - ✅ Dark/Light mode toggle
     - ✅ Hindi/English translation

3. **Health Check**
   - Visit: `https://your-app.onrender.com/api/config`
   - Should return: `{"storageMode":"json","message":"Using JSON file storage - no database required","status":"ready"}`

## 🔧 Configuration Files

Your project now includes these deployment-ready files:

### `render.yaml` (Auto-deployment configuration)
```yaml
services:
  - type: web
    name: eduflex-ai
    env: node
    plan: free
    buildCommand: npm install
    startCommand: node server.js
    healthCheckPath: /api/config
    envVars:
      - key: GEMINI_API_KEY
        sync: false
      - key: PORT
        value: 5000
      - key: NODE_ENV
        value: production
```

### `.env` (Environment variables template)
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=production
NODE_OPTIONS=--max-old-space-size=4096
```

## 🚨 Important Notes

### Free Plan Limitations
- **Sleep Mode**: Free apps sleep after 15 minutes of inactivity
- **Cold Start**: First request after sleep takes 30-60 seconds
- **Build Time**: 500 build minutes per month
- **Bandwidth**: 100GB per month

### Upgrading to Paid Plan
- **Starter Plan** ($7/month): No sleep mode, faster builds
- **Professional Plan** ($25/month): Better performance, custom domains

## 🛠️ Troubleshooting

### Common Issues and Solutions

#### 1. Build Fails
**Problem**: Build command fails
**Solution**: 
- Check `package.json` has correct dependencies
- Ensure Node.js version is 18+
- Check build logs for specific errors

#### 2. Environment Variables Not Working
**Problem**: API key not recognized
**Solution**:
- Double-check variable names (case-sensitive)
- Ensure no extra spaces in values
- Redeploy after changing variables

#### 3. App Crashes on Start
**Problem**: Application fails to start
**Solution**:
- Check start command is correct: `node server.js`
- Verify all dependencies are in `package.json`
- Check server logs for error messages

#### 4. AI Generation Not Working
**Problem**: Timetable generation fails
**Solution**:
- Verify `GEMINI_API_KEY` is set correctly
- Check API key is valid and has quota
- Test API key in Google AI Studio

#### 5. Data Not Persisting
**Problem**: Data lost after restart
**Solution**:
- This is normal for free plan (ephemeral storage)
- Consider upgrading to paid plan for persistent storage
- Or implement external database

## 📊 Monitoring Your App

### Render Dashboard Features
- **Logs**: View real-time application logs
- **Metrics**: Monitor CPU, memory, and response times
- **Deployments**: View deployment history
- **Environment**: Manage environment variables

### Health Monitoring
- **Health Check URL**: `https://your-app.onrender.com/api/config`
- **Status**: Should return JSON with `"status": "ready"`
- **Uptime**: Monitor in Render dashboard

## 🔄 Updating Your App

### Automatic Deployments
- Push changes to your GitHub repository
- Render automatically detects changes
- Triggers new deployment
- Updates your live app

### Manual Deployments
- Go to Render dashboard
- Click "Manual Deploy"
- Select branch to deploy
- Click "Deploy"

## 🎉 Success Checklist

After deployment, verify these features work:

### Core Features
- [ ] Website loads correctly
- [ ] Course management (add/edit/delete)
- [ ] Faculty management (add/edit/delete)
- [ ] Student management (add/edit/delete)
- [ ] AI timetable generation
- [ ] Export PDF functionality
- [ ] Export Excel functionality
- [ ] Print functionality

### UI Features
- [ ] Dark/Light mode toggle
- [ ] Hindi/English translation
- [ ] Working days selection
- [ ] Responsive design (mobile/desktop)
- [ ] Toast notifications
- [ ] Loading animations

### Technical Features
- [ ] API endpoints respond correctly
- [ ] Data persists during session
- [ ] Error handling works
- [ ] CORS configuration
- [ ] Security headers

## 🌟 Your App is Live!

Congratulations! Your EduFlex AI system is now:

- ✅ **Live and accessible** worldwide
- ✅ **AI-powered** timetable generation
- ✅ **NEP 2020 compliant** for educational institutions
- ✅ **Professional UI** with modern features
- ✅ **Multi-language** support (Hindi/English)
- ✅ **Export capabilities** (PDF, Excel, Print)
- ✅ **Responsive design** for all devices
- ✅ **Scalable** and maintainable

## 📞 Support

If you encounter issues:

1. **Check Render Logs**: Go to your service dashboard → Logs
2. **Verify Environment Variables**: Ensure all are set correctly
3. **Test Locally**: Run `npm start` to test before deploying
4. **Check API Key**: Verify Gemini API key is valid
5. **Review Documentation**: Check [Render Docs](https://render.com/docs)

## 🔗 Useful Links

- [Render Dashboard](https://dashboard.render.com)
- [Google AI Studio](https://makersuite.google.com/app/apikey)
- [GitHub Repository](https://github.com/YOUR_USERNAME/eduflex-ai)
- [Your Live App](https://your-app.onrender.com)

**Happy Deploying!** 🚀

---

*Your smart timetabling system is ready to revolutionize academic scheduling!*
