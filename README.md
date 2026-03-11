# Homefax v1 - Property Intelligence Platform

A Next.js 14 property intelligence platform for Calgary offering comprehensive property profiles, owner claims management, maintenance tracking, and environmental risk assessment.

## Features

- **Property Search**: Quick lookup of Calgary addresses with detailed property information
- **Owner Authentication**: Secure authentication and property claim flow
- **Maintenance Tracking**: Timeline view of maintenance records and forecasts
- **Risk Assessment**: Mock environmental risk data and home health scoring
- **Document Storage**: Upload and manage maintenance documents and reports
- **Multi-Layered Data**: Public property data + intelligence layer + owner records

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth

## Database Schema

### Tables
- `properties`: Public property data and details
- `owners`: User accounts and profiles
- `property_claims`: Owner claims to properties
- `maintenance_records`: Maintenance history and forecasts
- `documents`: Maintenance documents and reports
- `risk_assessment`: Environmental risk data

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
```bash
git clone git@github.com:PhantomElbows/HomeProof.git
cd HomeProof
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

4. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## API Routes

- `GET /api/property/search`: Search properties by address
- `GET /api/property/details`: Get property details
- `POST /api/property/claim`: Create property claim
- `GET /api/risk/assessment`: Get risk assessment data
- `GET /api/maintenance/forecast`: Get maintenance forecasts
- `POST /api/documents/upload`: Upload maintenance documents

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── components/        # React components
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── lib/                   # Utilities and helpers
│   ├── supabase.ts        # Supabase client
│   └── types.ts           # TypeScript types
└── styles/                # Global styles
```

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=
```

## Building for Production

```bash
npm run build
npm start
```

## License

Proprietary - All rights reserved
