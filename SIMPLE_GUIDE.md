# 🎯 DEPLOY YOUR WEBSITE - FOR ABSOLUTE BEGINNERS

**No coding knowledge needed! Just follow these steps exactly.**

---

## 📱 WHAT YOU'LL DO (Simple Overview)

1. Download and install some free tools on your computer
2. Upload your website files to the internet
3. Your website goes live!

**Time needed:** About 1 hour (most of it is just waiting for downloads)

---

## STEP 1: DOWNLOAD YOUR WEBSITE FILES (5 minutes)

### What to do:
1. Look at this chat window
2. You'll see a blue download button that says **"hush-wellness.zip"**
3. Click it
4. The file will download to your Downloads folder
5. Find the file in your Downloads folder
6. **Right-click** on "hush-wellness.zip"
7. Click **"Extract All"** (Windows) or just **double-click** it (Mac)
8. You now have a folder called **"hush-wellness"**
9. **Move this folder to your Desktop** so it's easy to find

✅ **Done!** Your website files are on your computer

---

## STEP 2: CREATE A NETLIFY ACCOUNT (5 minutes)

**What is Netlify?** Think of it like AirBnB but for websites. They'll host your website for free.

### What to do:
1. Open your web browser (Chrome, Safari, Firefox - any will work)
2. Go to: **www.netlify.com**
3. Click the big **"Sign up"** button (top right corner)
4. You'll see options to sign up - choose **"Sign up with email"**
5. Type in your email address
6. Create a password
7. Click **"Sign up"**
8. Check your email inbox
9. Find the email from Netlify
10. Click the **"Verify email"** button in the email
11. You're now logged into Netlify!

✅ **Done!** You have a Netlify account

---

## STEP 3: UPLOAD YOUR WEBSITE TO NETLIFY (10 minutes)

This is where your website goes live!

### What to do:

1. **You should be logged into Netlify** (from Step 2)
2. You'll see a page that says **"Add new site"** or **"Sites"**
3. Look for a section that says **"Want to deploy a new site without connecting to Git?"**
4. Under it, you'll see a **big dotted box** that says **"Drag and drop your site output folder here"**

5. **Now do this:**
   - Open a new window showing your Desktop
   - Find the **"hush-wellness"** folder you extracted in Step 1
   - **Double-click** to open it
   - You'll see lots of folders and files inside
   - **IMPORTANT:** You need to open it one more time
   - Look for a folder called **"out"** (you might need to create it - see below)

6. **WAIT!** Before dragging, we need to create the "out" folder first. Let's do Step 4 first, then come back here.

**Skip to Step 4 now, then come back here!**

---

## STEP 4: PREPARE YOUR WEBSITE FILES (15 minutes)

**What we're doing:** We need to prepare your website files for the internet. Think of it like packing a suitcase before a trip.

### Part A: Install Node.js (This is a free tool that prepares websites)

**For Windows:**
1. Go to: **www.nodejs.org**
2. You'll see two big green buttons
3. Click the **left button** (it says LTS - recommended)
4. A file will download
5. Go to your Downloads folder
6. **Double-click** the file you just downloaded
7. Click **"Next"** on every screen
8. Click **"Install"**
9. Wait for it to finish (2-3 minutes)
10. Click **"Finish"**

**For Mac:**
1. Go to: **www.nodejs.org**
2. Click the **left green button** (LTS)
3. A file will download
4. Go to your Downloads folder
5. **Double-click** the downloaded file
6. Follow the installation screens
7. Click **"Continue"** and **"Install"**
8. Type your Mac password if asked
9. Wait for it to finish
10. Click **"Close"**

✅ **Done!** Node.js is installed

---

### Part B: Prepare Your Website

**For Windows:**

1. Press the **Windows key** on your keyboard (bottom left, has Windows logo)
2. Type: **cmd**
3. You'll see **"Command Prompt"** appear
4. Click on it - a black window opens
5. **Type this exactly:** `cd Desktop\hush-wellness` then press **Enter**
6. **Type this exactly:** `npm install` then press **Enter**
7. **Wait 3-5 minutes** - you'll see lots of text scrolling. This is normal!
8. When it stops and you see a new line with `>`, type: `npm run build`
9. Press **Enter**
10. **Wait 2-3 minutes** - more scrolling text
11. When done, type: `exit` and press **Enter**
12. Close the black window

**For Mac:**

1. Press **Command + Space** (⌘ + Space bar)
2. Type: **terminal**
3. Press **Enter** - a white window opens
4. **Type this exactly:** `cd Desktop/hush-wellness` then press **Enter**
5. **Type this exactly:** `npm install` then press **Enter**
6. **Wait 3-5 minutes** - you'll see lots of text. This is normal!
7. When it stops, type: `npm run build`
8. Press **Enter**
9. **Wait 2-3 minutes**
10. When done, type: `exit` and press **Enter**
11. Close the window

✅ **Done!** Your website is prepared. You now have a folder called **"out"** inside hush-wellness!

---

## STEP 5: UPLOAD TO NETLIFY (Continued from Step 3)

Now let's upload!

### What to do:

