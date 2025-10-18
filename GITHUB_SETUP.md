# GitHub Setup Guide - CodeAlpha_TechStore

## 📋 Prerequisites

1. GitHub account (create one at https://github.com if you don't have one)
2. Git installed on your computer
3. Personal Access Token (PAT) for authentication

## 🔑 Step 1: Create Personal Access Token

1. Go to GitHub Settings: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: `CodeAlpha_TechStore_Token`
4. Select scopes:
   - ✅ repo (full control of private repositories)
   - ✅ workflow (update GitHub Action workflows)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)

## 📦 Step 2: Create Repository on GitHub

1. Go to https://github.com/new
2. Fill in the details:
   - **Repository name**: `CodeAlpha_TechStore`
   - **Description**: Full-fledged e-commerce website with responsive design, user authentication, shopping cart, and order management
   - **Visibility**: Public (or Private if you prefer)
   - **Initialize repository**: Leave unchecked (we already have local repo)
3. Click "Create repository"

## 🚀 Step 3: Push Code to GitHub

Open PowerShell in the project directory and run:

```powershell
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/CodeAlpha_TechStore.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

When prompted for authentication:
- **Username**: Your GitHub username
- **Password**: Paste the Personal Access Token you created

## ✅ Verification

After pushing, verify on GitHub:
1. Go to https://github.com/YOUR_USERNAME/CodeAlpha_TechStore
2. You should see all your files and folders
3. Check the commit history

## 📝 Additional Setup (Optional)

### Add README Badge
Add this to your README.md for a nice badge:

```markdown
[![GitHub](https://img.shields.io/badge/GitHub-CodeAlpha_TechStore-blue?logo=github)](https://github.com/YOUR_USERNAME/CodeAlpha_TechStore)
```

### Enable GitHub Pages (Optional)
To host the frontend on GitHub Pages:

1. Go to repository Settings → Pages
2. Select "Deploy from a branch"
3. Choose "main" branch and "/root" folder
4. Your site will be available at: `https://YOUR_USERNAME.github.io/CodeAlpha_TechStore/frontend/`

### Add Topics
Go to repository Settings → Topics and add:
- ecommerce
- nodejs
- express
- sqlite
- responsive-design
- shopping-cart

## 🔄 Future Updates

To push future changes:

```powershell
git add .
git commit -m "Your commit message"
git push origin main
```

## 🆘 Troubleshooting

### "fatal: remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/CodeAlpha_TechStore.git
```

### "Authentication failed"
- Make sure you're using the Personal Access Token, not your password
- Token should have `repo` scope enabled

### "Permission denied (publickey)"
- You may need to set up SSH keys instead
- Or use HTTPS with Personal Access Token (recommended)

## 📚 Resources

- GitHub Docs: https://docs.github.com
- Git Basics: https://git-scm.com/book/en/v2
- Personal Access Tokens: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token

## ✨ You're All Set!

Your code is now on GitHub! Share the repository link with others:
```
https://github.com/YOUR_USERNAME/CodeAlpha_TechStore
```

Happy coding! 🎉

