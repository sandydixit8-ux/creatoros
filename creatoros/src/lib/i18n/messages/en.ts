// English dictionary (default locale) — Phase 1 es/fr translation keys.

export const messages = {
  // nav
  "nav.features": "Features",
  "nav.product": "Product",
  "nav.pricing": "Pricing",
  "nav.blog": "Blog",
  "nav.faq": "FAQ",
  // CTAs
  "cta.startFree": "Start for Free",
  "cta.seePricing": "See Pricing",
  "cta.signIn": "Sign in",
  // footer links
  "footer.allInOne": "All-in-one platform",
  "footer.linktree": "Linktree alternative",
  "footer.kajabi": "Kajabi alternative",
  "footer.sellDigital": "Sell digital products",
  "footer.bookings": "Bookings",
  "footer.podcast": "Podcast monetization",
  "footer.coachBooking": "Coach booking",
  "footer.terms": "Terms",
  "footer.privacy": "Privacy",
  "footer.refundPolicy": "Refund Policy",
  "footer.cookiePolicy": "Cookie Policy",
  "footer.contact": "Contact",
  "footer.sampleCreator": "Sample creator page",
  // homepage hero
  "home.heroH1": "Your Creator Business.",
  "home.heroH1Sub": "One Powerful Workspace.",
  "home.heroSub": "Plan content, grow your audience, manage partnerships, and understand your business from one connected platform.",
  // pricing page
  "pricing.h1": "Simple, transparent pricing",
  "pricing.sub": "Start free. Upgrade when you grow. Cancel anytime.",
  // FAQ (8 items: q/a)
  "faq1q": "How do I get started?",
  "faq1a": "Create a free account at /auth/register — no card required. You set up your workspace and can publish a bio page within minutes.",
  "faq2q": "What can I build with CreatorOS?",
  "faq2a": "All nine modules are live: bio pages, a digital store, courses, bookings, email campaigns, a community, analytics, a leads CRM and the AI Strategy Coach.",
  "faq3q": "How does billing work?",
  "faq3a": "Start free forever. Paid plans (Starter $9 / £7, Creator $19 / £15, Pro $49 / £39, Business $99 / £79 per month) include applicable taxes, so the price at checkout is the price charged. INR pricing is available in-app. Upgrade, downgrade or cancel anytime from Settings → Billing.",
  "faq4q": "Who owns my data?",
  "faq4a": "You do. Export your data anytime from Settings → Privacy, and delete your workspace when you are done. Analytics are first-party — there is no cross-site tracking.",
  "faq5q": "What is the refund policy?",
  "faq5a": "Purchases are covered by a 14-day refund window — see our Refund Policy for details.",
  "faq6q": "How do I get support?",
  "faq6a": "Use the in-app support ticket, or email support@usecreatoros.co. We respond within 5 business days.",
  "faq7q": "Can I use my own domain?",
  "faq7a": "Yes — custom domains are available on the Creator plan and above.",
  "faq8q": "What are AI credits and how do limits work?",
  "faq8a": "The AI Strategy Coach analyzes your platform data and returns a scored growth plan. Each run uses AI credits (10 on Free, up to unlimited on Business). Results are AI-generated guidance, not financial advice.",
  // auth forms (register)
  "auth.regName": "Name",
  "auth.regNamePh": "Your name or brand",
  "auth.regEmail": "Email",
  "auth.regEmailPh": "you@example.com",
  "auth.regPassword": "Password",
  "auth.regPasswordPh": "At least 8 characters",
  "auth.regCreate": "Create account",
  "auth.regConsent": "I agree to the Terms of Service and Privacy Policy.",
  "auth.regHelper": "We keep your data secure and request consent before storing any contact information.",
  // auth forms (login)
  "auth.loginWelcome": "Welcome back",
  "auth.loginSub": "Log in to your CreatorOS workspace",
  "auth.loginForgot": "Forgot your password?",
  "auth.loginCreateAccount": "Create an account",
  // forgot password
  "auth.forgotSend": "Send reset link",
  "auth.forgotSuccess": "If that email has a CreatorOS account, a reset link is on its way. It expires in 60 minutes.",
  // reset password
  "auth.resetNewPassword": "New password",
  "auth.resetConfirm": "Confirm new password",
  "auth.resetSet": "Set new password",
  // verify email
  "auth.verifyVerified": "Your email is verified. You can continue to the dashboard.",
  // legal shell
  "legal.draft": "Draft pending legal review.",
  "legal.lastUpdated": "Last updated: {date}",
  // homepage additional sections
  "home.trust1": "9 modules in one workspace",
  "home.trust2": "Free forever plan — no card required",
  "home.trust3": "First-party analytics — no cross-site tracking",
  "home.trust4": "Your data, exported anytime",
  "home.why1": "Fragmented workflows",
  "home.why2": "Scattered analytics",
  "home.why3": "Disconnected monetization",
  "home.workflow1": "Create",
  "home.workflow2": "Publish",
  "home.workflow3": "Grow",
  "home.workflow4": "Monetize",
  "home.workflow5": "Analyse",
  "pricing.note": "Plan prices are billed monthly and include applicable taxes, so the amount shown at checkout is the amount charged. US prices are $9–$99, UK prices £7–£79 and India ₹749–₹7,499 per month. The 14-day refund window is described in the Refund Policy.",
  "home.guidesIntro": "Learn before you launch",
  "cta.finalStart": "Start free — no card required.",
  "cta.finalSub": "Set up your workspace in minutes and publish your first creator page today.",
  "cta.finalAction": "Create your free account",
} as const;

export type Messages = typeof messages;
