# How to Add Your Project to GitHub

Step-by-step guide to push your Sign Language Translator to GitHub.

---

## Part 1: Install Git (If Not Already Installed)

### Check if Git is Installed:
1. Open **PowerShell**
2. Type: `git --version`
3. If you see a version number (like `git version 2.x.x`), you're good! Skip to Part 2.
4. If you see an error, continue below.

### Install Git:
1. Go to: https://git-scm.com/download/win
2. Download the **64-bit Git for Windows Setup**
3. Run the installer:
   - Click "Next" through all screens
   - **Default options are fine** - just keep clicking "Next"
   - Click "Install"
4. **Restart PowerShell** after installation completes
5. Verify: Type `git --version` again - should work now!

---

## Part 2: Configure Git (First Time Only)

Tell Git who you are:

1. Open **PowerShell**
2. Run these commands (replace with YOUR info):
   ```powershell
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```
   
   Example:
   ```powershell
   git config --global user.name "John Doe"
   git config --global user.email "john@example.com"
   ```

---

## Part 3: Initialize Git in Your Project

1. Open **PowerShell**
2. Navigate to your project:
   ```powershell
   cd "F:\Expo Project"
   ```
3. Initialize Git:
   ```powershell
   git init
   ```
   You should see: `Initialized empty Git repository in F:/Expo Project/.git`

---

## Part 4: Add Files to Git

1. Add all files (the `.gitignore` will automatically exclude `node_modules` and other unnecessary files):
   ```powershell
   git add .
   ```
2. Check what will be committed:
   ```powershell
   git status
   ```
   You should see a list of files ready to be committed.

3. Make your first commit:
   ```powershell
   git commit -m "Initial commit: Sign Language Translator app"
   ```

---

## Part 5: Create GitHub Repository

1. Go to: https://github.com
2. Sign in (or create an account if you don't have one)
3. Click the **"+" icon** in the top-right corner
4. Select **"New repository"**
5. Fill in:
   - **Repository name:** `sign-language-translator` (or whatever you want)
   - **Description:** "3D Sign Language Translator built with Expo and React Native"
   - **Visibility:** Choose **Public** (anyone can see) or **Private** (only you)
   - **DO NOT** check "Initialize with README" (we already have files)
   - **DO NOT** add .gitignore (we already have one)
   - **DO NOT** add a license yet
6. Click **"Create repository"**

---

## Part 6: Connect Your Local Project to GitHub

After creating the repository, GitHub will show you instructions. Follow these:

1. On the GitHub page, you'll see a section called **"…or push an existing repository from the command line"**
2. Copy the commands shown (they'll look like this, but with YOUR username):
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/sign-language-translator.git
   git branch -M main
   git push -u origin main
   ```
3. **Paste these commands one by one** into your PowerShell (in `F:\Expo Project` folder)

---

## Part 7: Push to GitHub

Run the commands from Step 6. When you run `git push`:

1. **First time:** GitHub will ask you to sign in
   - It might open a browser window
   - Sign in to GitHub
   - Authorize the connection
   
2. If it asks for credentials:
   - **Username:** Your GitHub username
   - **Password:** Use a **Personal Access Token** (see below)

3. Wait for upload to complete - you'll see progress messages

4. **Refresh your GitHub page** - all your files should now be there! 🎉

---

## ⚠️ Important: Personal Access Token (For Password)

GitHub doesn't accept regular passwords anymore. You need a **Personal Access Token**:

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: "Sign Language Translator"
4. Select scopes: Check **"repo"** (gives full repository access)
5. Click **"Generate token"** at the bottom
6. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
7. When Git asks for password, paste this token instead

**Save the token somewhere safe!** You'll need it for future pushes.

---

## Part 8: Verify Everything Worked

1. Go to your GitHub repository page
2. You should see:
   - ✅ `App.js`
   - ✅ `package.json`
   - ✅ `assets/` folder
   - ✅ All your other project files
   - ✅ `.gitignore` (but you won't see `node_modules/` - that's correct!)

---

## Common Issues & Solutions

### Issue: "git is not recognized"
**Solution:** Git isn't installed or PowerShell needs restart
- Install Git from Part 1
- **Close and reopen PowerShell** after installation

### Issue: "fatal: not a git repository"
**Solution:** You're not in the right folder
- Make sure you're in `F:\Expo Project`
- Run `git init` first

### Issue: "remote origin already exists"
**Solution:** You already added the remote
- Run: `git remote remove origin`
- Then add it again with the correct URL

### Issue: "authentication failed"
**Solution:** Use Personal Access Token instead of password
- See Part 7 above for creating a token
- Use the token as your password

### Issue: Files not showing on GitHub
**Solution:** Make sure you committed and pushed
- Run: `git status` - should say "nothing to commit, working tree clean"
- Run: `git log` - should show your commit
- Run: `git push` again

---

## Future Updates: How to Push Changes

After you make changes to your code:

1. **Add changed files:**
   ```powershell
   git add .
   ```

2. **Commit with a message:**
   ```powershell
   git commit -m "Description of what you changed"
   ```
   Example: `git commit -m "Added finger-spelling support"`

3. **Push to GitHub:**
   ```powershell
   git push
   ```

That's it! Your changes will appear on GitHub.

---

## Quick Reference Commands

```powershell
# Check status
git status

# Add all files
git add .

# Commit changes
git commit -m "Your message here"

# Push to GitHub
git push

# See commit history
git log

# See what files changed
git diff
```

---

## 🎉 You're Done!

Your project is now on GitHub! You can:
- Share the link with others
- Access it from any computer
- Collaborate with others
- Show it in your portfolio

**Your repository URL will be:**
`https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
