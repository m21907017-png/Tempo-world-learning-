# Tempo Learning

A starter application for Tempo, a learning platform for software engineering, AI, machine learning and digital marketing.

## Included
- Responsive React + Vite website starter
- Course discovery, category filters and search
- Express API starter
- Supabase client setup using environment variables

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your Supabase anon key to `.env`.
5. In one terminal run `npm run server`.
6. In another terminal run `npm run dev`.

## Important
The course cards currently use sample data. Authentication, database tables, payments, video lessons and certificate issuing are not implemented yet. Never put a Supabase service-role key in frontend code or commit `.env` to GitHub.
