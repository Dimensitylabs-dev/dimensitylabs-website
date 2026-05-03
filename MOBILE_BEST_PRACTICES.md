# Mobile-First Development Best Practices

## Quick Reference Guide for Dimensity Labs

### Touch Target Standards
Always ensure interactive elements are at least **44x44px** on mobile:

```tsx
// ❌ WRONG - Too small on mobile
<button className="p-2">Menu</button>

// ✅ CORRECT - Responsive sizing
<button className="p-3 md:p-2">Menu</button>
<button className="h-10 md:h-9">Click me</button>
```

### Typography Responsive Sizing
Text should be larger on mobile for readability:

```tsx
// ❌ WRONG - Same size everywhere
<h1 className="text-2xl">Headline</h1>
<p className="text-sm">Body text</p>

// ✅ CORRECT - Responsive sizing
<h1 className="text-xl md:text-2xl lg:text-3xl">Headline</h1>
<p className="text-base md:text-sm">Body text</p>
<label className="text-base md:text-sm">Form label</label>
```

### Spacing & Padding Pattern
Use consistent responsive padding:

```tsx
// ❌ WRONG - Fixed padding
<section className="px-6">
  <div className="px-6">Content</div>
</section>

// ✅ CORRECT - Responsive padding
<section className="px-4 sm:px-6 lg:px-12">
  <div className="px-4 sm:px-6 lg:px-12">Content</div>
</section>
```

### Form Elements
Always make form inputs and selects touch-friendly:

```tsx
// ❌ WRONG
<input className="h-9 py-1" placeholder="Name" />
<textarea className="min-h-16" rows={6} />
<select className="py-2">...</select>

// ✅ CORRECT
<input className="h-10 md:h-9 py-2 md:py-1" placeholder="Name" />
<textarea className="min-h-40 md:min-h-48" rows={6} />
<select className="h-10 md:h-9 py-3 md:py-2">...</select>
<label className="text-base md:text-sm">Label text</label>
```

### Responsive Layouts
Stack content vertically on mobile, use rows on larger screens:

```tsx
// ❌ WRONG - Always row layout
<div className="flex gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

// ✅ CORRECT - Responsive stacking
<div className="flex flex-col md:flex-row gap-3 md:gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>
```

### Grids Responsive Columns
Always specify column count for grids:

```tsx
// ❌ WRONG - Default grid behavior
<div className="grid gap-4">
  {items.map(item => <Card key={item.id} />)}
</div>

// ✅ CORRECT - Responsive columns
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### Headlines & Clamp Values
Use clamp for responsive scaling without media queries:

```tsx
// ❌ WRONG - Jumps in size at breakpoints
<h1 className="text-2xl md:text-4xl lg:text-6xl">Title</h1>

// ✅ CORRECT - Smooth scaling
<h1 className="text-[clamp(1.5rem,5vw,7rem)]">Title</h1>

// Explanation:
// - min: 1.5rem (24px) on very small screens
// - preferred: 5vw (scales with viewport)
// - max: 7rem (112px) on large screens
```

### Images Responsive
Always implement responsive images:

```tsx
// ❌ WRONG - Fixed size
<img src="image.jpg" alt="Photo" className="w-full" />

// ✅ CORRECT - Responsive with srcset
import Image from 'next/image'

<Image 
  src="image.jpg" 
  alt="Photo" 
  width={1200}
  height={600}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="w-full"
/>
```

### Navigation & Menus
Mobile menu should have proper touch targets:

```tsx
// ❌ WRONG - Small menu button
<button onClick={toggle} className="p-2">
  <Menu className="w-4 h-4" />
</button>

// ✅ CORRECT - Touch-friendly menu button
<button 
  onClick={toggle} 
  className="p-3 md:p-2"
  aria-label="Toggle menu"
>
  <Menu className="w-6 h-6 md:w-5 md:h-5" />
