# RetailPulse - Retail Intelligence Platform

A modular monolith for retail demand forecasting, inventory management, and replenishment planning.

## Architecture Overview

Based on the [System Architecture Document](docs/RETAILPULSE_SYSTEM_ARCHITECTURE.md), RetailPulse follows a modular monolith architecture with clear domain boundaries:

### Technology Stack

| Layer | Technology |
|-------|------------|
| **Backend** | FastAPI (Python 3.11+) |
| **Database** | PostgreSQL 16+ with SQLAlchemy 2.0 + Alembic |
| **Frontend** | React 18 + TypeScript + Vite + Tailwind CSS |
| **Job Queue** | Celery + Redis |
| **Validation** | Pydantic v2 |
| **Auth** | JWT + bcrypt |
| **Testing** | pytest + httpx |

### Module Structure (v1 Scope)

```
backend/app/modules/
├── identity/       # Authentication & authorization
├── tenancy/        # Organizations & stores
├── catalog/        # Products & categories
├── sales/          # Sales transactions (planned)
├── inventory/      # Stock levels & movements (planned)
├── suppliers/      # Supplier management (planned)
├── procurement/    # Purchase orders (planned)
├── imports/        # Data ingestion pipeline (planned)
├── analytics/      # KPIs & dashboards (planned)
├── forecasting/    # Demand forecasting (planned)
├── replenishment/  # Reorder recommendations (planned)
├── audit/          # Audit logging (planned)
└── settings/       # Configuration (planned)
```

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local frontend development)
- Python 3.11+ (for local backend development)

### Quick Start with Docker

```bash
# Clone and navigate
cd retail_pulse_ai

# Start all services
docker-compose up -d

# Check logs
docker-compose logs -f backend
```

Services will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Database**: localhost:5432
- **Redis**: localhost:6379

### Local Development

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# Install dependencies
pip install -e ".[dev]"

# Copy environment
cp ../.env.example .env

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload

# Start Celery worker (separate terminal)
celery -A app.core.celery_app worker --loglevel=info

# Start Celery beat (separate terminal)
celery -A app.core.celery_app beat --loglevel=info
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Database Migrations

```bash
cd backend

# Create new migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

## Project Structure

```
retail_pulse_ai/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── core/           # Config, database, logging, security, celery
│   │   ├── main.py         # Application entry point
│   │   └── modules/        # Domain modules
│   ├── migrations/         # Alembic migrations
│   ├── tests/              # Test suite
│   ├── pyproject.toml      # Python dependencies
│   └── Dockerfile
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Zustand state management
│   │   ├── api/            # API client & endpoints
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── Dockerfile
├── infrastructure/         # Infrastructure configs
├── docs/                   # Architecture & requirements docs
├── docker-compose.yml      # Local development stack
├── .env.example           # Environment template
└── README.md
```

## API Endpoints (Planned)

| Module | Prefix | Endpoints |
|--------|--------|-----------|
| Auth | `/api/v1/auth` | POST `/login`, POST `/refresh`, GET `/me` |
| Organizations | `/api/v1/organizations` | CRUD operations |
| Stores | `/api/v1/stores` | CRUD operations |
| Products | `/api/v1/products` | CRUD operations |
| Categories | `/api/v1/categories` | CRUD operations |

## Development Guidelines

### Code Style

- **Backend**: Ruff (linting) + MyPy (type checking)
- **Frontend**: ESLint + Prettier + TypeScript strict mode

```bash
# Backend
cd backend
ruff check .
ruff format .
mypy .

# Frontend
cd frontend
npm run lint
npm run format
```

### Testing

```bash
# Backend
cd backend
pytest

# Frontend
cd frontend
npm run test
```

### Git Workflow

1. Create feature branch from `main`
2. Make changes with conventional commits
3. Run tests and linting
4. Open PR for review

## Requirements Status

See [REQUIREMENTS_VALIDATION_STATUS.md](docs/REQUIREMENTS_VALIDATION_STATUS.md) for the 14 critical questions and their research-informed classifications.

Current phase: **Phase 1 - Repository and Stack Audit** ✓ Complete

## License

Proprietary - RetailPulse AI Hackathon Project
