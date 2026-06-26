# Rename Clara MUA to Batrisha Make Up & Fix Responsiveness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename all occurrences of Clara / Clara Beauty MUA to Nabila / Batrisha Make Up, and fix responsiveness and scrollability bugs in the navbar, portfolio modal, polaroid, and mascot card.

**Architecture:** Target specific component files to perform precise string replacements and update CSS/Tailwind classes for responsive scaling (handling width boundaries and vertical scrolling).

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, Lucide React, Motion.

---

### Task 1: Update App.tsx (WhatsApp Bubble & Mobile Menu Scroll)

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Replace Clara references and add scroll styles to mobile menu**
  Replace lines 190 and 120 with updated code:
  - Change `text=Halo%20Kak%20Clara%20Clara%20Beauty%20MUA%21` to `text=Halo%20Kak%20Nabila%20Batrisha%20Make%20Up%21`
  - In `motion.div` representing the mobile menu container, add `max-h-[calc(100vh-120px)] overflow-y-auto` to class names.

  **Diff target:**
  ```diff
  @@ -115,3 +115,3 @@
             <motion.div
  -              className="lg:hidden mt-2 bg-white rounded-2xl border-cartoon shadow-cartoon-lg p-5 flex flex-col gap-3 relative z-50"
  +              className="lg:hidden mt-2 bg-white rounded-2xl border-cartoon shadow-cartoon-lg p-5 flex flex-col gap-3 relative z-50 max-h-[calc(100vh-120px)] overflow-y-auto"
              >
  @@ -190,3 +190,3 @@
  -          href="https://wa.me/6281234567890?text=Halo%20Kak%20Clara%20Clara%20Beauty%20MUA%21%20Saya%20tertarik%20tanya%20booking%20makeup%20wisuda..."
  +          href="https://wa.me/6281234567890?text=Halo%20Kak%20Nabila%20Batrisha%20Make%20Up%21%20Saya%20tertarik%20tanya%20booking%20makeup%20wisuda..."
  ```

- [ ] **Step 2: Verify compiling and types**
  Run: `npm run lint`
  Expected: Command finishes successfully with no TypeScript compilation errors.

---

### Task 2: Update Footer.tsx (Brand Title, Social Links & Navigation)

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Replace Clara references in footer**
  Replace brand text, Instagram and TikTok links, home studio text, "About Clara" link text, and the copyright statement.

  **Diff target:**
  ```diff
  @@ -21,3 +21,3 @@
  -              Clara Beauty <span className="text-brand-pink">MUA</span>
  +              Batrisha <span className="text-brand-pink">Make Up</span>
  @@ -30,3 +30,3 @@
  -              href="https://instagram.com/clara.beauty.mua"
  +              href="https://instagram.com/batrisha.makeup"
  @@ -39,3 +39,3 @@
  -              href="https://tiktok.com/@clara.beauty.mua"
  +              href="https://tiktok.com/@batrisha.makeup"
  @@ -64,3 +64,3 @@
  -          <h4 className="font-heading font-bold text-lg text-brand-brown">Home Studio Clara</h4>
  +          <h4 className="font-heading font-bold text-lg text-brand-brown">Home Studio Nabila</h4>
  @@ -89,3 +89,3 @@
  -              <a href="#about" className="hover:text-brand-pink transition-colors">Tentang Clara</a>
  +              <a href="#about" className="hover:text-brand-pink transition-colors">Tentang Nabila</a>
  @@ -106,3 +106,3 @@
  -        <p>© 2026 Clara Beauty MUA. All rights reserved.</p>
  +        <p>© 2026 Batrisha Make Up. All rights reserved.</p>
  ```

- [ ] **Step 2: Verify compiling and types**
  Run: `npm run lint`
  Expected: Command finishes successfully with no TypeScript compilation errors.

---

### Task 3: Update BookingForm.tsx (WhatsApp Template & UI Labels)

**Files:**
- Modify: `src/components/BookingForm.tsx`

- [ ] **Step 1: Replace Clara references in booking form**
  Update the WhatsApp draft message string, description subtitles, "Korean/natural look" option values, and the success action text.

  **Diff target:**
  ```diff
  @@ -52,3 +52,3 @@
  -    const message = `Halo Kak Clara Clara Beauty! ✨🌸\n\n` +
  +    const message = `Halo Kak Nabila! ✨🌸\n\n` +
  @@ -105,3 +105,3 @@
  -            Yuk booking slot subuhmu sekarang juga! Isi formulir interaktif di bawah, dan langsung diskusikan tanggal dengan Clara via WhatsApp.
  +            Yuk booking slot subuhmu sekarang juga! Isi formulir interaktif di bawah, dan langsung diskusikan tanggal dengan Nabila via WhatsApp.
  @@ -213,3 +213,3 @@
  -                  <option value="Belum Tahu / Diskusi dengan Clara">Belum Tahu / Diskusi saja 🤔</option>
  +                  <option value="Belum Tahu / Diskusi dengan Nabila">Belum Tahu / Diskusi saja 🤔</option>
  @@ -282,3 +282,3 @@
  -                    Membuka WhatsApp Clara... 💖
  +                    Membuka WhatsApp Nabila... 💖
  ```

