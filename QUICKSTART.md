# ⚡ QUICK START GUIDE

Get your Hush Wellness website running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- Terminal/Command Prompt access

## Installation

1. **Open terminal in the project folder**
   ```bash
   cd hush-wellness
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Add your Paystack public key
   - Formspree endpoint is pre-configured

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Go to: http://localhost:3000
   - Your website is running!

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `out` folder.

## Deploy to Netlify

See `NETLIFY_DEPLOYMENT_GUIDE.md` for complete step-by-step instructions.

**Quick Deploy:**
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set environment variables in Netlify
4. Deploy!

## Need Help?

- **Full Documentation**: See `README.md`
- **Deployment Guide**: See `NETLIFY_DEPLOYMENT_GUIDE.md`
- **Support**: Telegram @lordstaxx

## Testing Payments

Use these Paystack test cards:

**Successful Payment:**
- Card: 4084 0840 8408 4081
- CVV: 408
- Expiry: Any future date
- PIN: 0000
- OTP: 123456

**Failed Payment:**
- Card: 4084 0840 8408 4081
- CVV: 408
- Expiry: Any future date
- PIN: 1111

## Important Files

- `/data/products.ts` - Edit products here
- `/components/` - Reusable UI components
- `/pages/` - All website pages
- `/styles/globals.css` - Global styles
- `tailwind.config.js` - Design system colors

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Check code quality
```

## Project Structure

```
hush-wellness/
├── components/          # React components
├── data/               # Product data
├── pages/              # Next.js pages
├── public/             # Static files
├── store/              # State management
├── styles/             # CSS files
├── .env.local          # Environment variables
└── package.json        # Dependencies
```

## Next Steps

1. ✅ Test website locally
2. ✅ Customize products in `/data/products.ts`
3. ✅ Update contact information
4. ✅ Deploy to Netlify
5. ✅ Set up Paystack live keys
6. ✅ Launch!

**Ready to deploy? Follow the complete guide in `NETLIFY_DEPLOYMENT_GUIDE.md`**