</button>
```

### Buttons Sizing Convention
Established button size mapping for this project:

```tsx
// Mobile first - use larger on mobile, desktop-optimized below
Default: h-10 md:h-9         // 40px mobile, 36px desktop
Small:   h-10 md:h-8         // 40px mobile, 32px desktop  
Large:   h-10 md:h-10        // 40px consistent
Icon:    size-10 md:size-9   // 40px mobile, 36px desktop
```

### Minimum/Maximum Content Width
Prevent lines from becoming too long or too short:

```tsx
// ❌ WRONG - Unrestricted width
<p>Lorem ipsum dolor sit amet...</p>

// ✅ CORRECT - Constrained width
<p className="max-w-2xl md:max-w-none leading-relaxed">
  Lorem ipsum dolor sit amet...
</p>
```

### Textarea & Large Input Fields
Mobile users need more space for input:

```tsx
// ❌ WRONG
<textarea className="min-h-16" placeholder="Message" />

// ✅ CORRECT
<textarea 
  className="min-h-40 md:min-h-48" 
  placeholder="Tell us your message"
  rows={6}
/>
```

### Error Messages & Validation
Keep feedback clear and readable:

```tsx
// ❌ WRONG - Too small on mobile
{error && <p className="text-xs text-red-500">{error}</p>}

// ✅ CORRECT - Visible on all screen sizes
{error && <p className="text-sm md:text-xs text-red-500">{error}</p>}
```

### Checkbox & Radio Button Spacing
Need sufficient spacing for mobile touch:

```tsx
// ❌ WRONG - Cramped
<label className="flex items-center gap-2">
  <input type="checkbox" className="w-4 h-4" />
  <span>Option</span>
</label>

// ✅ CORRECT - Touch-friendly
<label className="flex items-center gap-3 p-2">
  <input type="checkbox" className="w-5 h-5" />
  <span className="text-base md:text-sm">Option</span>
</label>
```

---

## Responsive Breakpoint Pattern

We use Tailwind's default breakpoints with this pattern:

```
Base (mobile)  → Default styling for mobile (320px+)
sm:            → Small devices (640px+) 
md:            → Medium devices (768px+) - tablets
lg:            → Large devices (1024px+) - desktops
xl:            → Extra large (1280px+)
```

Always apply the "mobile-first" mindset:
1. Write styles for mobile first
2. Add `sm:`, `md:`, `lg:` modifiers for larger screens
3. NEVER write desktop styles and override for mobile

---

## Common Mobile Issues Checklist

Before submitting code, verify:

- [ ] All buttons are 44x44px minimum on mobile
- [ ] All form inputs are properly sized (h-10 on mobile)
- [ ] No horizontal scrolling on any screen width
- [ ] Text readable without zoom on mobile
- [ ] Touch targets have enough spacing (gap-3 minimum)
- [ ] Images scale properly on all devices
- [ ] Form labels are readable (text-base on mobile)
- [ ] Navigation menu works on mobile
- [ ] Modals/dialogs fit on small screens
- [ ] No overflow on landscape mobile (500px width)

---

## Performance Tips for Mobile

1. **Use `loading="lazy"` for offscreen images**
   ```tsx
   <img src="image.jpg" loading="lazy" alt="Photo" />
   ```

2. **Optimize hero images for mobile**
   - Serve smaller images to mobile
   - Use AVIF format for modern browsers

3. **Defer non-critical JavaScript**
   - Keep JS bundles small on mobile
   - Use dynamic imports for heavy components

4. **Avoid layout shifts**
   - Reserve space for dynamic content
   - Use `will-change` sparingly

---

## Resources

- [WCAG 2.1 Touch Target Size](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html)
- [Tailwind Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Web.dev Mobile Best Practices](https://web.dev/mobile/)
- [Google Material Design Touch Targets](https://material.io/design/usability/accessibility.html)

---

## Questions?

Refer to:
- `MOBILE_AUDIT_REPORT.md` - Detailed audit findings
- `MOBILE_OPTIMIZATION_FIXES.md` - Implementation details

