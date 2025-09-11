# Deployment Instructions for Algorithm Visualizer

This document provides instructions for deploying the Algorithm Visualizer project using either GitHub Pages or Vercel.

## GitHub Pages Deployment

The project is already configured for GitHub Pages deployment. Follow these steps to deploy:

1. Make sure you have the latest code committed to your repository.

2. Run the deployment command:
   ```
   npm run deploy
   ```

3. This will build the project and push it to the `gh-pages` branch of your repository.

4. Your site will be available at: https://vivekggg.github.io/Algorithm-Visualizer/

5. If this is your first deployment, you may need to enable GitHub Pages in your repository settings:
   - Go to your repository on GitHub
   - Click on "Settings"
   - Scroll down to "GitHub Pages" section
   - Select the `gh-pages` branch as the source
   - Click "Save"

## Vercel Deployment

The project is also configured for Vercel deployment. Follow these steps:

1. Install Vercel CLI (if not already installed):
   ```
   npm install -g vercel
   ```

2. Login to Vercel:
   ```
   vercel login
   ```

3. Deploy the project:
   ```
   vercel
   ```

4. For production deployment:
   ```
   vercel --prod
   ```

5. Alternatively, you can connect your GitHub repository to Vercel for automatic deployments:
   - Go to [Vercel](https://vercel.com)
   - Sign in and click "New Project"
   - Import your GitHub repository
   - Configure the project settings (the defaults should work fine)
   - Click "Deploy"

## Environment Variables

The following environment variables are used for production builds:

- `GENERATE_SOURCEMAP=false` - Disables source map generation for smaller build size
- `REACT_APP_BASE_URL=/Algorithm-Visualizer` - Sets the base URL for GitHub Pages
- `CI=false` - Prevents the build from failing on warnings

## Notes

- The project uses HashRouter for client-side routing, which works well with both GitHub Pages and Vercel
- The build is optimized for production with source maps disabled
- For Vercel deployment, the configuration is in `vercel.json`