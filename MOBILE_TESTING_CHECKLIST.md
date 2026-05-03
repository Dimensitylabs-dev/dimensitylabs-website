# Mobile Testing Checklist

## Quick Reference for QA & Testing

---

## Phase 1: Device Testing (Manual)

### Small Phones (320-375px)
- [ ] iPhone 12 mini (375px)
- [ ] iPhone SE 3rd gen (375px)
- [ ] Pixel 4a (390px)
- [ ] Pixel 5a (390px)

**Tests for Small Phones:**
- [ ] No horizontal scrolling on any page
- [ ] Hero headline displays correctly without overflow
- [ ] Hero stats are stacked vertically
- [ ] Navigation menu opens/closes properly
- [ ] All buttons are easily tappable (44x44px minimum)
- [ ] Form inputs are readable and sized properly
- [ ] Form labels aren't cramped
- [ ] Textarea is comfortable for typing

### Medium Phones (376-410px)
- [ ] iPhone 13/14 (390px)
- [ ] Pixel 6/7 (412px)
- [ ] Samsung Galaxy A series (360-380px)

**Tests for Medium Phones:**
- [ ] All responsive breakpoints work correctly
- [ ] Stats may still be vertical or starting to display side-by-side
- [ ] Form is comfortable to use
- [ ] Text is readable at natural zoom

### Large Phones (411px+)
- [ ] iPhone 14 Plus (430px)
- [ ] Pixel 7 Pro (512px)
- [ ] Galaxy S22 Ultra (540px)

**Tests for Large Phones:**
- [ ] Stats display in horizontal layout properly
- [ ] Form padding looks balanced
- [ ] No excessive whitespace

### Tablets
- [ ] iPad Air (768px portrait)
- [ ] iPad Air (1024px landscape)
- [ ] Galaxy Tab S6 (768px portrait)

**Tests for Tablets:**
- [ ] Content scales properly
- [ ] Use `sm:` and `md:` breakpoints correctly
- [ ] Form is comfortable width
- [ ] No content stretches too wide

### Desktop (1024px+)
- [ ] Desktop Chrome (1920px)
- [ ] Desktop Safari (1920px)
- [ ] Desktop Firefox (1920px)

**Tests for Desktop:**
- [ ] `lg:` breakpoints apply correctly
- [ ] Everything looks polished
- [ ] No mobile-specific styling leaks to desktop

---

## Phase 2: Specific Feature Testing

### Navigation
- [ ] Mobile menu button is easily tappable (p-3 padding)
- [ ] Mobile menu overlay appears smoothly
- [ ] All nav links are touch-friendly
- [ ] Menu closes when clicking a link
- [ ] Menu closes when clicking outside
- [ ] Keyboard shortcut (Escape) closes menu
- [ ] No text overflow in nav

### Hero Section
- [ ] Headline doesn't overflow on 320px phone
- [ ] Text scaling looks smooth (no jarring jumps)
- [ ] Stats don't cause horizontal scroll
- [ ] Stats stack vertically on mobile
- [ ] Stats display horizontally on sm: breakpoint and up
- [ ] Buttons are centered and properly sized
- [ ] CTA button is tappable

### Forms (Contact Page)
- [ ] Name input field height is 40px (h-10) on mobile
- [ ] Email input field height is 40px on mobile
- [ ] Company input field height is 40px on mobile
- [ ] Project Type select height is 40px on mobile
- [ ] Select dropdown opens easily
- [ ] All form labels are readable (16px on mobile)
- [ ] Message textarea is spacious (min-h-40 on mobile)
- [ ] Submit button is 48px tall on mobile
- [ ] Submit button is easily tappable
- [ ] Form validation messages display properly
- [ ] Success message appears and scales properly
- [ ] Success checkmark isn't overwhelming (text-4xl on mobile)
- [ ] Form can be filled without zooming

### Case Studies (Portfolio Page)
- [ ] Grid displays as single column on mobile
- [ ] Grid shows 2 columns on sm: breakpoint
- [ ] Grid shows 3 columns on lg: breakpoint
- [ ] Case study cards don't overflow
- [ ] Filter buttons are easily tappable
- [ ] Filter buttons have enough spacing

