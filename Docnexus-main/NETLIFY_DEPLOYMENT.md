# Netlify Deployment Guide for DocuNexus

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
Make sure to set these in your Netlify dashboard under **Site settings → Environment variables**:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_JWT_SECRET=your_jwt_secret
```

### 2. Build Settings
These are already configured in `netlify.toml`:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `api`

## 🚀 Deployment Steps

### Option 1: Deploy via Netlify CLI

1. **Install Netlify CLI** (if not already installed):
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**:
```bash
netlify login
```

3. **Initialize Netlify site** (first time only):
```bash
netlify init
```

4. **Deploy**:
```bash
# Deploy to production
netlify deploy --prod

# Or deploy to preview first
netlify deploy
```

### Option 2: Deploy via Git Integration

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Connect to Netlify**:
   - Go to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will auto-detect settings from `netlify.toml`

3. **Configure environment variables**:
   - Go to Site settings → Environment variables
   - Add all required variables listed above

4. **Click "Deploy site"**

### Option 3: Manual Deploy

1. **Build the project locally**:
```bash
npm run build
```

2. **Deploy the dist folder**:
```bash
netlify deploy --dir=dist --prod
```

## ✅ What's Configured

### ✨ SPA Routing
- All routes (`/`, `/admin/login`, `/admin/dashboard`, `/pdfco-docs`, etc.) will correctly route through React Router
- No 404 errors on page refresh

### 🔒 Security Headers
- `X-Frame-Options: DENY` - Prevents clickjacking
- `X-Content-Type-Options: nosniff` - Prevents MIME sniffing
- `Referrer-Policy: strict-origin-when-cross-origin` - Controls referrer info
- `Permissions-Policy` - Restricts browser features

### ⚡ Performance
- Static assets cached for 1 year with immutable flag
- Optimized for fast loading

### 🔗 API Functions
- API routes (`/api/*`) automatically proxy to Netlify Functions

## 🧪 Testing Deployment

After deployment, test these routes:
- ✅ `https://your-site.netlify.app/` - Homepage
- ✅ `https://your-site.netlify.app/admin/login` - Admin login
- ✅ `https://your-site.netlify.app/admin/dashboard` - Admin dashboard
- ✅ `https://your-site.netlify.app/pdfco-docs` - API docs
- ✅ `https://your-site.netlify.app/pricing` - Pricing page
- ✅ `https://your-site.netlify.app/solutions` - Solutions page

### Refresh Test
Try refreshing the page on any route - it should not show 404.

## 🐛 Troubleshooting

### Issue: 404 Errors on Routes
**Solution**: Make sure `netlify.toml` is in the root directory and the SPA redirect is configured.

### Issue: Environment Variables Not Working
**Solution**: 
1. Check they're set in Netlify dashboard
2. Make sure they start with `VITE_` prefix
3. Rebuild the site after adding variables

### Issue: Build Fails
**Solution**:
1. Check build logs in Netlify dashboard
2. Ensure `package.json` has all dependencies
3. Try building locally first: `npm run build`

### Issue: Admin Login Not Working After Deployment
**Solution**:
1. Check browser console for errors
2. Verify localStorage is accessible (not blocked)
3. Check if credentials are correct

## 📝 Custom Domain (Optional)

1. Go to **Site settings → Domain management**
2. Click **Add custom domain**
3. Follow Netlify's instructions to configure DNS

## 🔄 Continuous Deployment

Once connected via Git:
- Every push to `main` branch auto-deploys to production
- Pull requests create deploy previews
- Rollback to previous deploys anytime via Netlify dashboard

## 📊 Monitoring

Monitor your site at:
- **Analytics**: Site settings → Analytics
- **Functions**: Functions tab (for API functions)
- **Deploy logs**: Deploys tab

## ✨ Additional Features to Enable

### Forms
Add Netlify Forms to contact forms by adding `netlify` attribute:
```html
<form netlify name="contact">
  <!-- form fields -->
</form>
```

### Identity
Enable Netlify Identity for user authentication:
- Go to Site settings → Identity
- Click "Enable Identity"

## 🎉 You're All Set!

Your DocuNexus application is now configured for Netlify deployment with:
- ✅ SPA routing support
- ✅ Security headers
- ✅ Performance optimization
- ✅ API functions ready
- ✅ Admin panel accessible
- ✅ All routes working

Happy deploying! 🚀
