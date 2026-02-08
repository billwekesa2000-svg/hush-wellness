# 🚀 NETLIFY DEPLOYMENT GUIDE - STEP BY STEP

This guide will walk you through deploying your Hush Wellness website to Netlify, even if you've never done this before.

## 📋 What You'll Need

- ✅ Your project files (the `hush-wellness` folder)
- ✅ A computer with internet
- ✅ 30-45 minutes of time
- ✅ A Paystack account (for payments)
- ✅ An email address

---

## STEP 1: Install Node.js (5 minutes)

### For Windows:
1. Go to: https://nodejs.org/
2. Click the green "LTS" button (Recommended for Most Users)
3. Run the downloaded installer
4. Click "Next" through all steps
5. Click "Install"
6. Wait for installation to complete
7. Click "Finish"

### For Mac:
1. Go to: https://nodejs.org/
2. Click the green "LTS" button
3. Open the downloaded file
4. Follow the installation wizard
5. Enter your password when prompted

### Verify Installation:
1. Open Terminal (Mac) or Command Prompt (Windows)
2. Type: `node --version`
3. Press Enter
4. You should see something like: `v20.11.0`

---

## STEP 2: Prepare Your Project (10 minutes)

### 2.1 Open Terminal in Your Project

**For Windows:**
1. Open File Explorer
2. Navigate to your `hush-wellness` folder
3. Click in the address bar at the top
4. Type `cmd` and press Enter
5. A black command window will open

**For Mac:**
1. Open Finder
2. Navigate to your `hush-wellness` folder
3. Right-click the folder
4. Hold Option key
5. Click "Copy 'hush-wellness' as Pathname"
6. Open Terminal
7. Type `cd ` (with a space after cd)
8. Paste the path (Cmd + V)
9. Press Enter

### 2.2 Install Dependencies

In your terminal, type:
```bash
npm install
```

Press Enter and wait. This will take 2-5 minutes. You'll see lots of text - this is normal!

### 2.3 Test Your Website Locally

Type:
```bash
npm run dev
```

Press Enter. Wait until you see:
```
ready - started server on 0.0.0.0:3000
```

Open your browser and go to: `http://localhost:3000`

Your website should load! Look around, click things, make sure it works.

Press `Ctrl + C` in the terminal to stop the server when done.

---

## STEP 3: Create GitHub Account (5 minutes)

### 3.1 Sign Up
1. Go to: https://github.com
2. Click "Sign up"
3. Enter your email address
4. Click "Continue"
5. Create a password
6. Click "Continue"
7. Choose a username (lowercase, no spaces)
8. Click "Continue"
9. Complete the verification puzzle
10. Click "Create account"
11. Check your email for verification code
12. Enter the code
13. Click "Continue"

### 3.2 Skip Extra Steps
- Click "Skip personalization" at the bottom
- You'll see your GitHub dashboard

---

## STEP 4: Install GitHub Desktop (10 minutes)

### 4.1 Download and Install

**For Windows:**
1. Go to: https://desktop.github.com
2. Click "Download for Windows"
3. Run the installer
4. It will install automatically
5. GitHub Desktop will open

**For Mac:**
1. Go to: https://desktop.github.com
2. Click "Download for macOS"
3. Open the downloaded file
4. Drag GitHub Desktop to Applications
5. Open GitHub Desktop from Applications

### 4.2 Sign In
1. GitHub Desktop will ask you to sign in
2. Click "Sign in to GitHub.com"
3. Your browser will open
4. Click "Authorize desktop"
5. Return to GitHub Desktop

### 4.3 Configure Git
1. Enter your name
2. Enter your email
3. Click "Finish"

---

## STEP 5: Upload Project to GitHub (5 minutes)

### 5.1 Add Your Repository
1. In GitHub Desktop, click "File" → "Add Local Repository"
2. Click "Choose..."
3. Find and select your `hush-wellness` folder
4. Click "Add Repository"

### 5.2 If You See "This directory does not appear to be a Git repository"
1. Click "Create a repository"
2. Name: `hush-wellness`
3. Description: `Hush Wellness Ecommerce Website`
4. ✅ Check "Initialize this repository with a README"
5. Git Ignore: `Node`
6. License: `None`
7. Click "Create Repository"