### Team Section (About Page)
- [ ] Team members display as single column on mobile
- [ ] Team members show 2 columns on sm:
- [ ] Team members show 3 columns on lg:
- [ ] Team member cards are readable
- [ ] Team photos load and scale properly

### Footer
- [ ] Footer links are tappable on mobile
- [ ] Footer columns stack properly on mobile
- [ ] Footer doesn't create horizontal scroll
- [ ] All footer text is readable

---

## Phase 3: Accessibility Testing

### Touch Targets
- [ ] All buttons are 44x44px minimum on mobile
- [ ] All links are 44x44px minimum on mobile
- [ ] Form inputs are 40px height minimum on mobile
- [ ] Menu button is tappable (48x48px)
- [ ] Sufficient spacing between interactive elements

### Typography
- [ ] Headline readable on mobile without zoom
- [ ] Form labels readable (16px on mobile)
- [ ] Body text readable (base size on mobile)
- [ ] No text is cut off or overlapping
- [ ] Line length is reasonable (not too long)

### Color Contrast
- [ ] Text has sufficient contrast with background
- [ ] Error messages are visible
- [ ] Success messages are clearly visible
- [ ] Focus states are clearly visible

### Keyboard Navigation
- [ ] Tab key moves through form fields
- [ ] Tab order is logical
- [ ] Can submit form with keyboard
- [ ] Menu can be closed with Escape key

### Screen Reader (Optional)
- [ ] Navigation landmarks are announced
- [ ] Form labels are associated with inputs
- [ ] Button purposes are clear
- [ ] Images have alt text

---

## Phase 4: Performance Testing

### Load Time
- [ ] Page loads on 3G in < 5 seconds
- [ ] Page loads on 4G in < 2.5 seconds
- [ ] No layout shifts while loading

### Core Web Vitals
- [ ] LCP (Largest Contentful Paint) < 2.5s
- [ ] FID (First Input Delay) < 100ms
- [ ] CLS (Cumulative Layout Shift) < 0.1

### Lighthouse Score
- [ ] Mobile Lighthouse score: 90+
- [ ] Accessibility score: 90+
- [ ] Performance score: 80+
- [ ] Best practices: 90+

---

## Phase 5: Browser Testing

### iOS Safari
- [ ] iOS 15: ✓
- [ ] iOS 16: ✓
- [ ] iOS 17: ✓
- [ ] No viewport issues

### Android Chrome
- [ ] Android 10: ✓
- [ ] Android 11: ✓
- [ ] Android 12: ✓
- [ ] Android 13: ✓

### Android Firefox
- [ ] Forms display correctly
- [ ] Navigation works
- [ ] Touch targets work

### Samsung Internet
- [ ] No custom styling conflicts
- [ ] Touch interactions work
- [ ] Forms submit properly

---

## Phase 6: Orientation Testing

### Portrait Orientation
- [ ] All pages display correctly
- [ ] No horizontal scroll
- [ ] Touch targets remain accessible
- [ ] Forms remain usable

### Landscape Orientation (500px width)
- [ ] Content displays in landscape
- [ ] No horizontal scroll
- [ ] Touch targets remain accessible (44x44px minimum)
- [ ] Forms remain usable in landscape

### Orientation Change
- [ ] Content reflows smoothly when rotating
- [ ] No layout breaks during rotation
- [ ] Scroll position is maintained (if possible)

---

## Phase 7: Network Testing

### 3G Network (Slow)
- [ ] Page loads (may take 5+ seconds)
- [ ] No timeout errors
- [ ] Content loads progressively
- [ ] Images load without blocking text

### 4G Network (Normal)
- [ ] Page loads in < 2.5 seconds
- [ ] Interactive elements work smoothly
- [ ] No lag on interactions

### WiFi Network
- [ ] Page loads immediately
- [ ] No performance issues
- [ ] All features work smoothly

---

## Phase 8: Edge Cases

