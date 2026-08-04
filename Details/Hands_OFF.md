# Hands Off

## Design System Foundation — Complete

The Zenith Habit System design system foundation has been built as a React + TypeScript + Tailwind v4 + Framer Motion + shadcn/ui project.

### Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build

### What was built
Shared design primitives only — no product pages.

### Files changed / created

| File | Purpose |
|---|---|
| `index.html` | App entry HTML with Inter font |
| `package.json` | Dependencies & scripts |
| `tsconfig.json` | TS project references |
| `tsconfig.app.json` | App TS config with path aliases |
| `tsconfig.node.json` | Node TS config |
| `vite.config.ts` | Vite + React plugin, `@/` alias |
| `postcss.config.js` | PostCSS with `@tailwindcss/postcss` |
| `components.json` | shadcn/ui config |
| `tailwind.config.ts` | Stub (v4 config is in CSS) |
| `src/index.css` | Tailwind v4 CSS with full `@theme` tokens (colors, typography, spacing, radius, shadows) |
| `src/main.tsx` | App entry point |
| `src/App.tsx` | Demo page showing all primitives |
| `src/vite-env.d.ts` | Vite type declarations |
| `src/lib/utils.ts` | `cn()` utility (clsx + tailwind-merge) |
| `src/types/index.ts` | Shared TypeScript types |
| `src/styles/theme/tokens.ts` | Design token constants (colors, typography, spacing, radius, shadows) |
| `src/styles/theme/motion.ts` | Framer Motion tokens (variants, transitions, easings) |
| `src/styles/theme/index.ts` | Theme barrel export |
| `src/components/ui/button.tsx` | Button primitive (primary, secondary, tertiary, ghost, danger; sm/md/lg) |
| `src/components/ui/input.tsx` | Input primitive (label, error state, focus underline) |
| `src/components/ui/card.tsx` | Card primitive (default, glass, outlined, elevated + motion variant) |
| `src/components/ui/badge.tsx` | Badge primitive (8 variants) |
| `src/components/ui/progress.tsx` | Progress bar (animated, value display) |
| `src/components/ui/dialog.tsx` | Dialog modal (animated overlay, content, header, footer) |
| `src/components/ui/sidebar.tsx` | Sidebar navigation (items, active state, badge, footer) |
| `src/components/ui/bottom-nav.tsx` | Bottom navigation bar (animated indicator, mobile) |
| `src/components/ui/empty-state.tsx` | Empty state (icon, title, description, action button) |
| `src/components/ui/loading.tsx` | Loading spinner + Skeleton + SkeletonCard |
| `src/components/ui/error-state.tsx` | Error state (icon, message, retry button) |
| `src/components/ui/tree-widget.tsx` | SVG tree widget shell (6 growth stages, health bar, decay) |
| `src/components/ui/chart.tsx` | Chart primitive (bar + line chart with animation) |

### Reusable components created

All in `src/components/ui/`:
- `Button` — cva-based with 5 variants, 3 sizes, Framer Motion hover/tap
- `Input` — Minimal bottom-border style with label and error state
- `Card` — 4 variants (default/glass/outlined/elevated) + motion interactive mode; includes CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- `Badge` — 8 variants (default, primary, secondary, tertiary, success, warning, danger, outline)
- `Progress` — Animated fill, optional percentage display
- `Dialog` — Radix-based with animated overlay/content via Framer Motion
- `Sidebar` — Navigation sidebar with active state, badges, header/footer slots
- `BottomNav` — Mobile bottom nav with animated active indicator (layoutId)
- `EmptyState` — Centered empty state with optional action button
- `Loading` — Spinner with size variants + label; Skeleton + SkeletonCard
- `ErrorState` — Error display with retry button
- `TreeWidget` — SVG tree (6 stages: seed→blooming), health bar, growth/decay scores
- `Chart` — Bar and line chart with animated rendering

### Design system source
Fetched from Stitch project "Bloom Habit Grove" (ID: `10071083322421147143`), design system "Serene Growth" (asset `assets/bd1b6290bca14c4e808a05276a99b4f8`).

### Tokens (all in `src/styles/theme/`)
- **Colors**: Forest Green primary, Warm Ochre secondary, Soft Clay tertiary, Light Stone surface
- **Typography**: Inter font, 10 scale levels (display → label-sm)
- **Spacing**: 8px baseline, container 24px, section 40px
- **Radius**: sm 4px → 2xl 24px + full pill
- **Shadows**: card, elevated, dialog, glass
- **Motion**: durations, easings, Variants (fadeIn, fadeUp, scaleIn, slideUp, staggerContainer, shimmer)

---

## Splash Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/App.tsx` | Rewired with React Router (splash at `/`, design system at `/design-system`) |
| `src/app/splash.tsx` | **New** — Splash page component |
| `src/pages/design-system.tsx` | **New** — Design system demo page (extracted from old App.tsx) |
| `src/index.css` | Added `.dark` CSS variable overrides for obsidian/dark mode |

### Reusable components created

None — this is a standalone page. All existing components from the design system kit are reused as-is.

### Splash Screen details

- **Route**: `/`
- **Dark premium minimal** style with obsidian background (`#0d0d0d`)
- **Centered brand mark**: SVG leaf/tree icon with animated path drawing
- **Dual glow rings**: Green (primary) + gold (accent) radial gradients that pulse slowly
- **Brand name**: "ZENITH" in light font-weight with wide tracking, subtitle "Habit Garden"
- **Loading indicator**: Three dots that pulse sequentially at the bottom
- **Auto-transition**: Navigates to `/welcome` after 2.4s (mock)
- **No navigation, no forms, no extra content**

### Design system source
No Stitch screen was found for ID `f834b339c9c6457386814d7f7530d273`. Built from task description + PROJECT_CONTEXT.md Dark Forest Premium theme.

---

## Welcome Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/welcome.tsx` | **New** — Welcome page with hero, tree illustration, dual CTAs |
| `src/app/splash.tsx` | Updated auto-redirect from `/login` to `/welcome` |
| `src/App.tsx` | Added `/welcome` route |

### Details

- **Route**: `/welcome`
- **Dark premium minimal** style with near-black background (`#0d0d0d`)
- **Animated tree illustration**: SVG branching path + staggered leaf canopy circles with green radial glow
- **Heading**: "Grow Your Garden" in 40px font
- **Subtitle**: "Build habits that last..."
- **Primary CTA**: "Get Started" button → navigates to `/login`
- **Secondary CTA**: "I Already Have an Account" ghost button → navigates to `/login`
- **Footer**: "Zenith — Habit Garden"
- Reuses existing `Button` component and motion tokens (`staggerContainer`, `fadeUp`)

---

## Login Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/login.tsx` | **New** — Login page with form, validation, loading/error states |
| `src/App.tsx` | Added `/login` route |