### 5.3 Publish to GitHub
1. Click "Publish repository" (big blue button)
2. Uncheck "Keep this code private" (unless you want it private)
3. Click "Publish repository"
4. Wait for upload (1-2 minutes)

---

## STEP 6: Get Paystack API Keys (5 minutes)

### 6.1 Sign Up for Paystack
1. Go to: https://paystack.com
2. Click "Get Started"
3. Enter business name: `Hush Wellness`
4. Enter your email
5. Create a password
6. Click "Get Started"
7. Verify your email

### 6.2 Get Your Test Keys
1. Log in to Paystack Dashboard
2. Click "Settings" in the left menu
3. Click "API Keys & Webhooks"
4. Under "Test Keys" section
5. Copy "Test Public Key" (starts with `pk_test_`)
6. Save this somewhere safe (Notepad)

**IMPORTANT:** DO NOT share your Secret Key with anyone or put it in your code!

---

## STEP 7: Create Netlify Account (5 minutes)

### 7.1 Sign Up
1. Go to: https://www.netlify.com
2. Click "Sign up"
3. Click "Sign up with GitHub"
4. Click "Authorize netlify"
5. You're now logged in to Netlify!

---

## STEP 8: Deploy Your Website (10 minutes)

### 8.1 Import Your Repository
1. Click "Add new site"
2. Click "Import an existing project"
3. Click "Deploy with GitHub"
4. You may need to authorize again - click "Authorize"
5. Find "hush-wellness" in the list
6. Click on it

### 8.2 Configure Build Settings

**Build Settings:**
- Branch: `main` (or `master`)
- Build command: `npm run build`
- Publish directory: `out`

Click "Show advanced"

### 8.3 Add Environment Variables

Click "New variable" and add these THREE variables:

**Variable 1:**
- Key: `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
- Value: [Paste your Paystack test public key here]
- Click "Add"

**Variable 2:**
- Key: `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
- Value: `https://formspree.io/f/mbdlwvww`
- Click "Add"