- [ ] **Step 2: Verify compiling and types**
  Run: `npm run lint`
  Expected: Command finishes successfully with no TypeScript compilation errors.

---

### Task 4: Update WhyChooseMe.tsx and FAQSection.tsx (Badge & WhatsApp Links)

**Files:**
- Modify: `src/components/WhyChooseMe.tsx`
- Modify: `src/components/FAQSection.tsx`

- [ ] **Step 1: Replace Clara references in WhyChooseMe and FAQSection**
  Update WhyChooseMe's header badge and FAQSection's bottom contact prompt, contact link, and button.

  **Diff targets:**
  *WhyChooseMe.tsx:*
  ```diff
  @@ -48,3 +48,3 @@
  -            <span>KENAPA HARUS DI CLARA BEAUTY?</span>
  +            <span>KENAPA HARUS DI BATRISHA MAKE UP?</span>
  ```

  *FAQSection.tsx:*
  ```diff
  @@ -102,9 +102,9 @@
  -            <p className="text-xs text-brand-brown-light">Hubungi langsung Clara via WhatsApp, ramah dan cepat respon!</p>
  +            <p className="text-xs text-brand-brown-light">Hubungi langsung Nabila via WhatsApp, ramah dan cepat respon!</p>
  -            href="https://wa.me/6281234567890?text=Halo%20Kak%20Clara%2C%20saya%20mau%20tanya-tanya%20seputar%20makeup%20wisuda%20dong..."
  +            href="https://wa.me/6281234567890?text=Halo%20Kak%20Nabila%2C%20saya%20mau%20tanya-tanya%20seputar%20makeup%20wisuda%20dong..."
  -            Tanya Clara 💬
  +            Tanya Nabila 💬
  ```

- [ ] **Step 2: Verify compiling and types**
  Run: `npm run lint`
  Expected: Command finishes successfully with no TypeScript compilation errors.

---

### Task 5: Fix Responsive Scaling in HeroSection, AboutSection, and PortfolioSection

**Files:**
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/components/AboutSection.tsx`
- Modify: `src/components/PortfolioSection.tsx`

- [ ] **Step 1: Adjust HeroSection owner photo card and background circle width**
  Add `w-full` to the Polaroid image card container. Adjust dimensions of back circle decoration to scale responsively.

  **Diff target (`src/components/HeroSection.tsx`):**
  ```diff
  @@ -120,3 +120,3 @@
  -          <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full bg-brand-lavender/40 border-cartoon -z-10 animate-pulse-soft" />
  +          <div className="absolute w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[380px] md:h-[380px] rounded-full bg-brand-lavender/40 border-cartoon -z-10 animate-pulse-soft" />
  @@ -127,3 +127,3 @@
  -            className="bg-white p-4 md:p-6 rounded-3xl border-cartoon shadow-cartoon-lg max-w-[320px] md:max-w-[360px] relative hover:rotate-0 transition-all duration-300 group"
  +            className="bg-white p-4 md:p-6 rounded-3xl border-cartoon shadow-cartoon-lg w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] relative hover:rotate-0 transition-all duration-300 group"
  ```

- [ ] **Step 2: Adjust AboutSection mascot card container width**
  Add `w-full max-w-[300px] sm:max-w-[340px]` to the mascot container card to prevent overflow on smaller mobile screens.

  **Diff target (`src/components/AboutSection.tsx`):**
  ```diff
  @@ -41,3 +41,3 @@
  -              className="bg-brand-cream border-cartoon shadow-cartoon p-8 rounded-3xl relative flex flex-col items-center justify-center max-w-[340px]"
  +              className="bg-brand-cream border-cartoon shadow-cartoon p-6 sm:p-8 rounded-3xl relative flex flex-col items-center justify-center w-full max-w-[300px] sm:max-w-[340px]"
  ```

- [ ] **Step 3: Fix PortfolioSection details modal overflow**
  Add `max-h-[90vh] overflow-y-auto` to the modal container card, and add a bottom border to the modal image.

  **Diff target (`src/components/PortfolioSection.tsx`):**
  ```diff
  @@ -169,3 +169,3 @@
  -              className="bg-white w-full max-w-3xl rounded-3xl border-cartoon shadow-cartoon-lg overflow-hidden relative z-10 grid grid-cols-1 md:grid-cols-2"
  +              className="bg-white w-full max-w-3xl rounded-3xl border-cartoon shadow-cartoon-lg overflow-y-auto max-h-[90vh] relative z-10 grid grid-cols-1 md:grid-cols-2"
  @@ -180,3 +180,3 @@
  -              <div className="aspect-[3/4] md:aspect-auto md:h-full relative border-r-0 md:border-r-3 md:border-brand-brown bg-brand-cream">
  +              <div className="aspect-[3/4] md:aspect-auto md:h-full relative border-b-3 md:border-b-0 border-r-0 md:border-r-3 border-brand-brown bg-brand-cream">
  ```

- [ ] **Step 4: Perform final verification of typescript and production build**
  Run: `npm run build`
  Expected: Production build finishes successfully with zero errors.