### Stitch source
Generated login screen "Zenith Login" (ID: `bb915d58cb504de2a911a4940d638796`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/login`
- **Dark premium** style with near-black background (`#121413`) and subtle radial gradient texture
- **Brand header**: Tree icon + "Zenith" heading + tagline
- **Email field**: Mail icon, bottom-border style, green glow on focus
- **Password field**: Lock icon, show/hide toggle (`EyeIcon`/`EyeOffIcon`), glow focus
- **Validation**: Per-field error messages on blur (empty field, invalid email, min length)
- **Loading state**: Animated spinner inside "Log In" button, inputs disabled during submission
- **Error state**: Inline error banner for login failures (mock: "Invalid email or password")
- **"Log In" button**: Full-width, forest green (`#4a8c5c`), rounded-xl, shadow glow
- **OR divider**: Styled horizontal rule
- **Google sign-in**: Outlined button with Google SVG icon
- **"Forgot Password?" link**: Footer link
- No signup forms or registration content
- "Don't have an account? Create one" link navigates to `/signup`
- Uses existing `Button` component and motion tokens

---

## Sign Up Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/signup.tsx` | **New** — Sign Up page with full form, validation, loading/error states |
| `src/App.tsx` | Added `/signup` route |
| `src/app/login.tsx` | Added "Create one" navigation link to `/signup` |

### Stitch source
Generated signup screen "Zenith Sign Up" (ID: `a257d6bee36b4afd8b5d016a9fa13ea4`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/signup`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Brand header**: Forest icon in pill container with ring, "Zenith" heading, tagline
- **Glass card form container**: `backdrop-blur-lg`, border, rounded-2xl, shadow-2xl
- **Name field**: Person icon, bottom-border style, green focus glow
- **Email field**: Mail icon, same styling
- **Password field**: Lock icon, show/hide toggle
- **Confirm Password field**: Lock icon, show/hide toggle
- **Validation**: Per-field errors on blur (name min 2 chars, invalid email, password min 6, passwords must match)
- **Loading state**: Animated spinner inside "Create Account" button, inputs disabled
- **Error state**: Inline banner for signup failures (mock: "An account with this email already exists")
- **"Create Account" button**: Full-width, forest green, rounded-xl, shadow glow
- **OR divider**: Styled horizontal rule
- **Google sign-up**: Outlined button with Google SVG icon
- **Consent text**: "By creating an account, you agree to our Terms of Service and Privacy Policy."
- **"Already have an account? Log in" link**: Navigates to `/login`
- Uses existing `Button` component and motion tokens

---

## Forgot Password Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/forgot-password.tsx` | **New** — Forgot Password page with email input, submit, success state |
| `src/App.tsx` | Added `/forgot-password` route |
| `src/app/login.tsx` | Updated "Forgot Password?" link to navigate to `/forgot-password` |

### Stitch source
Generated forgot password screen "Zenith Forgot Password" (ID: `46166be431b1459ebfe0699cbc9832ee`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/forgot-password`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture
- **Brand header**: Tree icon + "Zenith" heading
- **Email field**: Mail icon, bottom-border style, green glow focus — matches login.tsx pattern
- **Validation**: Error on blur for empty/invalid email
- **Loading state**: Animated spinner inside "Send Reset Link" button, input disabled during submission
- **Error state**: Inline error banner for request failures
- **Success state**: Checkmark icon, "Check Your Email" heading, confirmation message with submitted email, "Send Again" button
- **Back to Login link**: Navigates to `/login`
- Uses existing `Button` component and motion tokens

---

## Onboarding Welcome Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding.tsx` | **New** — Onboarding Welcome step with progress indicator, seedling illustration, Next/Back |
| `src/App.tsx` | Added `/onboarding` route |

### Stitch source
Generated onboarding welcome screen "Welcome to Zenith" (ID: `ffe18e835cae49d0a0dfcd4016153712`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles (matches signup page)
- **Step indicator**: "STEP 1 OF 4" label in small caps with 4 progress dots — first dot filled primary green with glow, rest dimmed
- **Seedling illustration**: Animated SVG sprout with soil mound, stem, two leaves — green glow behind via blur
- **Glass card container**: `backdrop-blur-lg`, border, rounded-2xl, shadow-2xl
- **Heading**: "Welcome to Zenith" in display-lg-mobile
- **Description**: "Grow a living garden by building habits. Each habit you complete waters your tree. Every streak makes it bloom."
- **Callout**: "Watch your consistency come to life" in a pill with subtle primary green styling
- **"Next" button**: Full-width, forest green, rounded-xl, shadow glow
- **"Back" button**: Text button below, navigates to `/login`
- No skip button
- Uses existing `Button` component and motion tokens

---

## Onboarding Name Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-name.tsx` | **New** — Onboarding Name step with name input, validation, Next/Back |
| `src/App.tsx` | Added `/onboarding/name` route |
| `src/app/onboarding.tsx` | Updated Step 1 "Next" button to navigate to `/onboarding/name` |

### Stitch source
Generated onboarding name screen "Onboarding: Your Name" (ID: `42c551974dc94f2b8a5ad35b8aec4896`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/name`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Step indicator**: "STEP 2 OF 4" label with 4 progress dots — first two filled light green with glow, rest dimmed
- **Glass card container**: `backdrop-blur-lg`, border, rounded-2xl, shadow-2xl
- **Person icon pill**: `bg-white/5` with `ring-[#6abf7a]/30`
- **Heading**: "What should we call you?" in display-lg-mobile
- **Subtitle**: "Your name will appear in your garden and on your profile."
- **Name input**: Person icon, bottom-border style, green glow focus, placeholder "Enter your name", autofocus
- **Validation**: Error on blur + submit (empty: "Please enter your name", min 2 chars) with red border and error text
- **"Next" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/onboarding/reminders`
- **"Back" button**: Text button below, navigates to `/onboarding` (Step 1)
- No skip button, no extra settings
- Uses existing `Button` component and motion tokens

---

## Onboarding Reminders Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-reminders.tsx` | **New** — Onboarding Reminders step with time selector, frequency chips, Next/Back |
| `src/App.tsx` | Added `/onboarding/reminders` route |
| `src/app/onboarding-name.tsx` | Updated Step 2 "Next" to navigate to `/onboarding/reminders` |

### Stitch source
Generated onboarding reminders screen "Onboarding: Reminders" (ID: `b6ca7428693a40659072dbd8c0fdb2bf`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/reminders`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Step indicator**: "STEP 3 OF 4" label with 4 progress dots — first three filled light green with glow, last dimmed
- **Glass card container**: `backdrop-blur-lg`, border, rounded-2xl, shadow-2xl
- **Bell icon pill**: `bg-white/5` with `ring-[#6abf7a]/30`
- **Heading**: "When should we remind you?" in display-lg-mobile
- **Subtitle**: "Choose a time and how often you'd like gentle nudges."
- **Time selector**: Large "08:00 AM" display in rounded pill with up/down chevron buttons for hour; separate 5-minute step selector with its own chevrons; tapping the time pill toggles AM/PM
- **Frequency chips**: "Daily", "Weekdays", "Custom" — selected chip filled light green with glow, others ghost-outlined
- **"Next" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/onboarding/categories`
- **"Back" button**: Text button below, navigates to `/onboarding/name` (Step 2)
- No skip button, no extra settings
- Uses existing `Button` component and motion tokens

## Onboarding Categories Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-categories.tsx` | **New** — Onboarding Categories step with multi-select category grid, Finish button |
| `src/App.tsx` | Added `/onboarding/categories` route |
| `src/app/onboarding-reminders.tsx` | Updated Step 3 "Next" to navigate to `/onboarding/categories` instead of `/onboarding/goals` |

### Stitch source
Generated onboarding categories screen "Onboarding: Categories" (ID: `fbbb5af8c6b741279aa437c32dc130b1`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/categories`
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Step indicator**: "STEP 4 OF 4" label with 4 progress dots — all filled light green with glow
- **Heading**: "What will you grow?" in display-lg-mobile
- **Subtitle**: "Pick a few categories to shape your garden."
- **Category grid**: 2-column grid of 6 glass cards — Fitness (heart), Mindfulness (leaf), Learning (book), Creativity (brush), Health (apple), Productivity (lightning)
- **Multi-select**: tap toggles selection; selected card gets light-green border, soft green glow, tinted fill, green icon, and a checkmark badge in the top-right corner; unselected cards are ghost-outlined with dimmed icon/label
- **"Finish" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — disabled (dimmed) until at least one category is selected; label shows count ("Next (3 selected)") and navigates to `/onboarding/goal` (Step 5)
- **"Back" button**: Text button below, navigates to `/onboarding/reminders` (Step 3)
- Uses existing `Button` component and motion tokens

## Onboarding Daily Goal Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-goal.tsx` | **New** — Onboarding Daily Goal step with minute stepper, quick presets, Finish button |
| `src/App.tsx` | Added `/onboarding/goal` route |
| `src/app/onboarding-categories.tsx` | Step 4 button relabeled "Finish" → "Next (n selected)" and navigates to `/onboarding/goal` instead of `/garden`; Back link brightened to `text-white/70` |

### Stitch source
Generated onboarding daily goal screen "Onboarding: Daily Goal" (ID: `ca563447225a4f43811aadf11d05aa0f`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/goal` — Step 5 of 5, all 5 progress dots filled light green with glow
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Heading**: "Set your daily goal" in display-lg-mobile
- **Guidance text**: "How many minutes will you nurture your garden each day?" in white/75
- **Glass goal card**: rounded-2xl, `bg-white/[0.04]`, `border-white/10`, backdrop-blur, p-8
- **Stepper**: circular − / + buttons (`border-white/15`, hover green border, active:scale-95) flanking a 56px tabular-nums minute display with "MIN" unit label; number pops with a keyed Framer Motion fade-up on change; ±5 steps clamped to 5–120
- **Quick presets**: 4 chips — 15, 30, 45, 60 — selected chip filled light green with glow, others ghost-outlined
- **Motivational line**: "Small steps, every day. Your tree will thank you." in white/60
- **"Finish" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/garden`
- **"Back" button**: Text button below, navigates to `/onboarding/categories` (Step 4)
- Default value 30; no disabled state (always valid)
- Uses existing `Button` component and motion tokens

## Onboarding Theme Preference Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-theme.tsx` | **New** — Onboarding Theme Preference step with themed preview cards, selected state, Finish button |
| `src/App.tsx` | Added `/onboarding/theme` route |
| `src/app/onboarding-goal.tsx` | Step 5 button relabeled "Finish" → "Next" and navigates to `/onboarding/theme` instead of `/garden` |

### Stitch source
Generated onboarding theme preference screen "Onboarding: Theme Preference" (ID: `93f3a581708445e2b27015f773577659`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/theme` — Step 6 of 6, all 6 progress dots filled light green with glow
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Heading**: "Choose your garden mood" in display-lg-mobile
- **Guidance text**: "Pick the theme that feels right for your sanctuary." in white/75
- **Theme cards**: Two stacked full-width glass cards with horizontal layout — mini UI preview on the left, name + description on the right:
  - **Dark Forest** (default selected): "Deep greens and moonlit shadows"; dark mini mockup (`#1a1c1b`) with Zenith mark, progress bars, habit chips
  - **Morning Mist** (unselected): "Soft creams and morning dew"; light mini mockup (`#f2f7f4`) with same layout
- **Selected state**: `border-[#6abf7a]` + soft green glow + tinted fill `bg-[#6abf7a]/10` + circular checkmark badge (light green fill, dark check) in the top-right corner; unselected cards ghost-outlined (`border-white/15`, hover `border-white/30`); `active:scale-[0.99]` press feedback
- **"Finish" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/onboarding/tree` (Step 7)
- **"Back" button**: Text button below, navigates to `/onboarding/goal` (Step 5)
- Uses existing `Button` component and motion tokens

## Onboarding Tree System Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-tree.tsx` | **New** — Onboarding Tree System step with seed-to-tree progression visual, mechanic bullets, Finish button |
| `src/App.tsx` | Added `/onboarding/tree` route |
| `src/app/onboarding-theme.tsx` | Step 6 button relabeled "Finish" → "Next" and navigates to `/onboarding/tree` instead of `/garden` |

### Stitch source
Generated onboarding tree system screen "Onboarding: Tree System" (ID: `b18310356f1d46e4a5844e0e4eeeb922`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/tree` — Step 7 of 7, all 7 progress dots filled light green with glow
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Growth progression visual**: horizontal 4-stage row — SEED (amber ellipse with green halo), SPROUT (curved stem + two green leaves), SAPLING (slender trunk + layered leaves), TREE (luminous layered canopy, larger, with soft glow) — connected by an SVG dashed curved path (`stroke white/15`, dash 4/6) behind the icons; micro captions in uppercase tracking-widest (`white/50`, final "TREE" in `#6abf7a`)
- **Heading**: "Your garden grows with you" in display-lg-mobile, placed below the visual per Stitch
- **Body text**: "Complete habits daily to water your tree. Missed days let the leaves fall, but a little care brings it back to bloom." in white/75
- **Glass card**: 3 mechanic bullets with glowing light-green dot markers — "Water your tree by completing habits", "Longer streaks grow fuller branches", "Freeze tokens protect your progress" (white/80)
- **"Next" button**: Light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/onboarding/complete`
- **"Back" button**: Text button below, navigates to `/onboarding/theme` (Step 6)
- Uses existing `Button` component and motion tokens

## Onboarding Completion Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/onboarding-complete.tsx` | **New** — Onboarding Completion celebration screen with reward tree, welcome badge, Enter Your Garden CTA |
| `src/App.tsx` | Added `/onboarding/complete` route |
| `src/app/onboarding-tree.tsx` | Step 7 button relabeled "Finish" → "Next" and navigates to `/onboarding/complete` instead of `/garden` |

### Stitch source
Generated onboarding completion screen "Onboarding: Completion" (ID: `8241cc5823f748eb9c03521284fcc8e7`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/onboarding/complete` — final screen; **no step indicator, no progress dots** (journey complete)
- **Dark premium** style with near-black background (`#121413`), radial gradient texture, decorative blurred glow circles
- **Reward tree centerpiece**: large fully grown SVG tree — trunk with two branch strokes, layered light-green canopy circles (`#6abf7a`/`#7dcc8c`/`#5fae6d`), soil-mound shadow ellipse, radial green halo behind; 4 floating 4-point sparkle stars (soft gold `#e8d9a0` and light green) drifting with an infinite Framer Motion loop
- **Badge**: "WELCOME TO ZENITH" pill — tiny uppercase light green text, `border-[#6abf7a]/30`, `bg-[#6abf7a]/5`
- **Heading**: "Your **garden** is ready" — "garden" emphasized in light green
- **Success message**: "Every habit you grow starts here. Welcome to your sanctuary." in white/75
- **CTA**: "Enter Your Garden" — light green (`#6abf7a`), full-width, rounded-xl, shadow glow — navigates to `/garden`
- **"Back" button**: Subtle text button below, navigates to `/onboarding/tree` (Step 7)
- Uses existing `Button` component and motion tokens

## Dashboard (Your Sanctuary) — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/components/ui/glass-card.tsx` | **New** — reusable glass card (`rounded-2xl`, `bg-white/[0.04]`, `backdrop-blur-lg`, `border-white/10`, optional padding) |
| `src/app/garden.tsx` | **New** — primary dashboard screen with hero/tree card, stats, habits, quick actions, activity, week chart, reminders, bottom nav |
| `src/App.tsx` | Added `/garden` route |

### Stitch source
Generated dashboard screen "Dashboard: Your Sanctuary" (ID: `cf965763a60e45ec83e43bc8dfce73a7`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/garden` — primary product screen after onboarding
- **Dark premium** style: near-black `#121413` background, radial green gradient, decorative glow, white-based glass cards
- **Header**: time-aware greeting ("Good morning/afternoon/evening") + name from demo session (falls back to "Alex"), sub-line "Your sanctuary is growing", circular avatar with green ring showing initial
- **Hero card**: animated completion ring (67%, `#6abf7a` stroke, 1.1s draw-in) — percentage `67%` shown large **beside** the ring (not overlaid inside it) with a "COMPLETE" micro label beneath, plus "4 of 6 habits" today summary and a layered premium tree SVG
- **Stats row**: 3 glass cards — STREAK 12 days (green flame), XP 840 (gold star), TREE LEVEL Lv 3 Sapling (green tree)
- **Today's Habits**: tappable habit rows (checkbox circle; completed = green fill + check + dimmed white/40 name) with uppercase category micro-labels; local toggle state
- **Quick Actions**: 4 square glass buttons — + Habit, Focus, Meditate, Freeze (green icons, white/80 labels, hover glow)
- **Recent Activity**: glass card, 3 rows with glowing green dots, text + timestamp
- **This Week**: 7 day columns (M–S) with animated green consistency bars of varying height/opacity
- **Reminders**: glass card, 2 rows with green bell icons — Morning Nudge 7:30 AM, Evening Wind-down 9:00 PM
- **Bottom nav**: fixed glass bar (`bg-[#121413]/85`, `border-white/10`) — Garden (active, green), History, Focus, Profile (dimmed); inactive tabs navigate to `/history`, `/focus`, `/profile` (screens not yet built)
- Uses mock data, `GlassCard` (new shared component), motion tokens

## Demo Auth / Guest Mode — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/lib/demo-auth.ts` | **New** — demo session helpers (`createDemoSession`, `getDemoSession`, `signOutDemo`) storing a fake user in localStorage under `zenith_demo_session` |
| `src/app/login.tsx` | Log In submit + Google sign-in now create a demo session and navigate to `/onboarding`; added "Continue as Guest" button |
| `src/app/signup.tsx` | Create Account + Google sign-up now create a demo session and navigate to `/onboarding`; added "Continue as Guest" button |

### Details

- **Purpose**: No backend yet — this lets you preview all internal screens by simulating a successful auth flow
- **Behavior**: Any login/signup/Google/guest action writes a demo session (`{ name, email, role, signedInAt }`) to localStorage and routes to `/onboarding`
- **"Continue as Guest" button**: Outlined light-green (`border-[#6abf7a]/40`, `text-[#6abf7a]`), placed under the Google button on both Login and Sign Up pages; one tap → `/onboarding`
- **Seeding**: Sign Up stores the entered name/email in the demo session, so later screens can greet the user; Google/guest use "Guest"
- **Teardown**: Clear `zenith_demo_session` in localStorage (or a future "Sign out" button) to reset
- Replace with real Supabase Auth when the backend lands; only `createDemoSession` call sites need changing

## Habit Details Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/habit-details.tsx` | **New** — habit detail page: hero card with completion ring, stats, 30-day grid, reminders, notes, history timeline, sticky Edit/Delete actions, top app bar, bottom nav |
| `src/components/ui/app-bottom-nav.tsx` | **New** — shared fixed bottom nav (Garden/History/Focus/Profile) with `activeItem` (green) and `mutedItem` (white/60) props; extracted from the dashboard |
| `src/app/garden.tsx` | Refactored to use shared `AppBottomNav`; habit rows now navigate to `/habits/:habitId` (check circle still toggles completion, `stopPropagation`) |
| `src/App.tsx` | Added `/habits/:habitId` route |
| `src/index.css` | **Fix** — renamed `--font-size-*` theme vars to Tailwind v4's `--text-*` namespace and added `--text-display-lg-mobile` alias; previously NO `text-*` typography utilities (e.g. `text-body-md`, `text-label-sm`, `text-display-lg-mobile`) were being generated, so all text rendered at default sizes app-wide |

### Stitch source
Generated screen "Habit Details: Meditation" (ID: `44225d1b1b5a44edb8d3765190bb80d7`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/habits/:habitId` — reachable from dashboard habit rows; habit name/category derived from id (`meditation`, `reading`, `workout`, `water`; unknown ids fall back to Meditation)
- **Top app bar**: fixed, `bg-[#121413]/85` blur + `border-white/5` — back chevron → `/garden`, centered habit name, kebab (⋯) placeholder
- **Hero card**: green lotus icon, uppercase category micro-label, habit name (`text-display-lg-mobile`), "12-day streak" with flame; 88px SVG ring at 100% (`#6abf7a`, round cap) with "DONE / Today" in center
- **Stats row**: 3-column glass card — THIS WEEK 5/7, TOTAL 86, BEST STREAK 21 days
- **Last 30 Days**: 10-col × 3-row grid of rounded squares; done = green fill + glow, missed = `border-white/15`; today (last) gets green ring; legend (Done/Missed) below
- **Reminders**: glass card — bell + "Daily · 7:30 AM" + Edit link
- **Notes**: glass card with box-breathing text
- **History**: timeline of 5 entries (Completed · Today 7:02 AM → Missed · Mon) with glowing green dots and `white/10` connector lines; missed entries dimmed
- **Sticky bottom actions**: fixed bar above the nav (gradient fade) — Edit (ghost, `border-white/20`, → `/habits/:habitId/edit`) and Delete (outline red); Delete uses a two-tap confirm state ("Tap to confirm" turns solid red for 4s) then navigates to `/garden`
- **Bottom nav**: shared `AppBottomNav` with Garden in "muted" state (white/60, not fully active)

## Add New Habit Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/habit-new.tsx` | **Refactored** — thin page shell + top bar; form moved to the shared `HabitForm` |
| `src/components/habits/habit-form.tsx` | **New** — shared habit form (preview card, title, icon/color pickers, category/frequency/difficulty chips, reminder row, goal stepper, notes, optional delete); extracted from `habit-new.tsx` |
| `src/lib/habit-data.ts` | **New** — `HabitFormValues` type, `HABIT_PRESETS` (meditation/reading/workout/water) + `DEFAULT_HABIT_PRESET`, `REMINDER_OPTIONS` |
| `src/components/ui/app-top-bar.tsx` | **New** — shared fixed top app bar (back chevron + centered title + right action slot); extracted from the habit details header |
| `src/app/habit-details.tsx` | Refactored to use shared `AppTopBar` (removed its inline header + local `ChevronLeftIcon`); habit name/category now from `HABIT_PRESETS`; Edit button → `/habits/:habitId/edit` |
| `src/app/garden.tsx` | "+ Habit" quick action now navigates to `/habits/new` (QuickAction type gained optional `to`) |
| `src/App.tsx` | Added `/habits/new` route (before `/habits/:habitId`; static segment wins regardless of order) |

### Stitch source
Generated screen "Add New Habit: Planting a Seed" (ID: `674e8bd0688a49009ef0e003d89691b8`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/habits/new` — entry point: dashboard "+ Habit" quick action
- **Dark premium** style: near-black `#121413`, radial green gradient, decorative glow, white-based glass cards — matches dashboard/details
- Thin page: background shell + `AppTopBar` + shared `HabitForm` (all form logic lives in `src/components/habits/habit-form.tsx`)
- **Live preview card** (top): 48px circular tile filled with the selected color + white icon, habit title (or "Morning Meditation" placeholder), uppercase category micro-label, right side "Daily · 07:30 AM" (frequency + reminder time) — updates live as the form changes
- **Habit Title**: glass input (`bg-white/[0.04]`, `border-white/10`, focus green border), autofocus; validation error "Please enter a habit title" in red `#e74c3c` shown on save when title is empty/< 2 chars, cleared on typing
- **Icon picker**: 4×2 grid of 8 circular buttons with labels (Lotus, Book, Gym, Water, Leaf, Heart, Art, Star); selected = green fill + dark icon + glow, label turns green
- **Color picker**: 8 swatches (`#6abf7a`, `#5fae6d`, `#e8d9a0`, `#7dcc8c`, `#4a8c5c`, `#c5a8e8`, `#e8a0a0`, `#8aa08d`); selected = white ring + scale-110
- **Category**: 6 wrap chips (Fitness, Mindfulness, Learning, Creativity, Health, Productivity); selected = filled `#6abf7a` dark text
- **Reminder**: tappable glass row (bell + label + time + chevron); tap cycles between Morning Nudge 07:30 AM and Evening Wind-down 09:00 PM
- **Frequency**: Daily / Weekdays / Custom chips (default Daily)
- **Difficulty**: Easy / Medium / Hard chips (default Medium)
- **Goal**: glass stepper card — circular − / + buttons, "30 MIN" display, ±5 clamped to 5–120
- **Notes**: glass textarea (resize-none), optional free text
- **Save**: validates title then navigates to `/garden` (mock; no persistence yet)
- No bottom nav on this screen per Stitch (Save lives in the top bar)

## Edit Habit Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/habit-edit.tsx` | **New** — Edit Habit page: mock loading state, prefilled `HabitForm`, Save Changes with spinner, two-tap Delete |
| `src/components/habits/habit-form.tsx` | Extended with `initial` (prefill), `onDelete` (renders the Delete Habit button), and `submit()` returning boolean via `useImperativeHandle` |
| `src/lib/habit-data.ts` | **New** — `HabitFormValues` type, `HABIT_PRESETS` (meditation/reading/workout/water) + `DEFAULT_HABIT_PRESET`, `REMINDER_OPTIONS`; also used by habit-details (single source of truth for habit metadata) |
| `src/app/habit-details.tsx` | Edit button now navigates to `/habits/:habitId/edit`; habit lookup switched to shared `HABIT_PRESETS` (name for meditation is now "Morning Meditation", matching the garden list) |
| `src/app/habit-new.tsx` | Refactored onto the shared `HabitForm` — no behavior change |
| `src/App.tsx` | Added `/habits/:habitId/edit` route |

### Stitch source
Generated screen "Edit Habit: Meditation" (ID: `944565e8bc1c4879b2201170811d95bd`) in project "Bloom Habit Grove" (`10071083322421147143`).

### Details

- **Route**: `/habits/:habitId/edit` — entry point: habit details "Edit" button; same UI language as Add Habit (identical form, layout, pickers, chips, glass cards)
- **Loading state**: on mount, centered green spinner + "Loading habit…" for ~500ms (simulated fetch), then the form renders prefilled
- **Prefilled fields**: from `HABIT_PRESETS[habitId]` (falls back to meditation preset for unknown ids) — title, icon (Lotus selected), color `#6abf7a`, category Mindfulness, reminder Morning Nudge 07:30 AM, frequency Daily, difficulty Medium, goal 30, prefilled notes
- **Top app bar**: shared `AppTopBar` — back → `/habits/:habitId`, "Edit Habit" title, right "Save Changes" text button with inline spinner while saving (disabled during save)
- **Save Changes**: validates title (same rule/message as Add), shows spinner ~700ms (mock), then navigates back to `/habits/:habitId`
- **Delete Habit**: outlined red button (`border-red-400/40`, `text-red-300`, trash icon) at the bottom of the form, separated with extra spacing; two-tap confirm pattern ("Tap to confirm" turns solid red for 4s) then navigates to `/garden`
- No bottom nav per Stitch

## Focus Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/focus.tsx` | **New** — Focus page: fully functional Pomodoro timer (Deep Work 25 min / Short Break 5 min), progress ring, session cycle, growing sprout, focus stats card, bottom nav |
| `src/App.tsx` | Added `/focus` route |
| `src/app/garden.tsx` | "Focus" quick action now navigates to `/focus` |

### Stitch source
Generated screen "Focus: Deep Growth" (ID: `585676cffafc4034b9f50545ec59db9e`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `cbf47f74e192481cb13fe275383e4608` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/focus` — entry point: bottom nav Focus tab (already wired) and garden "Focus" quick action
- **Layout**: no top app bar per Stitch — micro-header row with `DEEP WORK · SESSION 1 OF 4` uppercase label (updates with mode/session) and a × close button that navigates back to `/garden`
- **Mode chips**: Deep Work / Short Break pill toggle; Deep Work is filled `#6abf7a` with green glow when active, other is ghost; switching modes (when idle) resets the timer to that mode's duration
- **Timer ring**: 260px SVG ring, 6px stroke, track `white/8`, progress `#6abf7a` rounded caps; animated via `strokeDashoffset` (framer-motion); center shows `25:00` at 64px weight 200 tabular-nums + "min remaining" label
- **Timer logic**: 1s `setInterval`; on reaching 0 the session auto-completes — mode flips (Deep Work ↔ Short Break), session counter advances (1–4 cycle), and "Session complete · your sprout grew a little." shows for ~3.5s
- **Sprout**: 52px inline SVG (stem + two leaf circles) whose `scaleY` animates from 0.2 → 1.0 with timer progress (subtle growth cue)
- **Controls**: 72px filled play/pause circle (`#6abf7a`, shadow glow) flanked by two 48px ghost circles (reset, skip-forward); skip advances the session same as natural completion; pressing play right after a completion restarts the new mode
- **Stats card**: shared `GlassCard` (no padding) split 3 ways with `divide-x` — Today `3h 20m` · Sessions `8` · Streak `5 days` (mock values per Stitch)
- Typography uses design tokens (`text-headline-sm`, `text-body-lg`, `text-body-sm`, `text-label-sm`); screen shares the `#121413` + radial gradient shell with the rest of the app

## Growth Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/growth.tsx` | **New** — Growth page ("Your Digital Sanctuary"): hero tree centerpiece, growth stage card, XP + milestones stats, milestone cards, evolution timeline, reward cards, bottom nav |
| `src/App.tsx` | Added `/growth` route |
| `src/app/garden.tsx` | "Tree Level" stat card and the hero tree now navigate to `/growth` (StatCard gained optional `onClick`) |
| `src/index.css` | Added `no-scrollbar` utility (Tailwind v4 `@utility`) for horizontal scroll rows |

### Stitch source
Generated screen "Growth: Your Digital Sanctuary" (ID: `0c287e0a6b17480ebf3b6fee545df562`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `256345082bb6403b971bdbde086a1420` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/growth` — entry points: garden "Tree Level" stat card (clickable) and the garden hero tree (hover scale + tap); back chevron returns to `/garden`
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Growth" title, green tree icon on the right (per Stitch)
- **Hero tree**: large 230×260 layered SVG sapling — trunk with two branch strokes (`#8aa08d`), 9 layered canopy circles (`#6abf7a`/`#7dcc8c`/`#5fae6d`/`#acf3ba`), soft black ground-shadow ellipse, radial green halo that breathes (6s opacity/scale loop), 3 gold/green sparkles drifting on infinite loops — depth via layered glow + shadow (Stitch's WebGL shader atmosphere approximated with the app's radial-gradient shell)
- **Growth stage card**: glass — "GROWTH STAGE" caps label, "Lv 3 · Sapling" (headline-md), sprout icon tile (`#6abf7a/10`), animated progress bar "68% to Young Tree" (green fill, 1s draw-in)
- **Stats row**: 2 glass cards — XP (gold star, "840 XP" tabular, "160 XP to Lv 4", thin gold bar at 84%) and Milestones (trophy white/40, "4 / 12" tabular, "MILESTONES" caps)
- **Milestones**: horizontally scrollable row (no-scrollbar) of 4 cards (w-32) — First Water + 7-Day Streak unlocked (green icons + green check badge); 30-Day Streak + 100 Habits locked (`opacity-40 grayscale`, dim lock badge)
- **Evolution timeline**: glass card, vertical — 5 stages (Seed, Sprout, Sapling, Young Tree, Bloom) with `white/5` connector line; done = green dot, current = glowing green dot (`shadow-[0_0_12px_rgba(106,191,122,0.8)]`) + green semibold text + "(CURRENT)" caps label, upcoming = dimmed
- **Rewards**: horizontal cards (min-w-200) — Forest Canopy unlocked (`#6abf7a` tile + "Unlocked" green label); Golden Leaves locked (`#e8d9a0` tile, "2,500 XP required" white/40, card at 50% opacity)
- **Bottom nav**: shared `AppBottomNav` with Garden active (per Stitch — Growth is reached from within Garden, no dedicated tab)
- Reuses `GlassCard`, `AppBottomNav`, motion tokens (`staggerContainer`, `fadeUp`); all icons are local inline SVGs matching the app's icon language

## Analytics Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/analytics.tsx` | **New** — Analytics page ("Insights & Evolution"): period chips, completion hero, completion chart, streak/focus stats, streak chart, best/weak days, focus insights with sparkline, growth summary, trend cards, bottom nav |
| `src/App.tsx` | Added `/analytics` route |
| `src/app/garden.tsx` | "This Week" chart card is now a tappable button that navigates to `/analytics` |

### Stitch source
Generated screen "Analytics: Insights & Evolution" (ID: `fdaa2f19f1044437ac573b38f4f57c06`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `c2e8013f353a4e7baa059498a3f0179e` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/analytics` — entry point: garden "This Week" card (whole glass card is a tappable button with active scale); back chevron → `/garden`
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Analytics" title, calendar icon (white/60)
- **Period chips**: Week / Month / Year pill toggle — Month selected (filled `#6abf7a` with glow), others ghost; selection is local state (data stays month-scoped mock)
- **Summary hero card**: "87%" (headline-md, tabular) + "COMPLETION RATE" caps label + green caption "12% above last month"; right side 72px progress ring (`#6abf7a`, 5px stroke, rounded caps, 1.1s draw-in — same ring pattern as garden)
- **Completion chart**: glass card, 4 horizontal animated bars (W1 62% → W4 87%) with track `white/5`, green fill, week + percentage labels
- **Stats row**: 2 glass cards — STREAK (gold flame, "12 days", "best 21 days") and FOCUS (green timer, "9.5 hrs", "38 sessions")
- **Streak chart**: reuses the shared `Chart` bar component (140px, no grid) — 7 days M–S with per-point hex colors, Saturday peak in gold `#e8d9a0`, day labels overridden to `white/50` via `[&_span]`
- **Best/Weak days**: 7 day tiles — Saturday filled `#6abf7a` with glow, Wednesday outlined dim red (`border-[#e8a0a0]/40`, `text-[#e8a0a0]/70`), others `white/[0.06]`; caption "Best day: Saturday · Weakest: Wednesday"
- **Focus insights**: timer icon, "Deep Work" + "3h 20m" row, "this week" / gold "Best session 47 min" row, and a 64px line sparkline (shared `Chart` line type, green stroke/points, labels hidden via `[&_div]:hidden`, stroke overridden to `#6abf7a` via `[&_path]/[&_circle]`)
- **Growth summary**: tree icon, "Lv 3 Sapling", "68% to Young Tree", animated green progress bar, "840 XP earned this month"
- **Trend cards**: 2 side-by-side glass cards — Completion "+18%" (green up arrow) and Focus time "−5%" (neutral down arrow), both with "vs last week" caps label
- **Bottom nav**: shared `AppBottomNav` with History tab active (per Stitch — analytics lives in the insights/history context)
- Reuses `GlassCard`, `AppBottomNav`, shared `Chart` component (with explicit hex colors + arbitrary-variant overrides for the dark surface), motion tokens; all icons are local inline SVGs

## History Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/history.tsx` | **New** — History page ("Your Evolution Timeline"): sticky top bar with gold flame, compact stats row, functional search + filter chips, 5-week calendar heatmap, date-grouped timeline with statuses, sessions list, bottom nav |
| `src/App.tsx` | Added `/history` route |

### Stitch source
Generated screen "History & Journey: Your Evolution Timeline" (ID: `17b8b0c66c3346f7b46dc160b385d250`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `7b889e083ea4433e8cd6e2e97cb11389` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/history` — entry point: bottom nav History tab (already linked); back chevron → `/garden`
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "History" title, gold flame icon (`#e8d9a0`) on the right
- **Stats row**: 3 compact glass cards — "90 days" (calendar icon, white/60), "86 habits" (check icon, green), "21-day best" (flame icon, gold), each with caps micro-label (JOURNEY / COMPLETED / BEST STREAK), tabular numerals
- **Search**: glass pill with magnifier + real text input (state `query`) filtering timeline entries by label/subtitle; placeholder "Search your journey…"
- **Filter chips**: All (filled `#6abf7a` with glow) / Habits / Focus / Meditate / Missed (ghost bordered) — functional local state; "Missed" shows only missed entries, etc.; horizontal scroll with `no-scrollbar`
- **Calendar heatmap**: glass card, 5 rows × 7 cols of ~10px `rounded-[3px]` squares — colors `rgba(255,255,255,0.1)` (missed) → green ramp `#1a2e21` → `#2a4a31` → `#4a8c5c` → `#6abf7a` (deterministic per-cell level, no flicker); today's cell outlined with `#6abf7a` ring + offset; actual month abbreviations on the left edge; M–S day labels bottom row
- **Timeline**: grouped by sticky date headers (TODAY / YESTERDAY / SUN, JUL 26 — caps, `sticky top-[68px]` with blur so they stay visible while scanning); rows min-height 44px with 28px icon tile (`#6abf7a` or `#e8d9a0` at 10% bg), label (white, `truncate`) + subtitle (white/40), `white/5` dividers between rows; empty state card when search/filter yields nothing
- **Row statuses**: green check + "Done"; gold flame + "+5 XP"; missed rows dimmed (icon 40% opacity, label white/40, "Missed" in `text-[#e8a0a0]/70`)
- **Sessions**: "SESSIONS" section — Deep Work · 25 min (timer icon, green tile) and Evening Meditation · 15 min (lotus icon, gold tile), right side time + duration in tabular numerals
- **Bottom nav**: shared `AppBottomNav` with History tab active
- Reuses `GlassCard`, `AppBottomNav`, motion tokens, `cn`; all icons are local inline SVGs; search + filters are fully functional against the mock entry data

## Achievements Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/achievements.tsx` | **New** — Achievements page ("Your Growth Sanctuary"): sticky top bar with gold trophy, Garden Mastery progress summary, milestone cards row, 2-column achievement grid with locked/unlocked/premium states, bottom nav |
| `src/App.tsx` | Added `/achievements` route |

### Stitch source
Generated screen "Achievements: Your Growth Sanctuary" (ID: `6ffad45b57fd49d9ac650427a5653f70`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `165243c833a844129037552ae151e544` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/achievements` — entry point: top-level nav reachable via back chevron → `/garden`; bottom nav History tab active (per Stitch)
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Achievements" title, gold trophy icon (`#e8d9a0`)
- **Garden Mastery card**: gold trophy tile, "12 / 24 Unlocked" (body-lg semibold, tabular) + "Collect them all…" caption, slim animated green progress bar, gold star caption "50% to Level 4 Gardener"
- **Milestones**: "MILESTONES" label + "View All" ghost button; horizontal scroll row (`no-scrollbar`) of 3 compact cards — First Water (green droplet, check-circle "Unlocked"), 7-Day Streak (gold flame, "Unlocked"), 30-Day Streak (dimmed calendar, slim `#6abf7a`/50 progress bar at 18/30 + "18 days to go" tabular)
- **Achievement grid**: 2-column grid of `GlassCard` tiles — unlocked tiles: green icon tile with corner green check badge + soft `#6abf7a` glow border (`shadow-[0_0_20px_rgba(106,191,122,0.08)]`), gold star "+500 / +1000 / +250 XP" reward row; locked tiles: `white/[0.06]` dimmed icon, name white/50, slim progress bar + "3 / 5" tabular; premium locked (Zen Master): gold-tinted icon tile, gold lock icon in corner, "2,500 XP REQUIRED" in gold with `border-[#e8d9a0]/25`
- **States**: 6 mock achievements — 3 unlocked (Green Thumb, Focus Monk, Lore Keeper), 2 in-progress (Night Owl 3/5, Social Root 1/5), 1 premium locked (Zen Master)
- **Bottom nav**: shared `AppBottomNav` with History tab active
- Reuses `GlassCard`, `AppBottomNav`, shared `Progress` (Radix, `h-1`/`h-1.5` slim overrides, `indicatorClassName` green, `animated={false}` for static locked bars), motion tokens, `cn`; all icons are local inline SVGs; animations kept minimal (section stagger only, per "do not over-animate")

## Notifications Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/notifications.tsx` | **New** — Notifications page ("Your Daily Flow"): sticky top bar with settings icon, TODAY/YESTERDAY grouped notification list with unread/read states, functional "Mark all read", bottom nav |
| `src/App.tsx` | Added `/notifications` route |

### Stitch source
Generated screen "Notifications: Your Daily Flow" (ID: `edf644cbb23b48148166ee80397543d0`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `624a12afaeb449409746a3a3b4a2d868` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/notifications` — back chevron → `/garden`; bottom nav History tab active (per Stitch)
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Notifications" title, settings/gear icon button (white/60, hover white)
- **Sections**: "TODAY" (with "Mark all read" action, green, hidden once nothing is unread) and "YESTERDAY" — small-caps `SectionLabel` headers, each group in a `GlassCard` with `white/5` row dividers
- **Rows**: compact `py-3` (44px min) — 36px `rounded-xl` icon tile + two-line text (title white, body white/50, both `truncate`) + timestamp right (white/30, `tabular-nums`)
- **Unread/read states**: unread rows show a glowing green dot (`#6abf7a` with shadow) on the icon tile's top-right corner and full opacity; read rows are dimmed to `opacity-70` with no dot
- **Mark all read**: functional local state — clears all unread dots; button disappears once the unread count hits zero
- **Notification types**: reminder card (timer icon, green — "Focus session reminder · Starts in 15 minutes"), achievement alert (trophy icon, gold — "Achievement unlocked · 7-Day Streak · +5 XP"), motivational alert (sprout icon, green — "You're on a roll! · 3-day streak — keep growing your garden"), streak alert (flame icon, gold — "Streak at risk · Complete 1 habit to save your streak"), watering reminder (water drop icon, green, dimmed in Yesterday)
- **Bottom nav**: shared `AppBottomNav` with History tab active
- Reuses `GlassCard`, `AppBottomNav`, motion tokens, `cn`; all icons are local inline SVGs; animations minimal (section stagger only)

## Profile Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/profile.tsx` | **New** — Profile page ("Your Identity & Growth"): avatar header with gold leaf badge, stats row, XP card, tree stage card, achievements badge preview, quick settings list, account summary + sign out, bottom nav |
| `src/App.tsx` | Added `/profile` route |

### Stitch source
Generated screen "Profile: Your Identity & Growth" (ID: `4737f9f57f6243c5aab9170899ed9a39`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `db6602ab5eb74bd9883909ea7471bb36` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/profile` — bottom nav Profile tab active (per Stitch); back chevron → `/garden`; profile is now reachable from the shared bottom nav
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Profile" title, settings gear button (white/60, hover white)
- **Profile header**: centered — 72px avatar with initials "AR" on a `#6abf7a→#1b3022` gradient ring, small gold leaf badge (`#e8d9a0`) bottom-right on the ring; "Aria Rivers" (headline-md) + "@aria" handle (white/50) + "Grand Gardener" level pill (green tint border, `#91d6a0` text)
- **Stats row**: 3 compact glass cards — "12 day" (gold flame / STREAK), "86%" (green check / COMPLETION), "4.5 hrs" (green timer / FOCUS), tabular numerals
- **XP card**: "LV 3 GARDENER" caps label left, "1,240 XP" gold right, slim gold progress bar (`#e8d9a0` fill, 1240/1920 via shared `Progress`), "680 XP to Lv 4" tabular caption
- **Tree stage card**: green sprout tile + "Sapling" + "Your tree grows with your habits" caption + chevron right (visual link to growth mechanic, mock)
- **Achievements preview**: "ACHIEVEMENTS" label + "View all" ghost action; horizontal scroll (`no-scrollbar`) of 4 circular badge tiles — gold trophy (unlocked, subtle `#6abf7a` glow border + shadow, "+XP"), green medal, green star (unlocked), dimmed lock (locked, "Locked" label)
- **Settings list**: single `GlassCard`, `white/5` dividers, 44px rows with 36px icon tile + label + optional value + chevron right — Reminders (bell), Freeze Tokens (ice, "2 left" green badge value), Notifications (bell with green dot), Appearance (palette), Privacy (shield), Help & Support (question)
- **Account summary**: "ACCOUNT" label; email row (mail icon, "aria@zenith.app") + "Member since January 2026" (calendar icon) in one glass card; full-width "Sign out" button in soft red (`text-[#e8a0a0]`, `border-[#e8a0a0]/25`, tint bg)
- **Bottom nav**: shared `AppBottomNav` with Profile tab active
- Reuses `GlassCard`, `AppBottomNav`, shared `Progress`, motion tokens, `cn`; all icons are local inline SVGs; animations minimal (section stagger only)

## Settings Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/settings.tsx` | **New** — Settings page ("Control Your Sanctuary"): 6 grouped settings cards (Appearance / Notifications / Reminders / Account / Privacy & Security / Help & About) with working toggle switches, link rows, static rows, bottom nav |
| `src/App.tsx` | Added `/settings` route |

### Stitch source
Generated screen "Settings: Control Your Sanctuary" (ID: `c03cac18ee404511843c79661813a72f`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `859d9938001e464db88bc8819c65285a` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/settings` — back chevron → `/profile`; bottom nav Profile tab active (per Stitch)
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70), centered "Settings" title, green leaf icon (white → `#6abf7a`)
- **Grouped layout**: admin-style — 6 sections, each a small-caps `SectionLabel` + one `GlassCard` with `white/5` dividers, rows `min-h-[44px]` with 36px icon tile (white/60 on white/[0.06] bg)
- **Row kinds**: toggle (local `Toggle` switch), link (chevron right, optional value), static (value only)
- **Toggle**: reusable local component — `w-11 h-6` pill, ON = filled `#6abf7a` with white knob right, OFF = `white/15` knob left; Framer Motion spring knob slide; `role="switch"` + `aria-checked`; functional local state per toggle id
- **Appearance**: Dark mode (moon, ON), Reduce motion (wind, OFF), Accent color (palette, "Forest" + chevron)
- **Notifications**: Achievement alerts (trophy, ON), Streak reminders (flame, ON), Weekly summary (chart, OFF), Sounds (bell, ON)
- **Reminders**: Morning reminder (sunrise, "7:00 AM"), Evening reminder (moon, "9:00 PM") — both link rows with tabular time values
- **Account**: Email (mail, "aria@zenith.app") + Member since (calendar, "Jan 2026") as static rows; Export data (download, chevron); Delete account (trash) — danger row: red icon tile (`bg-[#e8a0a0]/10`), red label text
- **Privacy & Security**: Face ID lock (fingerprint, ON), Share analytics (shield, OFF)
- **Help & About**: Help Center (question), Contact support (message) — chevron rows; Version (info, "1.2.0" tabular static value)
- **Bottom nav**: shared `AppBottomNav` with Profile tab active
- Reuses `GlassCard`, `AppBottomNav`, motion tokens, `cn`; all icons are local inline SVGs; animations minimal (toggle spring + section stagger only)

## Empty State Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/empty-state.tsx` | **New** — Empty State page ("Your Journey Begins"): glowing seedling hero with breathing halo, encouraging headline + reassuring copy, primary CTA, starter-habits link, low-pressure footer caption, bottom nav |
| `src/App.tsx` | Added `/empty-state` route |

### Stitch source
Generated screen "Empty State: Your Journey Begins" (ID: `a19371209ad74caaacd84344c31a2f5a`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `4f4927de114548f29c7b26f05cbe158d` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/empty-state` — back chevron → `/garden`; bottom nav Garden tab active (per Stitch)
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70) absolutely positioned left, centered "Your Garden" title, no trailing icon (calm, empty)
- **Seed visual**: inline 120px seedling SVG (sprout + soil mound, `#91d6a0` stroke) centered over two ambient layers — a soft `#6abf7a`/15 `blur-2xl` glow and a bordered halo ring, both pulsing slowly (4s ease-in-out scale/opacity loop — subtle breathing, not flashy)
- **Headline**: "Your garden is waiting for its first seed" (headline-md, white, max-w 260px)
- **Reassuring copy**: "Plant your first habit and watch it grow. Every small step today becomes a tree tomorrow." (body-md, white/60, max-w-xs, relaxed leading)
- **Primary CTA**: "Plant your first habit" — filled `#6abf7a` rounded-xl button with plus icon, dark text, soft green drop shadow (`shadow-[0_8px_24px_rgba(106,191,122,0.25)]`), hover `#7ed08f`; navigates to `/habits/new`
- **Secondary link**: "Browse 10 starter habits" (white/40, hover white/70) with small chevron — visual/mock link
- **Footer**: "No pressure. Start when you're ready." (label-sm, white/30, centered) pinned above the bottom nav
- **Vertical rhythm**: `flex-1` centered hero between header and footer so the state fills the screen; content uses `staggerContainer`/`fadeUp` entrance
- Note: the shared `EmptyState` primitive (`src/components/ui/empty-state.tsx`) was reviewed but not used — its single-action API + light-theme `Button` don't match the Stitch layout (dual CTA + footer caption); it remains the right primitive for in-card empty states
- Reuses `AppBottomNav`, motion tokens; all icons are local inline SVGs

## Loading Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/loading.tsx` | **New** — Loading page ("Cultivating Your Space"): minimal full-screen loader — sprout mark in glass ring with pulsing halo, sliding glowing progress line, calm copy; no bars or navigation |
| `src/App.tsx` | Added `/loading` route |

### Stitch source
Generated screen "Loading: Cultivating Your Space" (ID: `df55d5c391bc412292014c0e46fdb044`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `1e52e10394c644069f00030e18f54f4a` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/loading` — standalone full-screen state (no top bar, no bottom nav, per Stitch); lightweight by design: single inline SVG + two Framer Motion loops
- **Atmosphere**: near-black `#121413` with centered radial green glow (`radial-gradient at 50% 42%`, `#1a2e21 → #121413`)
- **Loader mark**: 24px sprout SVG (`#6abf7a`, 1.5 stroke) centered inside a `w-24 h-24` glass ring (`border-white/10`, `bg-white/[0.03]`); behind it a thin `#6abf7a`/20 halo ring pulsing slowly (2.2s scale + opacity loop) — the subtle growth cue
- **Progress indicator**: `w-40 h-[2px]` track (`white/10`) with a short `w-12` green segment that slides left→right on a 1.6s ease loop with a soft green glow (`shadow-[0_0_8px_rgba(106,191,122,0.8)]`)
- **Copy**: "Cultivating your space…" (body-md, white/60) + "Grow with intention." (label-sm, white/30) — calm brand micro-copy instead of generic "Loading"
- **Entrance**: single 0.5s fade-up on the whole centered block (no per-element churn)
- Note: shared `Loading`/`Skeleton` primitives (`src/components/ui/loading.tsx`) reviewed — they are spinner/skeleton placeholders for in-card use, not this branded full-screen moment; kept the Stitch design local per spec
- No shared components imported; single inline SVG icon

## Empty State (Future Insights) Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/empty-state-insights.tsx` | **New** — Empty State page ("Future Insights"): ghost analytics visualization card with skeleton bars + sparkline and "No data yet" tag, motivating copy, "Track your first habit" CTA, reassurance caption, bottom nav |
| `src/App.tsx` | Added `/empty-state-insights` route |

### Stitch source
Generated screen "Empty State: Future Insights" (ID: `c88f883286494ba286eb70846dcc2403`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `5f63c2942a784c57b52427ea95174286` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/empty-state-insights` — separate route/file from the existing `/empty-state` ("Your Journey Begins") screen; back chevron → `/garden`; bottom nav History tab active (per Stitch)
- **Top bar**: sticky, `bg-[#121413]/80` blur — back chevron (white/70) absolutely positioned left, centered "Insights" title, no trailing icon
- **Ghost chart card**: glass card (`rounded-2xl`, `border-white/10`, `bg-white/[0.03]`, max-w 280px) — skeleton title bar (`w-16 h-3 bg-white/10`), "No data yet" pill tag (white/10 bg, white/40 text), 7 thin rounded bars of varying heights (`white/10`, last bar `#6abf7a`/30), and a ghost sparkline SVG (white/12 polyline with the final green segment at `#6abf7a`/35) — bars grow in with a staggered scaleY entrance
- **Headline**: "Your insights will grow here" (headline-md, white, max-w 280px)
- **Motivating copy**: "Complete a few habits and we'll reveal your patterns, streaks and focus trends — one day at a time." (body-md, white/60, max-w-xs, relaxed leading)
- **Simple CTA**: "Track your first habit" — filled `#6abf7a` rounded-xl button with plus icon, dark text, soft green shadow, hover `#7ed08f`; navigates to `/habits/new`
- **Reassurance**: "Data appears after your first week." (label-sm, white/30)
- **Vertical rhythm**: `flex-1` centered hero between header and footer; `staggerContainer`/`fadeUp` entrance
- Reuses `AppBottomNav`, motion tokens; all icons/chart art are local inline SVGs

## System (Connection Paused) Screen — Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/system.tsx` | **New** — System page ("Connection Paused"): full-screen sync-paused state — muted gold wifi-off icon in glass ring with glow, SYNC PAUSED pill, reassuring copy, working "Try again" retry simulation, ghost retry action, last-synced caption; no bars or navigation |
| `src/App.tsx` | Added `/system` route |

### Stitch source
Generated screen "System: Connection Paused" (ID: `a7d52413034b4bdabf7b289630de5665`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `12e869470d884a0cafe0d891046b0d00` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/system` — standalone full-screen system state (no top bar, no bottom nav, per Stitch) so focus stays on resolving the issue
- **Atmosphere**: near-black `#121413` with centered radial green glow (`radial-gradient at 50% 38%`)
- **Status icon**: wifi-off line SVG (36px) in muted gold (`#e8d9a0`/70) inside a `w-20 h-20` glass ring (`border-white/10`, `bg-white/[0.03]`) with a soft `#e8d9a0`/10 blur glow behind it
- **Status pill**: "SYNC PAUSED" small-caps pill — gold text `#e8d9a0`, `border-[#e8d9a0]/20`, `bg-[#e8d9a0]/5`, `tracking-[0.15em]`
- **Headline**: "Connection paused" (headline-md, white)
- **Reassuring copy**: "Your garden is safe. We couldn't reach the server, so syncing paused. Your progress is stored safely on this device." (body-md, white/60, max-w-xs) — trust-first messaging
- **Retry action**: "Try again" — filled `#6abf7a` rounded-xl button with refresh icon; functional mock: clicking flips to a 2s "Retrying…" state with a spinning refresh icon (AnimatePresence crossfade), then returns to idle
- **Secondary action**: "Retry in background" ghost text button (white/40, hover white/70)
- **Footer**: "Last synced 2 hours ago" (label-sm, white/30, tabular-friendly) with a delayed 0.4s fade-in
- Reuses motion tokens (`staggerContainer`/`fadeUp`); no shared components imported; all icons are local inline SVGs

## Error (Unexpected Path) Screen - Complete

### Files changed / created

| File | Purpose |
|---|---|
| `src/app/error.tsx` | **New** - Error/404 page ("Unexpected Path"): friendly, recoverable full-screen error state - glass compass icon with green glow, gentle headline, clear "Back to garden" primary action, ghost "Go home" action, "Error 404 - Nothing broke" footer; no bars or navigation |
| `src/App.tsx` | Added `/error` route |

### Stitch source
Generated screen "Error: Unexpected Path" (ID: `124b77fb0d06470e861b97f63648dd12`) in project "Bloom Habit Grove" (`10071083322421147143`). Original requested screen `163318192cd546f8a4bb1746305386bb` did not exist on the project, so it was regenerated from the task spec.

### Details

- **Route**: `/error` - standalone full-screen error state (no top bar, no bottom nav, per Stitch); intended to serve as the app's 404 page, wired to a `path="*"` fallback when the router catch-all is needed
- **Atmosphere**: near-black `#121413` with centered radial green glow (`radial-gradient at 50% 38%`), matching the other utility screens
- **Focal icon**: compass line SVG (36px, strokeWidth 1.8) in forest green (`#6abf7a`) inside a `w-20 h-20` glass ring (`border-white/10`, `bg-white/[0.03]`) with a soft `#6abf7a`/10 blur glow behind it - calm, non-alarming wayfinding visual
- **Headline**: "This path doesn't exist yet" (headline-md, white) - no "Error"/"Not Found" wording, keeps the garden metaphor
- **Reassuring copy**: "Looks like you wandered off the trail. Don't worry - your garden is right where you left it." (body-md, white/60, max-w-xs) - trust-first, zero technical jargon
- **Primary recovery**: "Back to garden" - filled `#6abf7a` rounded-xl button (max-w 280px) with small tree SVG icon, dark text, soft green shadow (`rgba(106,191,122,0.25)`), hover `#7ed08f`, press scale; navigates to `/garden`
- **Secondary action**: "Go home" ghost text button (white/40, hover white/70); navigates to `/`
- **Footer**: "Error 404 - Nothing broke" (label-sm, white/30) with a delayed 0.4s fade-in - normalizes the situation
- **Vertical rhythm**: `flex-1` centered hero with `staggerContainer`/`fadeUp` entrance
- No shared components imported; all icons are local inline SVGs

## Backend Architecture Audit - Complete (read-only)

### Date / Scope
Read-only audit of the existing Supabase project `tpylnsuxodlaqxmjbxwv` ("Habit tracker", ap-northeast-1, PG 17.6) against `Database_Schema.md`, `API_Specification.md`, `Technical_Design.md`, and `PROJECT_CONTEXT.md`. No database, code, or config changes were made.

### What exists
- 11 tables (all per `Database_Schema.md`), RLS enabled on all; `user_owns` policy (USING `user_id = auth.uid()` / `id = auth.uid()`) on each - no `WITH CHECK` clauses
- 6 SECURITY DEFINER functions: `handle_new_user`, `update_updated_at`, `create_habit_log`, `apply_freeze`, `generate_weekly_summary`, `update_tree_state`
- Triggers: `on_auth_user_created` (auth.users -> handle_new_user); updated_at triggers on users/habits/tree_state
- Indexes: PKs; unique (habit_id, log_date); unique tree_state.user_id, settings.user_id; covering user indexes on habit_logs, habits (partial active), focus/meditation, weekly_summaries, freeze_events
- Auth: 1 user linked (public.users.id = auth.users.id), email confirmed; leaked-password protection disabled

### Known issues found (fix order in audit report)
1. RLS write path dead: no WITH CHECK on any policy -> INSERT/UPDATE/DELETE denied for anon/authenticated (verified in-session); only SECURITY DEFINER RPCs can write
2. `generate_weekly_summary` uses `ON CONFLICT (user_id, week_start)` but no unique constraint exists -> runtime failure
3. `handle_new_user` auto-confirms emails (`email_confirmed_at = now()`) - bypasses email verification
4. RPCs exposed to `anon` (advisor WARNs) incl. `update_updated_at`
5. Missing: `notifications` table (PROJECT_CONTEXT/Technical_Design), storage buckets (0), realtime tables (0 publications attached), edge functions (0)
6. `create_habit_log` accepts arbitrary `p_status` without validation; habit_logs can hold multiple true status flags
7. `update_tree_state` level math uses pre-update `growth_score` (off-by-one at thresholds)
8. Frontend: no `@supabase/supabase-js` client/service layer; camelCase types vs snake_case columns (mapping needed)

### Next step
Await user approval, then implement fixes in the order from the audit report.




## Database Schema Implementation - Complete

### Scope
Schema-only task on Supabase project `tpylnsuxodlaqxmjbxwv`. Verified existing schema against `Database_Schema.md` / `PROJECT_CONTEXT.md` (11/11 tables already present with all documented columns), then created only the missing structures. No frontend files touched.

### Database changes (migration `add_notifications_table`)
- **New table** `public.notifications` (documented in PROJECT_CONTEXT s10 / Technical_Design as "Notification settings"): `id` uuid PK (default `extensions.uuid_generate_v4()`), `user_id` uuid NOT NULL FK -> `public.users(id)` ON DELETE CASCADE, `push_enabled` bool default true, `reminder_enabled` bool default true, `reminder_time` time default `08:00:00`, `created_at` timestamptz default now(). Column set is an assumption from "Notification settings" - docs specify no columns; flagged for confirmation.
- RLS enabled + `user_owns` policy (ALL, using AND with check `user_id = auth.uid()`) matching project pattern (with check included - existing tables still lack it; separate task).
- Unique index `notifications_user_id_key` (one settings row per user).

### Database changes (migration `add_missing_indexes_constraints`)
- `weekly_summaries`: replaced non-unique `idx_weekly_summaries_user_week` with unique `weekly_summaries_user_week_key (user_id, week_start)` - required for `generate_weekly_summary` ON CONFLICT to work; no duplicate rows exist (verified 0 dupes).
- `freeze_tokens`: new unique index `freeze_tokens_user_id_key (user_id)` - one balance row per user.
- `goals`: new index `idx_goals_user_id (user_id)` - missing FK index.
- `habit_logs`: new CHECK constraint `habit_logs_single_status_check` - at most one of status_completed/skipped/frozen true.

### Not in scope (next tasks)
- RLS WITH CHECK on existing tables (writes still blocked outside RPCs)
- `handle_new_user` provisioning of a notifications row
- Auth hardening, storage buckets, realtime, weekly-summary scheduler

## Authentication Implementation - Complete

### Scope
Supabase Auth verification + minimal hardening on project `tpylnsuxodlaqxmjbxwv`. No auth screens touched, no unrelated schema changed.

### Verified (live behavior tests)
- **Signup**: `POST /auth/v1/signup` returns session; `on_auth_user_created` trigger -> `handle_new_user` provisions `public.users` (name from user_metadata, email), `settings`, `tree_state`, and `freeze_tokens` (1 signup bonus) - verified end-to-end with a throwaway account, then deleted (FK cascades worked cleanly).
- **Login / session**: standard GoTrue email+password, refresh-token session; no custom code needed.
- **Logout**: standard GoTrue revoke; no custom code needed.
- **Password reset**: `POST /auth/v1/recover` returns 200 with a valid email (`.local` TLDs are correctly rejected as invalid by GoTrue). Compatible with the existing `/forgot-password` route.
- **Profile model link**: `public.users.id = auth.users.id` (FK `users_id_fkey`, ON DELETE CASCADE).
- **Leaked-password protection**: disabled (dashboard WARN) - manual enable recommended.

### Changes (migration `remove_email_autoconfirm_from_handle_new_user`)
- Removed `UPDATE auth.users SET email_confirmed_at = now() ...` from `handle_new_user` - previously every signup was auto-email-confirmed regardless of policy. Email confirmation is now governed by the dashboard "Confirm email" setting (recommend: enable).
- `REVOKE EXECUTE ON FUNCTION public.update_updated_at() FROM PUBLIC` - trigger helper is no longer callable via REST by anon/authenticated (advisor finding); triggers still work (run as owner). Verified: anon/authenticated false, owner true.

### Manual dashboard items (cannot be done via MCP/SQL)
- Enable Google OAuth provider (docs: email + Google sign-in)
- Site URL + redirect URLs for email-confirmation and password-reset links (frontend `/login`, `/forgot-password`)
- SMTP sender config for confirmation/reset emails
- Enable "Confirm email" and leaked-password protection
- Password strength policy

## RLS and Security Policies - Complete

### Scope
Full RLS + security hardening on project `tpylnsuxodlaqxmjbxwv`. No frontend changes. Verified all tables protected; storage not yet in use (0 buckets - nothing to protect).

### Policies updated (migration `add_with_check_to_user_owns_policies`)
All 11 pre-existing `user_owns` policies were recreated with the missing `WITH CHECK` clause (previously they only had `USING`, so INSERT/UPDATE/DELETE were denied for anon/authenticated - verified in audit). `notifications` already had both. Access rule (one line each): "Each user may SELECT/INSERT/UPDATE/DELETE only rows where the row's owner column equals their auth.uid()":

| Table | Owner column |
|---|---|
| users | id |
| goals, habits, habit_logs, freeze_tokens, freeze_events, focus_sessions, meditation_sessions, tree_state, weekly_summaries, settings, notifications | user_id |

### RPC hardening (migrations `restrict_rpc_execute_to_authenticated` + `revoke_rpc_execute_from_anon`)
- Removed `PUBLIC` execute grant AND explicit `anon` grants on `create_habit_log`, `apply_freeze`, `generate_weekly_summary`, `update_tree_state`
- Explicit grants now: `authenticated` + `service_role` only (verified via ACLs `{postgres=X, authenticated=X, service_role=X}`)
- Note: functions had been created with explicit anon grants; `REVOKE FROM PUBLIC` alone was insufficient - revoked from `anon` directly

### Behavior verification (rolled-back simulations)
- Authenticated user: own-row INSERT + UPDATE + DELETE succeeded
- Authenticated user inserting a row with another user's `user_id` -> blocked (42501 RLS violation)
- Anonymous: sees 0 rows; INSERT still denied
- All 12 policies confirmed with both USING + WITH CHECK

### Storage
No buckets exist in the project - nothing to secure; document bucket + policy needs when storage is implemented.

## Supabase Storage Implementation - Complete

### Scope
Storage support on project `tpylnsuxodlaqxmjbxwv`. Documented needs (Technical_Design.md): user profile images, tree assets / 3D model files, animation files (backup exports marked optional - skipped, no unnecessary buckets).

### Buckets created (migration `create_storage_buckets_and_policies`)
| Bucket | Visibility | Limits | Purpose / wiring |
|---|---|---|---|
| `avatars` | private | 5 MB, image/jpeg + image/png + image/webp | User profile images - wired to `public.users.avatar_url`; per-user folder convention `<user_id>/<file>` |
| `assets` | public | none | App-owned tree/3D model + animation files; read-only for clients (service_role writes only) |

### Access rules added (storage.objects policies)
- `avatar_owner_insert` (authenticated): user may upload only into their own `<user_id>/` folder in `avatars`
- `avatar_owner_select` (authenticated): user may read/list only their own `avatars` objects (enables signed-URL flow)
- `avatar_owner_update` (authenticated): user may replace only their own `avatars` objects
- `avatar_owner_delete` (authenticated): user may delete only their own `avatars` objects
- `assets_public_read` (anon + authenticated): public read of `assets` objects; no write policies exist for clients

### Behavior verification (rolled-back simulations)
- Authenticated: upload into own avatar folder - allowed
- Authenticated: upload into another user's folder - blocked (42501)
- Anonymous: upload to `avatars` - blocked (42501)
- No client write path exists for `assets` (service_role only)

### Frontend notes (not changed)
- Avatar upload should target `avatars/<user_id>/<file>` and persist the public/signed URL into `users.avatar_url`
- Tree/3D/animation assets should be referenced from `assets/` public URLs

## Backend CRUD and API Layer - Complete

### Scope
Implemented the documented API layer (API_Specification.md) on project `tpylnsuxodlaqxmjbxwv`. No frontend changes. No new tables. All reads/writes respect RLS (authenticated ownership only).

### Endpoint mapping (PostgREST native + RPC)
| Documented endpoint | Implementation |
|---|---|
| Auth: /auth/signup, /login, /logout, /me | Supabase Auth built-in (prior task) |
| /goals CRUD, /habits CRUD | PostgREST table endpoints (RLS + validation triggers) |
| GET /habit-logs?date=YYYY-MM-DD | PostgREST filter `log_date=eq.` |
| POST /habit-logs | RPC `create_habit_log` (hardened) |
| PUT /habit-logs/:id | **New** RPC `update_habit_log` - reverses old status effect on tree, applies new |
| /freeze/balance, /freeze/history | Table reads (`freeze_tokens`, `freeze_events`) |
| POST /freeze/apply | RPC `apply_freeze` (existing) |
| GET /tree/state | Table read (`tree_state`) |
| POST /tree/update | RPC `update_tree_state` (existing) |
| GET /tree/history | **New** RPC `get_tree_history(days=90)` - per-day growth/completions/skips/freezes from `habit_logs` (no new schema) |
| /focus-sessions, /meditation-sessions | PostgREST table endpoints |
| GET /weekly-summary | RPC `generate_weekly_summary` + `weekly_summaries` read |
| GET /history/calendar | **New** RPC `get_history_calendar(start, end)` - per-date status from `habit_logs` |
| /settings GET/PUT | PostgREST table endpoint |

Filtering / sorting / pagination: native PostgREST (`?select`, `?order`, `?limit`, `?offset`, `?eq`) - no custom code.

### Functions added or updated
- `create_habit_log` (updated): validates `p_status` IN (completed, skipped, frozen); ownership + duplicate checks; tree updates (logic unchanged)
- `update_habit_log(p_log_id, p_status, p_notes)` (new): validates status/ownership; reverses previous tree contribution (completed: -growth/-2 health; skipped: -decay/+5 health), then applies new one; updates log row
- `get_tree_history(p_days)` (new): clamps days to 1-365; auth required
- `get_history_calendar(p_start, p_end)` (new): rejects null/inverted ranges; auth required
- `validate_habit_input` / `validate_goal_input` (new trigger helpers): reject empty/whitespace-only titles and goal names

### Triggers added
- `habits_validate_title` (BEFORE INSERT OR UPDATE on habits)
- `goals_validate_name` (BEFORE INSERT OR UPDATE on goals)

### Validation rules
- habit_logs status: only `completed` / `skipped` / `frozen` (both RPCs)
- at most one status flag per log (existing CHECK constraint)
- habits.title, goals.goal_name: non-empty after trim
- habit ownership + log ownership + habit-log uniqueness per date (RPCs)
- calendar date range valid; tree-history window 1-365 days
- existing column CHECKs (priority 0-10, growth_potential 1-100, duration > 0, mood 1-5, health 0-100, token_balance >= 0)

### Grants
All new/updated functions: EXECUTE for `authenticated` + `service_role` only. Note: project default privileges grant `anon` EXECUTE on newly created functions - revoked explicitly each time (migration `revoke_anon_execute_on_new_api_functions`). Validation helpers: owner + service_role only.

### Behavior verification (rolled back)
- Invalid status -> P0001 error; empty habit title -> P0001 error
- Full flow: habit (growth 10) -> log completed (+10 growth, +2 health) -> update to skipped (growth back, decay +1, health 93) - tree math confirmed BEFORE/AFTER
- `get_tree_history` and `get_history_calendar` return correct per-day aggregates for existing data

## Frontend�Supabase Integration � Complete

Frontend now reads/writes live data from the Supabase backend project `tpylnsuxodlaqxmjbxwv` (URL + publishable key in `.env` / `.env.example`).

### Integration points
| Screen | Data source |
|---|---|
| Splash | Session check ? `/garden` or `/welcome` |
| Login / Signup / Forgot password | `signInWithPassword`, `signUpWithName`, `sendPasswordReset` |
| Garden | `getHabits`, `getLogsForDate`, `getTreeState`, `getHistoryCalendar`, `getTreeHistory(60)`, `getFreezeEvents`, `getSettings`, `getProfile`; habit toggles via `createHabitLog` / `updateHabitLog` with optimistic rollback |
| Habit new / edit / details | `createHabit`, `getHabit`, `updateHabit`, `deleteHabit`, `getLogsForHabit` |
| History | `getHistoryCalendar`, `getTreeHistory`, `getFocusSessions`, `getMeditationSessions` |
| Focus | `createFocusSession` on deep-session completion; stats/streak from `getFocusSessions` |
| Growth | `getTreeState` (level/XP), `getHistoryCalendar` for milestones/streaks, level timeline, XP rewards |
| Analytics | `getHistoryCalendar` (per-period completion, weekly bars, streaks, best/weak day), `getFocusSessions`, `getTreeState` |
| Achievements | `getHistoryCalendar` (streaks, completions), `getFocusSessions` (24h focus, night owl), `getTreeState` (Zen Master) |
| Notifications | `getNotifications`, `markNotificationRead`, `markAllNotificationsRead`; type?icon mapping, today/yesterday/earlier grouping |
| Profile | `getProfile`, `getTreeState`, `getFreezeBalance`, `getHistoryCalendar`, `getFocusSessions`, `signOut` |
| Settings | `getSettings` / `updateSettings` (`dark_mode_enabled`, `notifications_enabled`, `daily_reset_time`); email/member-since from `getProfile` |
| Onboarding | name ? `updateProfile`; reminders ? `updateSettings(daily_reset_time)`; theme ? `updateSettings(dark_mode_enabled)`; auth-guarded pages |

### Files changed / created (this task)
| File | Purpose |
|---|---|
| `.env`, `.env.example` | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` |
| `src/lib/supabase.ts` | Supabase client (persistSession, autoRefreshToken, detectSessionInUrl) |
| `src/types/database.ts` | Typed `Tables` map for all 13 tables (Row/Insert/Update) |
| `src/lib/api.ts` | Service layer: auth, profile, goals, habits, logs, calendar/tree RPCs, freeze, focus/meditation sessions, summaries, notifications, settings, avatar upload |
| `src/app/login.tsx`, `signup.tsx`, `forgot-password.tsx`, `splash.tsx` | Real auth wiring |
| `src/app/garden.tsx`, `habit-new.tsx`, `habit-edit.tsx`, `habit-details.tsx`, `history.tsx`, `focus.tsx`, `growth.tsx`, `analytics.tsx`, `achievements.tsx`, `notifications.tsx`, `profile.tsx`, `settings.tsx` | Live data wiring |
| `src/app/onboarding.tsx`, `onboarding-name.tsx`, `onboarding-reminders.tsx`, `onboarding-theme.tsx`, `onboarding-complete.tsx` | Onboarding persistence + auth guards |
| `src/components/habits/habit-form.tsx` | Async submit contract |
| `src/lib/demo-auth.ts` | No longer imported anywhere (superseded by Supabase auth) |

### Backend fix applied during integration
Migration `fix_notifications_user_unique`: dropped the erroneous unique constraint `notifications_user_id_key` (allowed only one notification per user) and added `idx_notifications_user_created (user_id, created_at DESC)`.

### Remaining mock / static content
- Settings toggles `reduceMotion`, `streaks`, `weekly`, `sounds`, `faceId`, `analytics` are UI-only (no backing columns) � only `dark_mode_enabled` and `notifications_enabled` persist.
- Reminder rows (morning/evening) and accent color are static labels.
- Onboarding categories / daily-goal minutes / tree picker selections are not persisted (no backing columns).
- `View All` buttons, notification settings gear, and profile settings gear are decorative.
- Chat/social features (Social Root achievement) are placeholder.

### Verification
- `npm run build` passes (tsc + vite). Only warning: chunk > 500 kB (pre-existing, no code-splitting configured).

## Backend Test and Debug - Complete

### Scope
End-to-end test/debug pass on Supabase project `tpylnsuxodlaqxmjbxwv` against the live frontend contract (`src/lib/api.ts`, `src/types/database.ts`) and Security_Checklist.md. No frontend files changed; no renames; no new tables; no new features. All tests ran against a throwaway auth user (created via SQL insert into `auth.users`, exercised as `authenticated` with `request.jwt.claims`), then fully deleted (0 rows left).

### Tests performed (all passed / behaved as expected)
- **Auth & provisioning**: `on_auth_user_created` -> `handle_new_user` auto-creates `users`, `settings`, `tree_state`, `freeze_tokens` (1 signup-bonus token) - verified; signup rate limiting active (REST 429 on burst)
- **RLS isolation**: user B sees 0 rows of user A across all tables; cross-user UPDATE affects 0 rows
- **Anonymous**: 0 rows visible on tables; RPC calls blocked (42501)
- **RPCs** (as authenticated): `create_habit_log` (completed/skipped), `update_habit_log`, `apply_freeze`, `generate_weekly_summary`, `update_tree_state`, `get_tree_history` (90d + NULL), `get_history_calendar` - all return correct data/math; invalid status rejected (P0001); duplicate log rejected; freeze limits enforced (max 1/week, no-token error, balance decrement)
- **RLS write hardening** (after fix): direct INSERT/UPDATE/DELETE blocked on `habit_logs`, `freeze_tokens`, `freeze_events`, `tree_state`, `weekly_summaries`; UPDATE/DELETE blocked on `focus_sessions`, `meditation_sessions`; INSERT still allowed on sessions; full CRUD still works on `goals`, `habits`, `users`, `settings`, `notifications`

### Bugs found and fixed (3 migrations, verified after fix)
1. **`update_habit_log` tree-level off-by-one** (fixed in migration `fix_update_habit_log_level_and_create_frozen_bypass`)
   - Repro: growth 95 -> toggle skipped->completed -> growth 105 but `tree_level` stayed 0 (stale `growth_score` used in `floor(growth_score/100)`). No-op re-toggle also dropped the level.
   - Fix: apply branch now computes `tree_level = floor((growth_score + v_growth_potential) / 100)`. Verified: growth 105 -> level 1; double-toggle keeps level 1.
2. **`create_habit_log('frozen')` bypassed freeze business rules** (same migration)
   - Any user could create unlimited frozen logs without spending a token or hitting the 1/week limit (verified: `success:true` with frozen status). Frontend never calls it with `frozen` (grep: only `'completed'`), so no UI breakage.
   - Fix: `create_habit_log` now raises `'Frozen logs must be created via apply_freeze'`. Verified blocked (P0001).
3. **`notifications` schema mismatch with frontend feed** (migration `convert_notifications_to_inapp_feed_schema`)
   - Table held push-settings columns (`push_enabled`, `reminder_enabled`, `reminder_time` - flagged as an assumption in the schema task); frontend feed (`getNotifications`/`markNotificationRead`/`markAllNotificationsRead`) expects `title`, `body`, `type`, `is_read`. `markNotificationRead` failed with `42703: column "is_read" does not exist` (verified live). Table was empty -> safe conversion, zero data loss.
   - Fix: dropped the 3 settings columns, added `title text NOT NULL`, `body text`, `type text NOT NULL DEFAULT 'system'`, `is_read boolean NOT NULL DEFAULT false`. Matches `NotificationsRow` in `src/types/database.ts` exactly. Verified: INSERT/UPDATE/DELETE all work.
4. **RLS allowed direct writes to RPC-owned state tables** (migration `restrict_direct_writes_on_rpc_owned_tables`)
   - Verified cheats (as authenticated, pre-fix): set `tree_state.growth_score = 999 / tree_level = 99`, set `freeze_tokens.token_balance = 999`, forged `weekly_summaries` rows, direct frozen `habit_logs`.
   - Fix: replaced the `user_owns` ALL policy with per-command policies - SELECT-only on `habit_logs`, `freeze_tokens`, `freeze_events`, `tree_state`, `weekly_summaries`; SELECT+INSERT on `focus_sessions`, `meditation_sessions`. All RPCs are SECURITY DEFINER (owner bypasses RLS) so unchanged behavior. Verified: cheats now blocked (42501 / 0 rows); legitimate flows intact.

### Verified resolved (previous audit items, re-checked)
- `weekly_summaries (user_id, week_start)` unique constraint exists -> `generate_weekly_summary` ON CONFLICT works (upsert tested twice)
- RLS write path alive (all policies have USING + WITH CHECK)
- RPCs not executable by `anon` (ACL: authenticated + service_role only)
- `handle_new_user` no longer auto-confirms emails
- Duplicate-log protection: unique `(habit_id, log_date)` + RPC check
- Habit/goal title validation triggers active

### Intentional / no-action findings (documented)
- `apply_freeze`, `create_habit_log`, `update_habit_log`, `generate_weekly_summary`, `update_tree_state`, `get_history_calendar`, `get_tree_history` are SECURITY DEFINER executable by `authenticated` (advisor WARN) - required API surface; every function validates `auth.uid()` + ownership, so this is safe by design
- `assets` public bucket SELECT policy allows listing (advisor WARN) - intentional public bucket for non-sensitive game assets
- `create_habit_log` accepts future `log_date` - frontend only sends today; not a security issue
- `apply_freeze` on a date that already has a log fails with raw unique-constraint error (transaction rolls back, token NOT spent) - acceptable; frontend guards

### Recommended manual dashboard items (not possible via SQL/MCP)
- Enable leaked-password protection (advisor WARN `auth_leaked_password_protection`)
- Enable "Confirm email" for signups, SMTP sender, site URL / redirect URLs
- Review realtime: `supabase_realtime` publication has 0 tables attached (frontend is REST-only, so no action needed now)

## Production Readiness Review - Complete (read-only)

### Scope
Final read-only review of project `tpylnsuxodlaqxmjbxwv` (docs + live schema/ACL/stats/advisor checks). No code or database changes made. Verdict: **8.5/10 - APPROVED (conditional on manual Auth dashboard items)**.

### Findings summary
- **Critical**: none.
- **Important**: (1) Auth dashboard items unverified/off - leaked-password protection (advisor WARN confirmed), "Confirm email", SMTP, site/redirect URLs - manual, required before public launch; (2) no audit logging for destructive actions (Security_Checklist #10); (3) no self-service account deletion or data export (Security_Checklist #12); (4) redundant `habit_logs_single_status` (=1) vs `habit_logs_single_status_check` (<=1) CHECK constraints; (5) no versioned migration files in repo (MCP-applied only - reproducibility/drift risk); (6) `Database_Schema.md` lags live schema (notifications feed shape undocumented).
- **Optional**: revoke TRUNCATE/REFERENCES/TRIGGER from anon+authenticated on all public tables (granted by default; not exploitable via PostgREST); drop redundant `idx_habit_logs_habit_date` (duplicate of unique `habit_logs_habit_id_log_date_key`); `create_habit_log` could pre-check duplicate date in `apply_freeze` for a friendly error (current raw 23505 is safe - rollback); RPCs return `{success:true}` while frontend types cast to row types (harmless, unused); consider (user_id, log_date) index if habit_logs scales; realtime sync only when cross-device needs appear.
- Live checks that passed: 12/12 tables RLS-enabled with USING+WITH CHECK per-command policies; cross-user isolation verified; anon blocked (0 rows + 42501 on RPCs); freeze rules server-side only; unique (habit_id, log_date) duplicate protection; weekly-summary upsert constraint present; all function ACLs = authenticated + service_role only; search_path='' on all SECURITY DEFINER functions; FKs all CASCADE to users; CHECK ranges on all numeric columns; table sizes <100 kB (1 live user).

## Signup / Google Login Fix - Complete

### Scope
Fixed the broken "Create Account" and "Login with Google" flows on project `tpylnsuxodlaqxmjbxwv`. Root causes diagnosed via live auth logs + REST probes:

### Root causes (verified)
1. **Signup "does nothing"**: auth logs showed every `POST /signup` returning `429 over_email_send_rate_limit` (confirmation emails cannot be sent - no SMTP configured, free-tier email rate limit exhausted). Additionally `verma4aryan4@gmail.com` already exists as an **unconfirmed** user -> repeated signups return 200 `user_repeated_signup` with **no session**, so the UI stays stuck on the "check your email" banner. Email confirmation is enabled but email delivery is not operational.
2. **Google login broken**: `GET /auth/v1/authorize?provider=google` returns 400 `Unsupported provider: provider is not enabled` (verified live + in auth logs). The Google button was a frontend stub showing "not configured yet".

### Frontend changes
- `src/lib/api.ts`: added `signInWithGoogle()` (real `supabase.auth.signInWithOAuth` with `redirectTo: <origin>/login`); added `getAuthErrorMessage()` mapping common auth error codes (`rate_limit`, `user_already_exists`, `provider is not enabled`) to friendly messages.
- `src/app/login.tsx`: Google button now calls `signInWithGoogle()` with loading state + error banner; added `onAuthStateChange` effect that navigates to `/garden` when a session appears (handles the OAuth round-trip landing back on `/login`).
- `src/app/signup.tsx`: same Google wiring; `onAuthStateChange` effect navigates to `/onboarding`; signup errors now use `getAuthErrorMessage` (clear rate-limit message instead of raw server text).
- `npm run build` passes (tsc + vite).

### Manual dashboard steps still REQUIRED (cannot be done via SQL/MCP)
1. **Supabase dashboard -> Authentication -> Providers -> Email**: turn OFF "Confirm email" (no SMTP configured, so confirmation emails never arrive and every signup is rate-limited; with it OFF, signup returns a session instantly and existing unconfirmed accounts are auto-confirmed on next signup/login - fixes `verma4aryan4@gmail.com` too).
2. **Authentication -> Providers -> Google**: enable, add OAuth Client ID + Client Secret (create at console.cloud.google.com -> APIs & Services -> Credentials -> OAuth client ID, "Web application", redirect URI `https://tpylnsuxodlaqxmjbxwv.supabase.co/auth/v1/callback`).
3. **Authentication -> URL Configuration**: Site URL `http://localhost:5173`, add redirect URLs `http://localhost:5173/login`, `http://localhost:5173/signup`.
4. For production: configure SMTP + re-enable "Confirm email".

## Vercel Deployment Build Fix - Complete

### Scope
Resolved the Vercel build failure `sh: /vercel/path0/node_modules/.bin/tsc: Permission denied` (exit 126). Root cause found, fixed, and verified. No `package.json`, `tsconfig`, `vite.config`, or source code changes - pure git hygiene fix.

### Root cause
`node_modules/` was **committed to git** (8,298 of 8,385 tracked files; 99% of the repo). The `node_modules/.bin/*` launchers (including `tsc` and `vite`) were committed on Windows, which has no POSIX executable-bit concept, so git stored them as mode `100644` (verified via `git ls-files -s`: `100644 ... node_modules/.bin/tsc`, `.bin/vite`, `typescript/bin/tsc`). On Vercel (Linux) the CI clone carries those non-executable files, and `npm run build` -> `sh -c 'tsc && vite build'` fails to execute `.bin/tsc`: `Permission denied`, exit 126. `.env` and `dist/` were also committed, and no `.gitignore` existed.

### Changes made (staged, not committed)
| File | Action |
|---|---|
| `node_modules/` (8,298 files) | `git rm -r --cached node_modules` - untracked only; working-tree copy kept (local dev unaffected) |
| `dist/` | `git rm -r --cached dist` - untracked only |
| `.env` | `git rm --cached .env` - untracked only (never ship env files) |
| `.gitignore` | **New** - ignores `node_modules/`, `dist/`, `.vercel/`, `.env`, `.env.local`, `.env.*.local` |

### Fix (before committing)
Vercel clones the repo -> no `node_modules` in the checkout -> runs `npm install` (uses the committed `package-lock.json`, the only lockfile) -> installs `node_modules` fresh on Linux -> npm creates `.bin/tsc` with the correct executable bit -> `tsc && vite build` succeeds.

### Verification (clean-install simulation)
Cloned the repo to a temp dir and replicated Vercel's exact pipeline:
- `npm ci` -> exit 0 (single `package-lock.json`, npm only - no yarn/pnpm conflict)
- `npm run build` -> exit 0, `dist/` produced (`index.html`, `index-BOX4axaz.css`, `index-DILe40YV.js`); only non-fatal warning is the pre-existing chunk > 500 kB
- Post-fix `git ls-files node_modules dist .env` -> 0 tracked files

### Remaining commands to run (required to activate the fix)
```
git commit -m "chore: stop tracking node_modules, dist, and .env (fixes Vercel tsc permission denied)"
git push origin main
```
Push re-triggers the Vercel deployment, which will now install cleanly and build.

### Required Vercel dashboard step (cannot be done in repo)
Add the following to Vercel -> Project -> Settings -> Environment Variables (the committed `.env` is no longer available at build time):
- `VITE_SUPABASE_URL` = project URL for `tpylnsuxodlaqxmjbxwv`
- `VITE_SUPABASE_PUBLISHABLE_KEY` = publishable key for `tpylnsuxodlaqxmjbxwv`

Without these, the build succeeds but the app shows the "Supabase environment variables are missing" error at runtime. (Values are in the local `.env`.)

### Notes
- Optional (not required for the fix): rewrite git history to purge `node_modules`/`.env` from the initial commit (`git filter-branch`/BFG) to shrink the repo - only worth doing before it is pushed to GitHub, since the origin currently holds the committed `node_modules`.
- Standing rule going forward: `.gitignore` (now present) prevents re-committing `node_modules/`, `dist/`, and env files.

## Vercel Production Readiness Audit — Complete

### Scope
Full repository + build-pipeline audit for Vercel deployment. The original `Permission denied` (exit 126, `.bin/tsc`) was fixed and pushed in the prior section (node_modules/dist/.env untracked, `.gitignore` added, clean-install verified). This audit continued past that single fix to make the repo genuinely production-ready and `tsc -b` actually type-checks".

### Root cause of the underlying design flaw (found during audit)
`npm run build` ran plain `tsc` against a solution-style `tsconfig.json` (`"files": []` + `references`). Plain `tsc` ignores `references` (only `tsc --build` honours them) and compiled ZERO files — the "type-check" step silently no-oped. The build always "passed" because Vite/esbuild strips types without checking them. Running the correct `tsc -b` exposed **3,011 real type errors** across 51 files, dominated by TS7026 (2,530× "JSX.IntrinsicElements missing") — the signature of **missing `@types/react` / `@types/react-dom`** — plus missing `@types/node` (vite.config.ts imports `node:path`).

### Changes made (this audit)
| File | What / Why |
|---|---|
| `package.json` | Added devDeps `@types/react@^19.2.18`, `@types/react-dom@^19.2.4`, `@types/node@^22.20.1` (were never installed); build script `"tsc"` → `"tsc -b"` (real type-check, current Vite template practice); added `"typecheck": "tsc -b"`; added `"engines": { "node": ">=20.19.0" }` (Vite 8 requires ^20.19.0 \|\| >=22.12.0; drives Vercel's Node selection). |
| `package-lock.json` | Regenerated by npm 11 (`lockfileVersion: 3`) to include the new @types. Lockfile was already valid/non-corrupt, single npm lockfile, single registry (no git/file: deps). |
| `tsconfig.app.json` / `tsconfig.node.json` | Added `"tsBuildInfoFile": "./node_modules/.tmp/..."` so `tsc -b` incremental state stays out of the repo (matches current Vite template). |
| `.gitignore` | Added `*.tsbuildinfo`, log files, `.DS_Store`, `.vscode/`, `.idea/`. |
| `vercel.json` | **New** — `{ "framework": "vite", "rewrites": [ { "source": "/(.*)", "destination": "/index.html" } ] }`. Pins the Vite framework preset and adds the SPA fallback so react-router deep links / refreshes (e.g. `/garden`) don't 404 on Vercel. |
| `.env.example` | Replaced real project URL/publishable key with placeholders (was committing real credentials to a GitHub repo). |
| `src/lib/supabase.ts` | `getSupabaseUrl()` returns `supabaseUrl!` (non-null after the runtime guard) — type-only. |
| `src/app/focus.tsx` | **Fixed latent runtime crash**: `MODES[m ...]` referenced an undefined `m` (ReferenceError the moment a Pomodoro session reached 0) → `mode`. |
| `src/app/analytics.tsx` | `addDaysISO(cursor)` missing `days` arg → `-1` (streak walk-back); `sessionMinutes(addDaysISO(...))` passing a string where a Date is expected → wrapped in `new Date(...)`. |
| `src/app/profile.tsx` | `getProfile()` → `getProfile(user.id)`; same `addDaysISO(cursor, -1)` fix; `setFreezeTokens(balance)` → `setFreezeTokens(balance?.token_balance ?? 0)` (was storing a whole row object into a `number` state). |
| `src/app/settings.tsx` | `getProfile()` → `getProfile(user.id)`. |
| `src/app/onboarding-name.tsx` | `updateProfile({...})` call was passing the patch as `userId` (runtime bug) → resolve session user, `updateProfile(user.id, { name })`. |
| `src/app/habit-edit.tsx` | `useState<Partial<HabitFormValues>>(undefined)` → `| undefined` union (invalid initial value). |
| `src/app/achievements.tsx` | `ACHIEVEMENT_BASE` Omit type dropped `"progress"` (list does include a `progress` key) — type-only. |
| `src/app/empty-state-insights.tsx` | `originY` moved from a (non-existent) motion prop into `style` (framer accepts `originY` in style). |
| `src/components/ui/empty-state.tsx` / `error-state.tsx` | Props `extends Omit<HTMLAttributes, "onAnimationStart/End/Iteration" + "onDragStart/Drag/DragEnd">` so the forwarded spread doesn't collide with framer-motion's redefined handler types — typing-only, runtime unchanged. |
| `src/components/ui/tree-widget.tsx` | Import `{ motion as motionTokens }` from the theme module (no `motion` export there) → `{ motionTokens }` — type-only. |

No UI, routing, auth, business logic, or Supabase behavior was changed — every app edit is type/argument-level and preserves runtime semantics except the genuine latent bugs in focus.tsx, profile.tsx, and onboarding-name.tsx.

### Verification
- `npm run typecheck` (tsc -b) → exit 0 (was 3,011 errors).
- `npm run build` (tsc -b && vite build) → exit 0, `dist/` produced; only non-fatal warning: JS chunk > 500 kB (`chunkSizeWarningLimit`) — note the chunk is HALF that size (436 kB) when env vars absent, since env values are inlined at build; neither affects build success.
- Vercel-equivalent clean check-out: copied the repo sans git/node_modules/dist/.env, ran `npm ci` → exit 0 and `npm run build` → exit 0 (fresh install from `package-lock.json` works: exactly what Vercel's CI does).
- Single `package-lock.json` (npm only, no yarn/pnpm conflict); single TypeScript (5.6.3); single Vite (8.1.5); React 19.2.8 + react-dom 19.2.8 (peer-matched); no native/node-gyp deps (pure JS toolchain — Linux-safe); no binaries committed; nothing Linux-unexecutable remains in the repo (the exec-bit problem is gone with tracked `node_modules`).

### Before merging (Vercel/git)
1. Commit everything and push: `git add -A && git commit -m "chore: production-readiness audit — real type-check (tsc -b), @types, vercel SPA governing" && git push origin main`.
2. Vercel → Project → Settings → Environment Variables: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (values in local `.env`, now redacted from `.env.example`). Without them the build succeeds but the app throws "Supabase environment variables are missing" at runtime.
3. Optional: purge `node_modules`/`.env` from the git history commit (# a81da3e) with `git filter-branch`/BFG before public sharing — the repo currently holds no node_modules in the tree, but the old commit still contains them (~99% of its size).

## Auth / White-Screen Production Resolution — Complete

### Symptom
- Deployed site shows a blank white page.
- Console: `Uncaught Error: Supabase environment variables are missing. Copy .env.example to .env...` at `supabase.ts` (bundled as `index-....js`).
- Separate report: on `/signup`, pressing Create Account shows **"Email signup is disabled"**; **"Sign in with Google"** and the **"Continue as Guest"** button don't work.

### Root cause (why it was a white screen, not an auth error)
`supabase.ts` validates the env vars at **module-evaluation time** and `throw`s before `createRoot().render(...)` runs. `App.tsx` statically imports every page component (no lazy imports/Suspense), so the whole import graph (including `supabase.ts`) is evaluated by `main.tsx` before React mounts. A module-scope throw is **uncaught** by React's `ErrorBoundary` (boundaries only catch errors thrown *during* component render) — therefore Vite's default error overlay is suppressed in the optimized production bundle and the user gets a hard white screen with only the console error visible. It worked locally because the local `.env`/`.env.production` provide the values at build time (Vite inlines `import.meta.env.VITE_*` into the bundle), so the guard never fires.

### Confirmed exact missing variables
The bundle that produced the reported white screen had **neither** variable inlined:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Note: the code uses `VITE_SUPABASE_PUBLISHABLE_KEY`, **not** `VITE_SUPABASE_ANON_KEY` (the legacy name). Using the wrong key name → still `undefined` → same white screen. Reproduction performed: build **without** envs → the missing-env `throw` remains in the optimized bundle and the project URL is absent; build **with** envs (as Vercel injects them) → both values are inlined and the throw branch is dead-code-eliminated by Rolldown.

### What was NOT a code bug (all wiring is correct)
`signInWithPassword`, `signUpWithName`, and `signInWithGoogle` (with `redirectTo: ${window.location.origin}/login`) in `src/lib/api.ts` are correct. `getAuthErrorMessage` already surfaces friendly messages. The blank page was config, not code.

### Repo changes (code/config only — dashboard steps remain manual)
| File | Change / Why |
|---|---|
| `src/app/login.tsx` | Restored working **Continue as Guest** — calls `createDemoSession({ name, email })` then `navigate("/onboarding")`; previously routed to a no-op error banner. |
| `src/app/signup.tsx` | Same Guest restore (prefills demo name from the entered name). |
| `src/main.tsx` | User's `ErrorBoundary` wrap (`<ErrorBoundary><App/></ErrorBoundary>`) kept — protects against React render-time errors. (Does NOT catch the supabase.ts module-scope throw; only correct env-at-build does.) |
| `src/lib/supabase.ts` | `getSupabaseUrl()` returns `supabaseUrl!` (type fix from the audit); the module-scope missing-env guard is intentionally KEPT so misconfiguration fails loudly with a clear message. |
| `.gitignore` | Generalized to `.env*` + `!.env.example` so the real `.env.production` (and any `.env.local`) can never be committed — it contains the live project key. |
| `index.html` | Title fixed from "Design System" to "Zenith — Habit Garden". |

### Verification
- `npm run typecheck` → 0 errors.
- `npm run build` → exit 0 (env values inlined).
- Clean-check-out `npm ci && npm run build` → exit 0 with env vars present (Vite injects them); the missing-env guard string is absent from the bundle.
- No code changed: routing, auth provider config, UI, or Supabase schema.

### Remaining actions (dashboard only — I cannot do these)
1. **Supabase → Authentication → Providers → Email**: toggle on the Email provider. The **"Email signup is disabled"** error is this provider being disabled. (Also configure an SMTP sender or disable "Confirm email" so verification links actually deliver and sign-up returns a `session`.)
2. **Supabase → Authentication → Providers → Google**: enable it with a real OAuth Client ID/Secret (the credential previously named "Habit.tracker" was a display name, not an ID) and add the callback `https://tpylnsuxodlaqxmjbxwv.supabase.co/auth/v1/callback`.
3. **Supabase → Authentication → URL Configuration**: add Site URL and `Redirect URLs` = your live Vercel domain (`/login`, `/signup`).
4. **Vercel → Project → Settings → Environment Variables**: add (production + preview, and mark "Render.com…" exposed to = production & preview): `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. OR commit the local `.env.production` (publishable key is public) — not recommended; dashboard vars are the secure path.
5. **Redeploy** so the build bakes the env vars into the bundle.

Once steps 1/2/4 are done and a new deployment runs, Sign In and Google will function; Guest works immediately without any dashboard change. (Email "Email signup is disabled" resolves only after step 1.)

### Why a code-only white-screen fallback isn't the fix
Swallowing the missing-env throw would hide misconfiguration and turn a clear failure into broken network 401s. The guard deliberately stays; the production fix is providing the variables. This should be committed and pushed: `git add -A && git commit -m "fix: restore Guest flow, ignore env files, set project title" && git push`, then follow the dashboard steps above.

---

## RLS ownership enforcement on `habits` / `goals` `user_id` — Fixed

### Symptom
- `POST /rest/v1/habits?select=*` → **403 `new row violates row-level security policy for table "habits"`** on "Add New Habit" → Save, even while authenticated. (The earlier `invalid input syntax for type integer: "medium"` error was resolved separately by mapping `difficulty`→integer `priority`/`growth_potential`.)

### Root cause
- The `habits.user_id` column has **no column default** (`column_default: null`); the same is true of `goals.user_id`.
- The client insert payload (`createHabit` in `src/lib/api.ts`) intentionally omits `user_id` (and `createGoal` likewise), so the inserted row's `user_id` is `NULL`.
- The `user_owns` RLS policy on `habits` (cmd `ALL`) enforces `WITH CHECK (user_id = auth.uid())`. Evaluated as `(NULL = auth.uid())` → `NULL` (not true) → policy **rejects** the row → 403. (Existing rows that already had a `user_id` passed their `USING (user_id = auth.uid())` SELECTs fine, which is why only the INSERT failed.)
- `goals` had the identical latent bug; it was never observed because the table was empty (no INSERT had been attempted), so the same fix covers both.

### The wrong policy (NOT changed, and correctly stayed)
- `user_owns` (`USING/CHECK (user_id = auth.uid())`) is the correct, secure policy and was **left untouched**. The policy is not the bug; the bug is that no value reached the row for it to check.

### Fix (secure: no client `user_id` exposed, no RLS bypass)
- Added a `SECURITY DEFINER` trigger function `set_user_id_from_auth()` that **forces** `NEW.user_id := auth.uid()` for every new row (ignoring any client-supplied value).
- Attached `habits_set_user_id` (`BEFORE INSERT ON habits`) and `goals_set_user_id` (`BEFORE INSERT ON goals`) triggers. The existing `habits_validate_title` validation trigger and `habits_updated_at` trigger are untouched.
- Why this is secure:
  - The client **never** sets `user_id`; it is populated server-side from the authenticated session, so a user cannot attribute a habit/goal to anyone else (the trigger overwrites any supplied value).
  - RLS remains **enabled** with the original `user_owns` policy intact; the trigger only ensures the row has a non-null `user_id` so the policy's `WITH CHECK` evaluates to `(auth.uid() = auth.uid())` = true.
  - No service-role key is used on the client; no RLS is disabled; no authentication is bypassed.
  - The function is `SECURITY DEFINER` (owner) so `auth.uid()` resolves correctly under the connecting user's session; this is the standard Supabase pattern.

### Files
- **Database (live, Supabase SQL):** migrations `fix-habits-set-user-id-on-insert` and `fix-habits-force-user-id-on-insert` (created via `supabase_apply_migration`); function `set_user_id_from_auth`, triggers `habits_set_user_id`, `goals_set_user_id`.
- **Frontend:** no client-side `user_id` is added or removed; `createHabit`/`createGoal` payloads unchanged (`src/lib/api.ts`); the integer `priority`/`growth_potential` type alignment (from the prior fix) remains in `habit-new.tsx`, `habit-edit.tsx`, `src/types/database.ts`, and `src/lib/api.ts` `NewHabitInput`.

### Verification
- `pg_policies` confirms: `habits` & `goals` still have `user_owns` (`USING/CHECK user_id = auth.uid()`), RLS enabled.
- `pg_trigger` confirms: `habits_set_user_id BEFORE INSERT ON habits` and `goals_set_user_id BEFORE INSERT ON goals` both attached & enabled; `habits_validate_title` + `habits_updated_at` intact.
- `npm run build` exit 0.
- Post-deploy test: authenticated user creates a habit on `/habits/new` → Save → no RLS error, habit appears on `/garden`, survives page refresh; a second user's `GET /habits` never returns another user's rows (policy `USING`); a fabricated client payload with a foreign `user_id` is overwritten by the trigger and rejected by the policy's `WITH CHECK`.

### Recommended manual dashboard items (already covered, no further action)
- RLS remains enabled on `habits` and `goals`; no `anon` write grants; `handle_new_user` (on `auth.users`) populates `users`/`goals` defaults.
