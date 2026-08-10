# Testing Checklist - Atelier Architecture Studio Landing Page

Use this checklist before sending the demo to a client.

## ✅ Configuration

- [ ] WhatsApp number updated in `script.js` CONFIG
- [ ] Studio name updated in CONFIG
- [ ] Studio name updated in navigation logo
- [ ] Footer contact details updated
- [ ] All placeholder images reviewed (optional: replaced with client photos)

## ✅ WhatsApp Integration Testing

### Desktop Browser Testing
- [ ] **Nav CTA** ("Book a Consultation") - Opens WhatsApp with consultation message
- [ ] **Hero CTA** ("Get in Touch") - Opens WhatsApp with default message
- [ ] **Lead Form** - Fill all fields and submit
  - [ ] Verifies name, phone, project type, and message are included
  - [ ] Button shows "Opening WhatsApp..." feedback
  - [ ] WhatsApp opens in new tab
  - [ ] Message is properly formatted with line breaks
- [ ] **Portfolio Cards** - Click "View Project" on any project
  - [ ] Opens WhatsApp with project title and location

### Mobile Testing (Critical - This will be viewed on mobile first!)
- [ ] Open page on actual mobile device
- [ ] Test each WhatsApp CTA on mobile
- [ ] Verify WhatsApp app opens (not just web.whatsapp.com)
- [ ] Verify messages are pre-filled correctly
- [ ] Check that keyboard doesn't break layout when form fields focused

## ✅ Navigation

- [ ] Sticky nav appears/shrinks on scroll
- [ ] Nav links scroll smoothly to sections
- [ ] Hamburger menu icon appears on mobile (<768px)
- [ ] Hamburger menu opens/closes smoothly
- [ ] Hamburger icon animates to X when open
- [ ] Clicking nav links closes mobile menu
- [ ] Clicking outside menu closes it
- [ ] All nav links work on mobile

## ✅ Animations

- [ ] Scroll down page - elements fade in as they enter viewport
- [ ] Stats counter animates when section scrolls into view
- [ ] Stats counter only animates once (not on every scroll)
- [ ] Portfolio cards show overlay on hover (desktop)
- [ ] Service cards lift on hover (desktop)
- [ ] All animations feel smooth, not janky

## ✅ Responsive Design

### Desktop (>1024px)
- [ ] Hero displays side-by-side (image left, text right)
- [ ] Portfolio grid shows 3 columns
- [ ] Process shows 6 columns horizontally
- [ ] All sections look balanced and spacious

### Tablet (768px - 1024px)
- [ ] Hero stacks vertically with good proportions
- [ ] Portfolio shows 2 columns
- [ ] Process shows 3 columns
- [ ] Navigation is still horizontal

### Mobile (<768px)
- [ ] All sections stack in single column
- [ ] Portfolio shows 1 column
- [ ] Process shows 1 column (vertical steps)
- [ ] Stats show 2 columns
- [ ] Form inputs stack vertically
- [ ] All text is readable
- [ ] Images don't overflow
- [ ] No horizontal scrolling

### Small Mobile (<480px)
- [ ] Stats show single column
- [ ] Font sizes are still readable
- [ ] Buttons are still tappable (≥44px)

## ✅ Visual Polish

- [ ] All images load correctly (no broken images)
- [ ] Fonts load correctly (Playfair Display + Inter)
- [ ] Colors match design system (stone, charcoal, brass)
- [ ] No layout shifts during page load
- [ ] Footer displays correctly
- [ ] Social icons visible and styled

## ✅ Forms & Validation

- [ ] All form fields show as required
- [ ] Browser validation works (try submitting empty form)
- [ ] Dropdown shows all project types
- [ ] Textarea allows multiple lines
- [ ] Submit button disabled while "Opening WhatsApp..." shows
- [ ] Form submits correctly with all fields filled

## ✅ Performance

- [ ] Page loads in under 3 seconds on mobile
- [ ] No console errors (open browser DevTools > Console)
- [ ] Images don't cause layout shift
- [ ] Smooth 60fps scrolling
- [ ] No janky animations

## ✅ Cross-Browser Testing

- [ ] Chrome/Edge (desktop + mobile)
- [ ] Safari (desktop + mobile) - **Critical for iOS/WhatsApp**
- [ ] Firefox (desktop)
- [ ] Test on both iOS and Android if possible

## ✅ Accessibility

- [ ] Can navigate entire page with keyboard only (Tab key)
- [ ] Focus indicators visible on all interactive elements
- [ ] Mobile menu closes with Escape key
- [ ] All images have alt text
- [ ] Color contrast is sufficient

## ✅ Content Review

- [ ] All text reviewed for typos
- [ ] Phone number in footer is correct
- [ ] Email address is correct
- [ ] Address is correct (if real client)
- [ ] Social media links updated (or removed if not ready)
- [ ] "Designed by Quanta" credit in footer (optional: update or remove)

## 🚀 Final Steps Before Sending

1. [ ] Upload to hosting (Vercel/Netlify)
2. [ ] Test the live URL on your phone
3. [ ] Send yourself the WhatsApp link to test the full flow
4. [ ] Verify WhatsApp number works end-to-end
5. [ ] Take screenshots/screen recording for presentation
6. [ ] Prepare your pitch:
   - "Here's a preview of what your website could look like"
   - "Click any button to connect instantly via WhatsApp"
   - "All your projects, your photos, your brand"

## 📱 Demo Best Practices

- **Send the link at a good time**: Business hours, not late night
- **Add context**: "Here's that website preview I mentioned"
- **Follow up in 24 hours**: "Were you able to check out the preview?"
- **Emphasize speed**: "Built this in under 2 hours - imagine your full site"
- **Show customization**: "Everything can match your brand - colors, fonts, content"

---

**Pro Tip**: Before sending to client, send to a friend/colleague first and have them test all the WhatsApp buttons. Better to catch issues before the prospect sees it!
