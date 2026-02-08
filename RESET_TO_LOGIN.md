# 🚀 Quick Reset Instructions

If you see the onboarding page when you don't want to:

## Option 1: Clear Browser Storage (Recommended)
1. Open browser DevTools (F12)
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Click **Local Storage** → `http://localhost:5173`
4. Click **Clear All** or delete the `user` key
5. Refresh the page
6. You'll see the **login page**!

## Option 2: Use Incognito/Private Window
- Open an incognito/private browser window
- Go to `http://localhost:5173`
- You'll start fresh at the **login page**

## Option 3: Logout (If you can access the dashboard)
- Click logout button in the dashboard
- This will clear localStorage and redirect to login

---

## After Clearing:

1. Go to `http://localhost:5173/` 
2. You'll be redirected to `/login`
3. Login with mock credentials:
   - **Recruiter:** `recruiter@techsolutions.com` / `recruiter123`
   - **Student:** `231401032@rajalakshmi.edu.in` / `admin123`
4. Go **straight to dashboard** (no onboarding!)

---

## Now Fixed:
✅ Mock users skip onboarding completely  
✅ Default route is `/login`  
✅ Authenticated mock users go to `/dashboard`

**Last Updated:** 2026-02-08
