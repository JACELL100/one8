# One8 Patina Lab - Complete Project Export

## Project Overview

**One8 Patina Lab** is the world's first Leather Aging & Lifecycle Intelligence Platform built for One8 Select premium footwear brand. It features:

- 🎨 **Patina Lab**: Visual timeline showing leather aging progression
- 🌦️ **Climate Care**: Location-based leather care recommendations for Indian cities
- 🧬 **Leather DNA**: Encyclopedia of leather types and characteristics
- 📊 **Business Dashboard**: Analytics and insights for business impact
- 🔄 **Real-time Data**: Powered by Supabase backend with AI integration

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Fonts**: Playfair Display (display), Inter (body)

### Backend
- **Framework**: FastAPI (Python)
- **Server**: Uvicorn with auto-reload
- **Database**: Supabase (PostgreSQL)
- **AI Integration**: Groq API
- **Environment**: Python 3.11+

### Database
- **Provider**: Supabase
- **Type**: PostgreSQL
- **Features**: Row-Level Security, JSONB columns, UUID keys

## Project Structure

```
one8/
├── backend/
│   ├── api/
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── analytics.py
│   │   │   ├── care.py
│   │   │   ├── leather.py
│   │   │   └── products.py
│   │   └── services/
│   │       ├── __init__.py
│   │       ├── climate.py
│   │       ├── groq_client.py
│   │       └── supabase_client.py
│   ├── venv/
│   ├── .env
│   ├── .gitignore
│   ├── main.py
│   ├── requirements.txt
│   ├── seed_database.py
│   ├── seed_database_auto.py
│   ├── create_tables.sql
│   └── add_insert_policies.sql
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── BusinessDashboard.tsx
│   │   ├── ClimateCare.tsx
│   │   ├── Hero.tsx
│   │   ├── LeatherDNA.tsx
│   │   ├── Navigation.tsx
│   │   └── PatinaLab.tsx
│   ├── lib/
│   │   └── api.ts
│   ├── node_modules/
│   ├── .env.local
│   ├── .eslintrc.json
│   ├── .gitignore
│   ├── next.config.js
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
├── .gitignore
├── Procfile
├── README.md
└── SETUP_INSTRUCTIONS.md
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Supabase account
- Groq API account (optional, for AI features)

### 1. Clone or Extract Project
```bash
cd c:\Users\hp\Desktop\one8
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

#### Configure Environment Variables
Create `backend/.env`:
```env
GROQ_API_KEY=your_groq_api_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key_here
SUPABASE_DB_PASSWORD=your_db_password_here
```

#### Create Database Tables
1. Go to Supabase Dashboard → SQL Editor
2. Run the SQL from `backend/create_tables.sql`
3. Run the SQL from `backend/add_insert_policies.sql`

#### Seed Database
```bash
python seed_database_auto.py
```

#### Start Backend Server
```bash
uvicorn main:app --reload
```
Backend runs at: http://127.0.0.1:8000

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment Variables
Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

#### Start Development Server
```bash
npm run dev
```
Frontend runs at: http://localhost:3000

## Database Schema

### Tables

#### 1. products
```sql
- id: UUID (PK)
- name: TEXT
- category: TEXT
- leather_type: TEXT
- colors: JSONB
- price: INTEGER
- description: TEXT
- occasions: JSONB
- image_url: TEXT
- created_at: TIMESTAMP
```

#### 2. leather_types
```sql
- id: UUID (PK)
- name: TEXT (UNIQUE)
- description: TEXT
- aging_behavior: TEXT
- durability_score: INTEGER
- care_difficulty: TEXT
- patina_stages: JSONB
- characteristics: JSONB
- created_at: TIMESTAMP
```

#### 3. patina_stages
```sql
- id: UUID (PK)
- leather_type: TEXT
- color: TEXT
- stage: TEXT
- color_shift: JSONB
- description: TEXT
- months: INTEGER
- created_at: TIMESTAMP
```

#### 4. city_climate
```sql
- id: UUID (PK)
- city: TEXT (UNIQUE)
- state: TEXT
- climate_type: TEXT
- avg_humidity: INTEGER
- monsoon_months: JSONB
- winter_months: JSONB
- summer_months: JSONB
- created_at: TIMESTAMP
```

