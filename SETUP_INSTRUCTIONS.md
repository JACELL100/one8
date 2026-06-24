# One8 Patina Lab - Setup Instructions

## Fixed Issues ✅

1. **Supabase/httpx compatibility error** - Updated dependencies to compatible versions
2. **Virtual environment** - Recreated with clean dependencies

## Database Setup Required 🗄️

The Supabase database needs tables created. Follow these steps:

### Step 1: Create Database Tables

1. Go to your Supabase dashboard: https://ezpmcqrsxycbqyisjdmq.supabase.co
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `backend/create_tables.sql` and paste it
5. Click **Run** to execute the SQL

### Step 2: Seed the Database

After creating tables, run the seeding script:

```bash
cd backend
.\venv\Scripts\python.exe seed_database_auto.py
```

You should see success messages like:
```
✓ Added: Full-grain
✓ Added: The Achiever Oxford
✓ Added: Mumbai
```

## Running the Application 🚀

### Backend (already running)
The backend should be running on http://127.0.0.1:8000

If you need to restart it:
```bash
cd backend
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm run dev
```

Then visit: http://localhost:3000

## What Was Fixed 🔧

### 1. Dependencies Updated
**File:** `backend/requirements.txt`

Changed:
- `supabase==2.3.4` → `supabase==2.9.0` (fixes proxy parameter error)
- `httpx>=0.24,<0.26` → `httpx==0.27.2` (compatible with new supabase)

### 2. Virtual Environment Recreated
- Removed corrupted `venv/`
- Created fresh environment
- Installed all dependencies cleanly

### 3. Created Helper Files
- `backend/create_tables.sql` - SQL to create all required tables
- `backend/seed_database_auto.py` - Auto-seeding script
- This setup guide

## Troubleshooting 🔍

### If backend shows errors:
1. Check that Supabase tables are created (run create_tables.sql)
2. Check that environment variables are set in `backend/.env`
3. Restart backend server

### If frontend can't connect:
1. Ensure backend is running on http://127.0.0.1:8000
2. Check browser console for specific errors
3. Verify `frontend/.env.local` has correct backend URL

## Next Steps 📝

1. **Create tables** in Supabase dashboard (Step 1 above)
2. **Run seed script** to populate data (Step 2 above)
3. **Refresh frontend** - errors should disappear
4. **Test features**:
   - Products grid should load
   - Leather DNA section should work
   - Climate Care should show cities
   - Business Dashboard analytics should display

## Database Schema Overview

Tables created:
- `products` - One8 Select shoe products
- `leather_types` - Different leather types with properties
- `patina_stages` - Patina progression timeline data
- `city_climate` - Indian cities climate data
- `care_tips` - Leather care recommendations

All tables have:
- UUID primary keys
- JSONB columns for complex data
- Row Level Security enabled
- Public read access policies