### No JavaScript (Fallback Test)
- [ ] Basic page structure visible
- [ ] Forms can be submitted
- [ ] Links work without JS
- [ ] No critical errors

### Extreme Screen Sizes
- [ ] Very small phone (320px): No content missing
- [ ] Very large phone (540px+): No excessive whitespace
- [ ] Foldable phone (both states): Content works
- [ ] Split screen view: Content readable

### With Text Scaling
- [ ] Max text size (200% system): Still usable
- [ ] Large font preference: No overflow
- [ ] Small font preference: Still readable

### Dark Mode
- [ ] All text has sufficient contrast
- [ ] Images look good
- [ ] Forms are readable
- [ ] No dark/dark color conflicts

---

## Phase 9: User Testing

### Form Completion
- [ ] Can complete contact form without help
- [ ] Form validation messages are clear
- [ ] Success message confirms submission
- [ ] No fields are skipped accidentally

### Navigation
- [ ] Can easily navigate between pages
- [ ] Mobile menu is intuitive
- [ ] Can access all pages from mobile

### Content Reading
- [ ] Can read content without zooming
- [ ] Text is not overwhelming
- [ ] Content hierarchy is clear

---

## Sign-Off Checklist

### Test Coverage
- [ ] All phases tested: ✓
- [ ] All devices tested: ✓
- [ ] All browsers tested: ✓
- [ ] All edge cases tested: ✓

### Issues Found
- [ ] Critical issues: 0
- [ ] High priority issues: 0
- [ ] Medium priority issues: ___
- [ ] Low priority issues: ___

### Approval
- [ ] QA Lead: _____________ Date: _______
- [ ] Product Manager: ______ Date: _______
- [ ] Mobile Lead: __________ Date: _______

---

## Quick Test Commands

### Browser DevTools
1. Open Chrome DevTools (F12)
2. Click Device Toolbar (Ctrl+Shift+M)
3. Test these viewports:
   - iPhone SE (375x667)
   - iPhone 12 Pro (390x844)
   - Pixel 5 (393x851)
   - iPad (768x1024)

### Lighthouse
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Select "Mobile"
4. Click "Analyze page load"
5. Target score: 90+

### Real Device Testing
1. Use BrowserStack (cloud testing)
2. Or use physical devices
3. Or use emulators (Android Studio, Xcode)

---

## Troubleshooting

### Horizontal Scroll Issues
- [ ] Check for fixed width elements
- [ ] Check for overflow: auto or overflow: hidden
- [ ] Use browser DevTools to find offending element
- [ ] Check images and videos for fixed sizes

### Touch Target Too Small
- [ ] Increase padding: `p-2` → `p-3`
- [ ] Increase height: `h-9` → `h-10`
- [ ] Increase icon size: `w-4 h-4` → `w-5 h-5`
- [ ] Verify with browser DevTools element inspection

### Text Overflow
- [ ] Check text length on long content
- [ ] Add `text-balance` or `text-pretty`
- [ ] Add responsive font sizes
- [ ] Check for long words without breaks

### Layout Shift
- [ ] Use CSS `will-change` carefully
- [ ] Pre-allocate space for dynamic content
- [ ] Use `height` instead of `min-height` when possible
- [ ] Avoid changing layout on interactions

---

## Notes Section

Use this space for any issues found or notes:

```
Issue #1:
- Device: _________________
- Issue: __________________
- Severity: [ ] Critical [ ] High [ ] Medium [ ] Low
- Status: [ ] Not Started [ ] In Progress [ ] Fixed [ ] Verified
- Notes: ___________________

Issue #2:
- Device: _________________
- Issue: __________________
- Severity: [ ] Critical [ ] High [ ] Medium [ ] Low
- Status: [ ] Not Started [ ] In Progress [ ] Fixed [ ] Verified
- Notes: ___________________
```

---

## Reference

**Related Documents:**
- MOBILE_AUDIT_REPORT.md - Detailed audit findings
- MOBILE_OPTIMIZATION_FIXES.md - What was fixed
- BEFORE_AFTER_COMPARISON.md - Code changes
- MOBILE_BEST_PRACTICES.md - Developer guide