#### 5. care_tips
```sql
- id: UUID (PK)
- leather_type: TEXT
- climate_type: TEXT
- tip_title: TEXT
- tip_description: TEXT
- frequency: TEXT
- urgency: TEXT
- created_at: TIMESTAMP
```

## API Endpoints

### Products
- `GET /api/products/` - List all products
- `GET /api/products/{id}` - Get product details with patina data
- `GET /api/products/{id}/patina` - Get patina timeline

### Leather Types
- `GET /api/leather/types` - List all leather types
- `GET /api/leather/types/{name}` - Get leather type details
- `GET /api/leather/compare?types=...` - Compare leather types

### Care
- `GET /api/care/cities` - List cities with climate data
- `GET /api/care/recommendations?city=...&leather=...` - Get care tips

### Analytics
- `GET /api/analytics/overview` - Business metrics overview
- `GET /api/analytics/patina-interest` - Patina engagement data
- `GET /api/analytics/care-engagement` - Care tips usage
- `GET /api/analytics/ugc-potential` - User content potential

## Features

### 1. Patina Lab
- Visual patina progression timeline
- Interactive slider showing aging stages (0-3 years)
- Real-time color shift preview
- Leather type and color filtering

### 2. Climate Care
- Location-based recommendations
- Indian city climate database (Mumbai, Delhi, Bangalore, Chennai, Hyderabad)
- Seasonal care tips (Monsoon, Summer, Winter)
- Humidity-based product selection

### 3. Leather DNA
- Comprehensive leather type encyclopedia
- Durability scoring system
- Care difficulty indicators
- Characteristic comparison cards

### 4. Business Dashboard
- Real-time analytics
- Engagement metrics
- Revenue impact projections
- User-generated content potential

## Styling & Design

### Color Palette
- **Background**: `#0a0a0a` (Deep Black)
- **Charcoal**: `#1a1a1a`
- **Grey**: `#333333`
- **Gold**: `#c9a84c`
- **Light Gold**: `#f4e4b8`
- **Cream**: `#f5f0e8`

### Typography
- **Display Font**: Playfair Display (headings, hero text)
- **Body Font**: Inter (body text, UI elements)

### Key UI Components
- Glassmorphism navigation bar
- Premium gold gradient buttons
- Leather texture overlay
- Custom scrollbar styling
- Shimmer loading effects
- Hover glow effects

## Deployment

### Frontend (Vercel - Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Backend (Railway/Render/Heroku)
The `Procfile` is included for Heroku deployment:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Environment Variables for Production
Update both frontend and backend `.env` files with production URLs.

## Troubleshooting

### Backend Issues
1. **Import Errors**: Ensure virtual environment is activated
2. **Database Connection**: Verify Supabase credentials in `.env`
3. **Port Conflicts**: Change port with `--port 8001`

### Frontend Issues
1. **API Connection**: Check `NEXT_PUBLIC_API_URL` in `.env.local`
2. **Build Errors**: Clear `.next` folder and rebuild
3. **Type Errors**: Run `npm run build` to check TypeScript

### Database Issues
1. **RLS Errors**: Ensure INSERT policies are created
2. **Missing Tables**: Run `create_tables.sql` in Supabase
3. **Empty Data**: Run `seed_database_auto.py`

## Development Notes

### Fixed Issues During Development
1. ✅ Supabase/httpx compatibility (upgraded to supabase==2.9.0)
2. ✅ Virtual environment corruption (recreated clean venv)
3. ✅ Row-Level Security INSERT policies (added proper policies)
4. ✅ Navbar content overlap (added pt-20 padding)
5. ✅ Removed GitHub button from navigation

### Key Dependencies
- **Backend**: fastapi==0.109.0, supabase==2.9.0, httpx==0.27.2
- **Frontend**: next==14.0.4, react==18.2.0, axios==1.6.5

## Future Enhancements

- [ ] User authentication system
- [ ] Personalized care schedules
- [ ] AR patina preview feature
- [ ] Community forum for leather enthusiasts
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] E-commerce integration
- [ ] AI-powered chatbot for care advice

## License & Credits

**Created for One8 Select**
- Proprietary Technology
- All Rights Reserved © 2026

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Verify environment variables
4. Check Supabase dashboard for data

---

**Project Status**: ✅ Production Ready
**Last Updated**: June 2026
**Version**: 1.0.0
