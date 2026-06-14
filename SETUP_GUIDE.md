# Setup & Usage Guide

## Installation & Running

### 1. API Server (mhobapi)

```bash
cd mhobapi
pnpm install  # Already done
pnpm start    # or pnpm dev for development
```

The API will run on `http://localhost:3001`

Database file will be created at: `mhobapi/data/mazeeda.db`
Uploaded images will be stored in: `mhobapi/uploads/`

### 2. Frontend (mhob)

```bash
cd mhob
pnpm install  # If needed
pnpm dev
```

Runs on `http://localhost:5173` (default Vite port)

### 3. Admin (mhob-admin)

```bash
cd mhob-admin
pnpm install  # If needed
pnpm dev
```

Runs on `http://localhost:5174` (or next available port)

---

## Features

### Portfolio Management

#### Frontend (mhob)

- **Portfolio Page**: `/portfolio` displays all portfolio items from the database
- Data fetched from `/api/portfolio`
- Supports filtering by service type
- Images display with error fallback

#### Admin (mhob-admin)

- **Portfolio Manager**: `/portfolio` page in admin dashboard
- Create, Read, Update, Delete portfolio items
- File upload for project images (JPEG, PNG, GIF, WebP, max 10MB)
- Image preview before saving
- Status management (Active/Inactive)
- Service categorization

### Image Upload

- New endpoint: `POST /api/upload`
- Images saved to `mhobapi/uploads/`
- Images served as static files at `/uploads/{filename}`
- Validation: image files only, max 10MB
- Returned with full path for storage in database

### API Endpoints

#### Portfolio

- `GET /api/portfolio` - List all portfolio items
- `GET /api/portfolio/:id` - Get single item
- `POST /api/portfolio` - Create item
- `PUT /api/portfolio/:id` - Update item
- `DELETE /api/portfolio/:id` - Delete item

#### Upload

- `POST /api/upload` - Upload image file

---

## Database Schema

### Portfolio Table

```sql
CREATE TABLE portfolio (
  id TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  service TEXT NOT NULL,
  result TEXT DEFAULT '',
  image TEXT DEFAULT '',
  description TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Active',
  date TEXT NOT NULL,
  order_index INTEGER DEFAULT 0
);
```

---

## Environment Configuration

Both frontends have `.env` files pointing to the API:

```
VITE_API_URL=http://localhost:3001/api
```

Change this URL based on your deployment environment.

---

## API Integration

### File Upload Function (in api.ts)

```typescript
const result = await api.upload(file);
// Returns: { imageUrl: "/uploads/filename", filename: "filename" }
```

### Portfolio Endpoints (in api.ts)

```typescript
api.portfolio.list(); // GET /api/portfolio
api.portfolio.get(id); // GET /api/portfolio/:id
api.portfolio.create(data); // POST /api/portfolio
api.portfolio.update(id, data); // PUT /api/portfolio/:id
api.portfolio.delete(id); // DELETE /api/portfolio/:id
```

---

## Testing

1. **Start API**: `cd mhobapi && pnpm start`
2. **Start Frontend**: `cd mhob && pnpm dev`
3. **Start Admin**: `cd mhob-admin && pnpm dev`
4. **Admin Login**: admin@mazeedahandco.com / password
5. **Add Portfolio Item**:
   - Go to Portfolio in admin
   - Click "New Item"
   - Fill in details
   - Upload image
   - Click Create
6. **View Portfolio**: Go to `/portfolio` in frontend, should see the new item

---

## File Structure

```
mhobapi/
  ├── server.js (updated with multer, portfolio routes)
  ├── src/
  │   ├── data/
  │   │   ├── db.js (updated with portfolio table)
  │   │   └── seed.js
  │   └── routes/
  │       ├── portfolio.js (NEW)
  │       └── [other routes...]
  └── uploads/ (created dynamically)

mhob/
  ├── .env (NEW)
  ├── src/
  │   ├── lib/
  │   │   └── api.ts (updated with portfolio endpoints)
  │   ├── pages/
  │   │   └── Portfolio.tsx (updated to use API)
  │   └── [other components...]

mhob-admin/
  ├── .env (NEW)
  ├── src/
  │   ├── lib/
  │   │   └── api.ts (updated with portfolio endpoints)
  │   ├── pages/
  │   │   └── PortfolioManager.tsx (NEW)
  │   ├── App.tsx (updated with portfolio route)
  │   └── components/
  │       └── AdminLayout.tsx (updated with portfolio nav)
```

---

## Notes

- Images are stored on the server and served from `/uploads` directory
- File uploads use FormData and multipart/form-data content type
- The system automatically handles image extensions and validates file types
- All portfolio items have timestamps for when they were created/updated
