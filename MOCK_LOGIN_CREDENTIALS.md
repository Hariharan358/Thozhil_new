# 🔓 Mock Login - Quick Start Guide

## For Testing Recruiter Dashboard (NO ONBOARDING!)

### **Recruiter Mock Login:**
```
Email: recruiter@techsolutions.com
Password: recruiter123
```

**What happens:**
1. ✅ Login directly
2. ✅ **SKIP ALL ONBOARDING** (completely bypassed)
3. ✅ Go straight to `/dashboard/recruiter`
4. ✅ See full dashboard with mock data

---

### **Student Mock Login:**
```
Email: 231401032@rajalakshmi.edu.in
Password: admin123
```

**What happens:**
1. ✅ Login directly  
2. ✅ **SKIP ALL ONBOARDING** (completely bypassed)
3. ✅ Go straight to `/dashboard`
4. ✅ See student dashboard

---

## 📊 Mock Recruiter Dashboard Data:

- **Stats:**
  - 12 Internships Posted (+2 this week)
  - 145 Total Applications (+12%)
  - 8 Interviews Scheduled
  - 3 Offers Sent

- **Active Internships:**
  - Product Design Intern (21 applicants)
  - Frontend Developer (42 applicants)

- **Recent Applications:**
  - Arjun K. - Frontend Developer (New)
  - Sneha R. - Product Design (Shortlisted)
  - David M. - Frontend Developer (Rejected)

- **Upcoming Interviews:**
  - Rahul V. - Frontend Developer (10:00 AM)
  - Anita S. - Product Designer (2:30 PM)

---

## 🚀 How to Test:

1. **Go to login page**
2. **Enter recruiter credentials** (above)
3. **Click Login**
4. **BAM! You're in the dashboard** - No onboarding, no delays!

---

## 🔧 What Was Changed:

### ProtectedRoute Bypass:
```typescript
// Mock users skip ALL onboarding checks
const isMockUser = user.email === '231401032@rajalakshmi.edu.in' || 
                   user.email === 'recruiter@techsolutions.com';

if (isMockUser) {
    return <>{children}</>; // Direct access!
}
```

### Benefits:
- ✅ No backend needed
- ✅ No onboarding flow
- ✅ Instant access to dashboard
- ✅ Full mock data available
- ✅ Perfect for UI testing

---

**Last Updated:** 2026-02-08
