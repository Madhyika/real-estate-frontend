# Real Estate Frontend

A Next.js frontend for browsing real estate listings with filters, result cards, pagination, and a property detail page.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create or update `.env.local` in the frontend root:

   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   NEXT_PUBLIC_USER_ROLE=user
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in the browser

Before running the frontend, make sure the backend API is running on `http://localhost:3001`.

## Features

- Property search with filters (price, beds, baths, type, suburb, keyword)
- Paginated results list
- Property detail pages
- Role-aware display (admins see internal notes)
- URL-synced search and pagination so filters are shareable/bookmarkable

## Run With Backend

Start the API in a separate terminal:

```bash
cd ../real-estate-api
npm install
npm run seed
npm start
```

Then run the frontend:

```bash
npm install
npm run dev
```

## API Connection

The frontend reads data from `NEXT_PUBLIC_API_URL`.

- `NEXT_PUBLIC_USER_ROLE=user` shows public listing data
- `NEXT_PUBLIC_USER_ROLE=admin` lets the frontend request admin-visible fields

Example pages:

- Home/search page: `http://localhost:3000/`
- URL-friendly search: `http://localhost:3000/?suburb=Naxal&price_min=500000`
- Property detail: `http://localhost:3000/listings/1`
