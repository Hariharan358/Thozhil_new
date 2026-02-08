# Quick Reference Card - Restructured Components

## 🎯 Common Imports

```tsx
// Layouts
import { StudentDashboardLayout, RecruiterDashboardLayout } from '@/components/layout';

// Common UI
import { LoadingState, ErrorState, ConfirmModal } from '@/components/common';

// Data
import perksData from '@/data/perksAndBenefits.json';
import similarInternships from '@/data/similarInternships.json';
```

---

## 📦 Component API Reference

### StudentDashboardLayout
Wrapper for student dashboard pages with sidebar and consistent styling.

```tsx
<StudentDashboardLayout className="optional-class">
    <YourContent />
</StudentDashboardLayout>
```

**Props:**
- `children: ReactNode` - Content to display
- `className?: string` - Optional additional CSS class

---

### RecruiterDashboardLayout
Wrapper for recruiter dashboard pages with sidebar and consistent styling.

```tsx
<RecruiterDashboardLayout className="optional-class">
    <YourContent />
</RecruiterDashboardLayout>
```

**Props:**
- `children: ReactNode` - Content to display
- `className?: string` - Optional additional CSS class

---

### LoadingState
Displays a loading spinner with customizable message and size.

```tsx
<LoadingState 
    message="Loading data..." 
    size="large" 
/>
```

**Props:**
- `message?: string` - Loading message (default: "Loading...")
- `size?: 'small' | 'medium' | 'large'` - Size variant (default: "large")

**Sizes:**
- `small` - min-h-[20vh], text-2xl icon
- `medium` - min-h-[40vh], text-3xl icon
- `large` - min-h-[60vh], text-4xl icon

---

### ErrorState
Displays an error message with icon and optional back button.

```tsx
<ErrorState 
    error="Something went wrong" 
    showBackButton={true}
    onBackClick={() => console.log('back')}
    icon="error"
/>
```

**Props:**
- `error: string` - Error message to display (required)
- `showBackButton?: boolean` - Show back button (default: true)
- `onBackClick?: () => void` - Custom back handler (default: navigate(-1))
- `icon?: string` - Material icon name (default: "warning")

**Common Icons:**
- `warning` - Yellow triangle (default)
- `error` - Red circle with X
- `cancel` - Red X
- `info` - Blue info circle

---

## 🔄 Common Patterns

### Basic Page with Loading/Error
```tsx
import { StudentDashboardLayout } from '@/components/layout';
import { LoadingState, ErrorState } from '@/components/common';

export default function MyPage() {
    const { data, loading, error } = useMyHook();

    if (loading) {
        return (
            <StudentDashboardLayout>
                <LoadingState message="Loading..." />
            </StudentDashboardLayout>
        );
    }

    if (error) {
        return (
            <StudentDashboardLayout>
                <ErrorState error={error} />
            </StudentDashboardLayout>
        );
    }

    return (
        <StudentDashboardLayout>
            <MyContent data={data} />
        </StudentDashboardLayout>
    );
}
```

---

### Page with Custom Error Handling
```tsx
export default function MyPage() {
    const { data, loading, error } = useMyHook();
    const navigate = useNavigate();

    if (error) {
        return (
            <StudentDashboardLayout>
                <ErrorState 
                    error={error}
                    icon="error"
                    onBackClick={() => navigate('/dashboard')}
                />
            </StudentDashboardLayout>
        );
    }

    // ... rest of component
}
```

---

### Page with Conditional Container
```tsx
export default function MyPage() {
    const { data, loading } = useMyHook();

    if (loading) {
        return (
            <StudentDashboardLayout>
                <LoadingState size="medium" />
            </StudentDashboardLayout>
        );
    }

    return (
        <StudentDashboardLayout>
            <div className="student-details-container">
                <MyContent data={data} />
            </div>
        </StudentDashboardLayout>
    );
}
```

---

### Using Data Files
```tsx
import similarInternships from '@/data/similarInternships.json';

export function SimilarInternshipsSection() {
    return (
        <div className="similar-internships-grid">
            {similarInternships.map((internship) => (
                <div key={internship.id} className="card">
                    <h3>{internship.title}</h3>
                    <p>{internship.company}</p>
                    <p>{internship.location}</p>
                    {internship.tags.map((tag, i) => (
                        <span key={i} className={tag.className}>
                            {tag.label}
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}
```

---

## 🎨 Styling Tips

### Adding Custom Styles to Layout
```tsx
<StudentDashboardLayout className="custom-bg-color">
    <Content />
</StudentDashboardLayout>
```

### Combining with Existing Containers
```tsx
<StudentDashboardLayout>
    <div className="student-details-container">
        <YourComponent />
    </div>
</StudentDashboardLayout>
```

---

## ⚡ Performance Tips

1. **Use layouts consistently** - They're already memoized for performance
2. **Keep data files small** - Large JSON imports affect bundle size
3. **Lazy load heavy components** - Use React.lazy() for large page components

---

## 🐛 Common Mistakes to Avoid

### ❌ Don't nest layouts
```tsx
// BAD
<StudentDashboardLayout>
    <StudentDashboardLayout>
        <Content />
    </StudentDashboardLayout>
</StudentDashboardLayout>
```

### ✅ Use one layout per page
```tsx
// GOOD
<StudentDashboardLayout>
    <Content />
</StudentDashboardLayout>
```

---

### ❌ Don't hardcode the layout structure
```tsx
// BAD
<div className="student-dashboard">
    <DashboardSidebar />
    <main>
        <Content />
    </main>
</div>
```

### ✅ Use the layout component
```tsx
// GOOD
<StudentDashboardLayout>
    <Content />
</StudentDashboardLayout>
```

---

### ❌ Don't create custom loading/error states
```tsx
// BAD
{loading && <div className="spinner">Loading...</div>}
```

### ✅ Use the shared components
```tsx
// GOOD
{loading && <LoadingState message="Loading..." />}
```

---

## 📁 File Organization

```
Your Page File                    Reusable Components
┌─────────────────────────┐      ┌──────────────────────────┐
│                         │      │                          │
│ MyPage.tsx              │──────│ StudentDashboardLayout   │
│  - Logic only           │      │  - Sidebar               │
│  - Hook calls           │      │  - Container structure   │
│  - Conditional renders  │      │  - Animations            │
│                         │      │                          │
│                         │──────│ LoadingState             │
│                         │      │  - Spinner               │
│                         │      │  - Message               │
│                         │      │  - Sizing                │
│                         │      │                          │
│                         │──────│ ErrorState               │
│                         │      │  - Error icon            │
│                         │      │  - Error message         │
│                         │      │  - Back button           │
│                         │      │                          │
└─────────────────────────┘      └──────────────────────────┘
```

---

## 🚀 Pro Tips

1. **Consistent imports** - Use index files for cleaner imports
2. **Type safety** - Let TypeScript guide you with props
3. **Component composition** - Build complex UIs from simple reusable pieces
4. **Documentation** - Refer to RESTRUCTURING_GUIDE.md for detailed info

---

## 📞 Need Help?

- **Detailed guide:** `RESTRUCTURING_GUIDE.md`
- **Visual comparison:** `BEFORE_AFTER_STRUCTURE.md`
- **Change summary:** `RESTRUCTURING_SUMMARY.md`
- **This card:** `QUICK_REFERENCE.md`
