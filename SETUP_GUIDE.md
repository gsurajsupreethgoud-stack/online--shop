# 🚀 Getting Started Guide

## Step 1: Open the Project in VS Code

1. Open VS Code
2. Go to File → Open Folder
3. Navigate to: `C:\Users\SURAJ\OneDrive\Documents\awt project`
4. Click "Select Folder"

## Step 2: Install Dependencies

1. Open the terminal in VS Code (Ctrl + `)
2. Run the following command:
   ```bash
   npm install
   ```
   
   This will install all required packages listed in package.json:
   - React and React Router
   - Redux Toolkit for state management
   - Tailwind CSS for styling
   - React Icons for beautiful icons
   - Vite for fast development

**Note**: Installation may take 2-5 minutes depending on your internet speed.

## Step 3: Start the Development Server

After installation completes, run:
```bash
npm run dev
```

You should see output like:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  Press q to quit
```

## Step 4: Open in Browser

The app will automatically open in your default browser, or manually visit:
```
http://localhost:5173/
```

## 🎯 What to Test First

### 1. Browse Products
- Scroll through the product catalog
- See the beautiful product cards with images and prices

### 2. Try Filters
- Use the "Filters" button (mobile) or left sidebar (desktop)
- Filter by category, price range, or rating
- Use the search bar to find specific products

### 3. Add to Cart
- Click "Add to Cart" on any product
- See the cart count update in the navbar
- Try adding multiple quantities

### 4. View Cart
- Click the shopping cart icon in navbar
- See your items with total price
- Try the promo code: **SAVE10** (10% discount)

### 5. Checkout
- Click "Proceed to Checkout"
- Fill in your details (any info works for demo)
- Select payment method
- Place order to see confirmation

### 6. User Account
- Click "Account" in navbar
- Try Login: Use any email/password
- View your profile after login
- See order history

### 7. Product Details
- Click on any product card
- View detailed information
- See similar products
- Try adding with different quantities

## 📱 Test Responsiveness

The app is fully responsive! Try these:

1. **Desktop**: View at full width
2. **Tablet**: Resize browser to 768px width
3. **Mobile**: Use DevTools (F12) and toggle device toolbar

## 🛠️ Development Tips

### Hot Module Replacement (HMR)
- Edit any file and save (Ctrl + S)
- Changes appear instantly in browser without refresh!

### Redux DevTools
- Install "Redux DevTools" browser extension
- See real-time state changes in your store

### Open DevTools
- Press F12 in browser
- Check Console for errors
- Use Network tab to see any API requests

## 📂 Project Files Overview

### Key Folders:
- **src/components/**: Reusable UI components
- **src/pages/**: Full page components
- **src/store/**: Redux state management
- **public/**: Static assets

### Configuration Files:
- `vite.config.js`: Vite configuration
- `tailwind.config.js`: Tailwind CSS customization
- `package.json`: Project dependencies and scripts
- `postcss.config.js`: CSS post-processing

## ⚙️ Troubleshooting

### Issue: "npm: command not found"
**Solution**: Node.js is not installed. Download from nodejs.org

### Issue: Port 5173 already in use
**Solution**: Kill the process or change port in `vite.config.js`

### Issue: Blank page in browser
**Solution**: 
1. Check browser console (F12) for errors
2. Clear browser cache (Ctrl + Shift + Delete)
3. Restart dev server (Ctrl + C in terminal, then `npm run dev`)

### Issue: Dependencies not installing
**Solution**: 
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

## 🚀 Next Steps

### For Development:
1. Explore the codebase in VS Code
2. Make changes to files and see them live
3. Learn Redux by modifying state management
4. Customize colors and styles

### For Production:
```bash
npm run build
```
This creates optimized files in the `dist` folder ready to deploy!

## 📚 Learning Resources

### Inside This Project:
- Vite: Modern, fast build tool
- React: Component-based UI
- Redux Toolkit: State management
- Tailwind CSS: Utility-first styling
- React Router: Client-side navigation

### Useful Documentation:
- React Docs: https://react.dev
- Redux Toolkit: https://redux-toolkit.js.org
- Tailwind CSS: https://tailwindcss.com
- Vite: https://vitejs.dev

## 💬 Need Help?

If something isn't working:
1. Check the README.md file
2. Look at the error message carefully
3. Google the specific error
4. Check GitHub issues if it's a known problem
5. Ask Claude Copilot for help!

---

**You're all set! Happy coding! 🎉**
