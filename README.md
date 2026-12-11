# TOONORA Website — Starter Project

A responsive bilingual (Bangla/English) React + Vite frontend for TOONORA.

## Run locally or in Replit
1. Open this folder in Replit (Create App / Import from ZIP).
2. Replit should detect the Vite project. If needed, open Shell and run:
   `npm install`
   `npm run dev`
3. Open the generated web preview.

## Included
- Responsive landing page
- Bangla / English language toggle
- General and Islamic cartoon studio entry points
- Feature and sample pricing sections
- Demo access-request form (saved only in browser localStorage)

## Important limitations
This is a frontend starter, not a production service.
- No real user authentication or secure admin approval yet.
- No database or server-side access control yet.
- No AI story, voice, animation, MP4 rendering, or YouTube upload API connected.
- No bKash, Nagad, or Google Play Billing integration.
- Prices are placeholders and must be reviewed before launch.
- Do not collect real payment details or rely on localStorage for security.

## Production steps
1. Connect Supabase Auth and database with server-side role checks and RLS.
2. Build a secure admin approval workflow.
3. Add AI generation backend and job/credit ledger.
4. Integrate approved payment providers and verify payments server-side.
5. Add Google Play Billing for eligible Android digital purchases.
6. Test privacy, security, billing and content moderation before launch.