**Variable 3:**
- Key: `NEXT_PUBLIC_SITE_URL`
- Value: `https://your-site.netlify.app` (we'll update this later)
- Click "Add"

### 8.4 Deploy!
1. Click "Deploy hush-wellness"
2. Wait 3-5 minutes
3. You'll see the build progress
4. When done, you'll see "Your site is live"
5. Click on the URL (looks like: `random-name-12345.netlify.app`)
6. YOUR WEBSITE IS LIVE! 🎉

---

## STEP 9: Customize Your Site (5 minutes)

### 9.1 Change Site Name
1. Go back to Netlify dashboard
2. Click "Site settings"
3. Under "Site information", click "Change site name"
4. Enter: `hushwellness` (or your preferred name)
5. Click "Save"
6. Your new URL: `hushwellness.netlify.app`

### 9.2 Update Environment Variable
1. Click "Site settings"
2. Click "Environment variables" in left menu
3. Click on `NEXT_PUBLIC_SITE_URL`
4. Click "Options" → "Edit"
5. Change value to: `https://hushwellness.netlify.app`
6. Click "Save"

### 9.3 Redeploy
1. Click "Deploys" at the top
2. Click "Trigger deploy"
3. Click "Deploy site"
4. Wait 2-3 minutes
5. Done!

---

## STEP 10: Test Your Live Website (10 minutes)

### 10.1 Basic Testing

Visit your website at: `https://hushwellness.netlify.app`

Test these things:

✅ **Navigation:**
- Click all menu items
- Make sure all pages load

✅ **Shopping:**
- Click "Shop"
- Click on a product
- Add to cart
- View cart
- Update quantity

✅ **Checkout:**
- Go to checkout
- Fill in details
- Click "Pay Securely with Paystack"
- Use test card:
  - Card: 4084 0840 8408 4081
  - CVV: 408
  - Expiry: 12/25
  - PIN: 0000
  - OTP: 123456

✅ **Contact Form:**
- Go to Contact page
- Fill in form
- Submit
- Check your email

✅ **Mobile:**
- Open on your phone
- Test everything works

✅ **Telegram Button:**
- Click floating button bottom-right
- Should open Telegram

---

## STEP 11: Going Live with Real Payments (When Ready)

### 11.1 Complete Paystack Verification
1. Log in to Paystack
2. Submit business documents
3. Wait for approval (1-3 days)

### 11.2 Get Live Keys
1. Go to Settings → API Keys
2. Copy "Live Public Key" (starts with `pk_live_`)

### 11.3 Update Netlify
1. Go to Netlify → Site settings
2. Go to Environment variables
3. Edit `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
4. Replace test key with live key
5. Save
6. Trigger new deploy

---

## 🎉 CONGRATULATIONS!

Your website is now live! Here's what you have:

✅ A fully functional ecommerce website
✅ Secure payment processing via Paystack
✅ Automatic HTTPS (secure connection)
✅ Fast, reliable hosting on Netlify
✅ Automatic deployments when you update

---

## 📱 Sharing Your Website

You can now share your website:
- Direct link: `https://hushwellness.netlify.app`
- On social media
- Via WhatsApp/Telegram
- In marketing materials

---

## 🔄 Making Changes

### To Update Content:

**Method 1: Edit on GitHub**
1. Go to: github.com
2. Find your repository
3. Click on file you want to edit
4. Click pencil icon
5. Make changes
6. Click "Commit changes"
7. Netlify auto-deploys (2-3 minutes)

**Method 2: Edit Locally**
1. Make changes in your local files
2. Open GitHub Desktop
3. See your changes listed
4. Add summary of changes
5. Click "Commit to main"
6. Click "Push origin"
7. Netlify auto-deploys

---

## 🐛 Common Issues & Solutions

### Issue: "Build failed"
**Solution:**
- Check Netlify build log for error
- Usually missing environment variable
- Check all 3 variables are set correctly

### Issue: "Payment not working"
**Solution:**
- Verify Paystack public key
- Check browser console (F12) for errors
- Make sure you're using test card correctly

### Issue: "Images not loading"
**Solution:**
- Wait a few minutes after deploy
- Clear browser cache (Ctrl + Shift + R)
- Check image URLs in code

### Issue: "Contact form not working"
**Solution:**
- Check Formspree endpoint is correct
- Check spam folder for emails
- Verify form is submitted successfully

---

## 🆘 Need Help?

If you get stuck:

1. **Check the error message** - Read it carefully
2. **Google it** - Copy/paste error into Google
3. **Check Netlify logs** - Deploy details show exact error
4. **Contact support** - Telegram: @lordstaxx

---

## 📚 Additional Resources

- Netlify Docs: https://docs.netlify.com
- Next.js Docs: https://nextjs.org/docs
- Paystack Docs: https://paystack.com/docs
- GitHub Help: https://docs.github.com

---

## ✅ Final Checklist

Before launching to customers:

- [ ] Tested all pages
- [ ] Tested checkout with test card
- [ ] Tested contact form
- [ ] Checked mobile responsiveness
- [ ] Updated all contact info
- [ ] Replaced test Paystack key with live key
- [ ] Set up custom domain (optional)
- [ ] Added Google Analytics (optional)
- [ ] Tested on different browsers
- [ ] Checked all links work
- [ ] Reviewed all product info
- [ ] Set up email notifications
- [ ] Tested Telegram button

---

## 🎯 Next Steps

1. **Marketing:**
   - Share on social media
   - Create Instagram business page
   - Set up Facebook page
   - Start WhatsApp marketing

2. **Analytics:**
   - Add Google Analytics
   - Track conversions
   - Monitor traffic

3. **SEO:**
   - Submit to Google Search Console
   - Optimize meta descriptions
   - Build backlinks

4. **Growth:**
   - Collect customer emails
   - Send newsletters
   - Run promotions
   - Get reviews

---

**You did it! Your professional ecommerce website is live!** 🚀

Questions? Contact: @lordstaxx on Telegram
