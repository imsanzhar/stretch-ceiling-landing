# SkyLine Ceilings — Stretch Ceiling Landing Page

A production-ready full-stack landing page for a stretch ceiling installation business. Features a real-time pricing calculator, lead capture form, and minimalist finish showcase — all built with a modular architecture.

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 19, TypeScript, Tailwind CSS  |
| Backend  | Python 3.11+, FastAPI, SQLAlchemy   |
| Database | SQLite (easily swappable)           |
| API Docs | Swagger UI at `/docs`, ReDoc at `/redoc` |

## Project Structure

```
stretch-ceiling-landing/
├── backend/
│   └── app/
│       ├── main.py              # FastAPI app entry point
│       ├── api/routes/          # REST endpoints
│       ├── core/                # Config, database, CORS
│       ├── models/              # SQLAlchemy models
│       ├── schemas/             # Pydantic request/response schemas
│       └── services/            # Business logic
├── frontend/
│   └── src/
│       ├── components/          # UI sections & reusable components
│       ├── hooks/               # Custom React hooks
│       ├── services/            # API client
│       ├── styles/              # Global CSS & Tailwind
│       └── types/               # TypeScript interfaces
└── README.md
```

## API Endpoints

| Method | Path              | Description                    |
| ------ | ----------------- | ------------------------------ |
| POST   | `/api/calculate`  | Calculate ceiling installation cost |
| POST   | `/api/lead`       | Submit a free measurement request   |
| GET    | `/health`         | Health check                   |
| GET    | `/docs`           | Swagger UI (OpenAPI)           |

### Pricing Formula

```
area_cost     = area_sqm × BASE_PRICE_PER_SQM   (default €45/m²)
fixtures_cost = light_fixtures × LIGHT_FIXTURE_PRICE  (default €85 each)
total_price   = max(area_cost + fixtures_cost, MINIMUM_ORDER_PRICE)  (default €200)
```

Configure rates in `backend/.env`.

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.11+

## Setup & Run

### 1. Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
copy .env.example .env        # Windows
# cp .env.example .env        # macOS / Linux

# Start the API server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API will be available at `http://127.0.0.1:8000`.  
Open `http://127.0.0.1:8000/docs` for interactive Swagger documentation.

### 2. Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Configure environment (optional — defaults to /api proxy)
copy .env.example .env        # Windows
# cp .env.example .env        # macOS / Linux

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`.

The Vite dev server proxies `/api` requests to the backend at `http://127.0.0.1:8000`.

## Production Build

### Frontend

```bash
cd frontend
npm run build
npm run preview   # Preview production build locally
```

Set `VITE_API_URL` to your production API URL (e.g. `https://api.example.com/api`).

### Backend

```bash
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

Update `CORS_ORIGINS` in `.env` to include your production frontend domain.

## Validation & Error Handling

- **Frontend**: Client-side validation on form fields; debounced API calls for the calculator; user-friendly error messages.
- **Backend**: Pydantic schema validation on all inputs; structured HTTP error responses; phone and name format checks.

## Environment Variables

### Backend (`backend/.env`)

| Variable               | Default                              | Description              |
| ---------------------- | ------------------------------------ | ------------------------ |
| `CORS_ORIGINS`         | `http://localhost:5173,...`          | Allowed frontend origins |
| `BASE_PRICE_PER_SQM`   | `45.0`                               | Price per m²             |
| `LIGHT_FIXTURE_PRICE`  | `85.0`                               | Price per light fixture  |
| `MINIMUM_ORDER_PRICE`  | `200.0`                              | Minimum order total      |
| `DATABASE_URL`         | `sqlite:///./leads.db`               | Database connection      |

### Frontend (`frontend/.env`)

| Variable        | Default | Description                          |
| --------------- | ------- | ------------------------------------ |
| `VITE_API_URL`  | `/api`  | Backend API base URL                 |

## License

MIT
