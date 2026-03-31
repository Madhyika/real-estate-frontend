# Real Estate Frontend

A Next.js frontend for browsing real estate listings.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create or update `.env.local` in the frontend root:

   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   NEXT_PUBLIC_USER_ROLE=user  # or 'admin' to see internal notes
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in the browser

## Features

- Property search with filters (price, beds, baths, type, suburb, keyword)
- Paginated results list
- Property detail pages
- Role-aware display (admins see internal notes)
- URL-synced search and pagination so filters are shareable/bookmarkable

## API

The frontend connects to the real estate API at `NEXT_PUBLIC_API_URL`.

Set `NEXT_PUBLIC_USER_ROLE=admin` to view admin-only fields.
