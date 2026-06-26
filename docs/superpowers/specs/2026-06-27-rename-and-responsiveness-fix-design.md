# Spec: Rename Clara MUA to Batrisha Make Up & Fix Responsiveness

This document specifies the plan to rename all occurrences of "Clara" to "Nabila" and "Clara Beauty MUA" to "Batrisha Make Up" in all sections, and to fix layout responsiveness and spacing bugs across different screen modes.

## Goal
1. Update branding:
   - "Clara Beauty MUA" -> "Batrisha Make Up"
   - "Clara" -> "Nabila"
2. Fix layout spacing and responsiveness issues on laptop, tablet, and mobile screens without altering the existing visual design/theme.

## Proposed Changes

### 1. Text Replacements
Update text content to reflect the new brand and owner name in the following files:
- **`src/App.tsx`**: Update WhatsApp bubble text.
- **`src/components/Footer.tsx`**: Update brand title, social links, studio title, about link, and copyright.
- **`src/components/BookingForm.tsx`**: Update booking message draft, subheader instructions, options, and submission state text.
- **`src/components/WhyChooseMe.tsx`**: Update badge title.
- **`src/components/FAQSection.tsx`**: Update contact prompt, WhatsApp link, and contact button.

### 2. Responsiveness & Spacing Fixes
- **`src/App.tsx`**:
  - Add `max-h-[calc(100vh-120px)] overflow-y-auto` to the mobile navigation drawer so it is scrollable on small/landscape screens.
- **`src/components/HeroSection.tsx`**:
  - Add `w-full` to the owner polaroid card container to ensure it scales down on screens narrower than 360px.
  - Make back circle decoration size responsive: `w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[380px] md:h-[380px]`.
- **`src/components/AboutSection.tsx`**:
  - Add `w-full` and adjust max-width to the chibi mascot card container: `w-full max-w-[300px] sm:max-w-[340px]`.
- **`src/components/PortfolioSection.tsx`**:
  - Add `max-h-[90vh] overflow-y-auto` to the portfolio detail modal container so it can be scrolled on mobile screens.
  - Add a bottom border `border-b-3 md:border-b-0 border-brand-brown` to the image container inside the modal to separate it from the details section when stacked on mobile.