1. Go back to your Netlify page (in your browser)
2. You should see the **big dotted box** for drag and drop
3. Open a new window and go to your Desktop
4. Open the **"hush-wellness"** folder
5. You should now see a folder called **"out"** (we just created this in Step 4!)
6. **Drag the "out" folder** into the dotted box on Netlify

7. **Let go!**
8. You'll see a loading bar
9. Wait 1-2 minutes
10. **Your website is live!** 🎉

You'll see a weird URL like: `random-name-12345.netlify.app`

✅ **Done!** Your website is on the internet!

---

## STEP 6: MAKE YOUR WEBSITE ADDRESS PRETTIER (5 minutes)

Right now your website has a random name. Let's change it!

### What to do:

1. On the Netlify page, click **"Site settings"** (near the top)
2. Under "Site information" you'll see **"Site name"**
3. Click **"Change site name"**
4. Type: **hushwellness** (or whatever you prefer)
5. Click **"Save"**

✅ **Done!** Your website is now at: **hushwellness.netlify.app**

---

## STEP 7: ADD YOUR PAYMENT INFORMATION (10 minutes)

**What we're doing:** Telling your website how to accept payments.

### Part A: Get Your Paystack Key

1. Go to: **www.paystack.com**
2. Click **"Get Started"** or **"Sign Up"**
3. Fill in your information
4. Verify your email
5. Log into Paystack
6. On the left side, click **"Settings"**
7. Click **"API Keys & Webhooks"**
8. You'll see **"Test Public Key"**
9. Click the **copy icon** next to it
10. The key is now copied! (It looks like: pk_test_xxxxx)

### Part B: Add It to Netlify

1. Go back to Netlify (in your browser)
2. Click **"Site settings"** (if you're not there already)
3. On the left menu, click **"Environment variables"**
4. Click the big **"Add a variable"** button
5. Click **"Add a single variable"**

**Now add THREE variables (do this 3 times):**

**FIRST VARIABLE:**
- In "Key" box, type: `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
- In "Value" box, paste the key you copied from Paystack
- Click **"Create variable"**

**SECOND VARIABLE:**
- Click **"Add a variable"** again
- In "Key" box, type: `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
- In "Value" box, type: `https://formspree.io/f/mbdlwvww`
- Click **"Create variable"**

**THIRD VARIABLE:**
- Click **"Add a variable"** again
- In "Key" box, type: `NEXT_PUBLIC_SITE_URL`
- In "Value" box, type: `https://hushwellness.netlify.app`
- Click **"Create variable"**

✅ **Done!** Your payment info is set up

---

## STEP 8: RESTART YOUR WEBSITE (2 minutes)

**What we're doing:** Turning it off and on again so the payment info works.

### What to do:

1. At the top of Netlify, click **"Deploys"**
2. Click **"Trigger deploy"** (it's a button)
3. Click **"Deploy site"**
4. Wait 2-3 minutes
5. When the loading stops, your website is ready!

✅ **Done!** Everything works!

---

## 🎉 YOUR WEBSITE IS LIVE!

### Your website address is: **hushwellness.netlify.app**

### Test it:
1. Open your browser
2. Go to: **hushwellness.netlify.app**
3. Click around
4. Add a product to cart
5. Try checkout (use this fake card to test):
   - Card: **4084 0840 8408 4081**
   - CVV: **408**
   - Expiry: **12/25**
   - PIN: **0000**
   - OTP: **123456**

---

## 📝 WHAT TO DO NEXT

### Change Test Mode to Real Payments (When Ready)

1. Complete your Paystack business verification
2. Get your **Live Public Key** from Paystack
3. Go to Netlify → Site settings → Environment variables
4. Find `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
5. Click **"Options"** → **"Edit"**
6. Replace the test key with your live key
7. Click **"Save"**
8. Go to **"Deploys"** → **"Trigger deploy"** → **"Deploy site"**

Now you can accept real payments!

---

## 🆘 NEED HELP?

**If something doesn't work:**

1. **Website won't load?**
   - Wait 5 minutes and try again
   - Clear your browser cache (Google: "clear cache" + your browser name)

2. **Payment doesn't work?**
   - Check you copied the Paystack key correctly
   - Make sure you added all THREE variables in Step 7

3. **Still stuck?**
   - Message: **@lordstaxx** on Telegram
   - Include: What step you're on and what error you see

---

## 🎯 SUMMARY OF WHAT YOU DID

✅ Downloaded your website files
✅ Created a Netlify account  
✅ Installed Node.js (a free tool)
✅ Prepared your website
✅ Uploaded to Netlify
✅ Changed your website name
✅ Added payment information
✅ Website is LIVE!

**You built and launched a website without coding!** 🚀

---

## 📞 CONTACTS TO UPDATE

Before customers use your site, update these:

1. **Email addresses** - Replace "hello@hushwellness.co.ke" with your real email
2. **Telegram handle** - Currently set to @lordstaxx
3. **Phone number** - Add your WhatsApp/phone

To change these, you'll need to edit the files and re-upload. Message @lordstaxx on Telegram and I can help you with this part!

---

**Congratulations! Your business is online!** 🎊
