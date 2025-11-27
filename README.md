# Web Starter Project

A clean, production-ready template for full-stack web applications. Built with **FastAPI** (Python) backend and **React + Vite** (TypeScript) frontend, fully Dockerized for both development and production environments.

## 🚀 Quick Start

### Production Mode
```bash
docker compose up --build
```
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/docs
- **Health Check**: http://localhost:8080/health

### Development Mode (Hot Reload)
```bash
docker compose -f docker-compose.dev.yml up --build
```
- **Frontend**: http://localhost:3000 (Vite dev server)
- **Backend API**: http://localhost:8080/docs (Uvicorn with reload)

## 📂 Project Structure

```
web-starter-project/
├── backend/                    # FastAPI application
│   ├── app/
│   │   ├── routers/           # API route handlers
│   │   │   └── example.py     # Example endpoint
│   │   └── main.py            # App entry point
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                   # React + Vite application
│   ├── src/
│   │   ├── App.tsx            # Main component
│   │   ├── main.tsx           # React entry point
│   │   └── vite-env.d.ts
│   ├── Dockerfile
│   ├── nginx.conf             # Production nginx config
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml          # Production setup
├── docker-compose.dev.yml      # Development setup
└── README.md
```

## 🛠 Tech Stack

### Backend
- **FastAPI** 0.115.0 - Modern, fast web framework
- **Uvicorn** - ASGI server with hot reload
- **Pydantic** - Data validation

### Frontend
- **React** 18.3.1 - UI library
- **TypeScript** 5.6.2 - Type safety
- **Vite** 5.4.8 - Fast build tool
- **React Router** 6.27.0 - Client-side routing

### Infrastructure
- **Docker** - Containerization
- **Nginx** - Production web server

## 💻 Manual Setup (Without Docker)

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
# or: source .venv/bin/activate  # macOS/Linux

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000 --app-dir .
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🔧 Configuration

### Environment Variables

**Backend** (`docker-compose.yml`):
- `DATA_DIR`: Directory for persistent data (default: `/data`)
- `UVICORN_HOST`: Server host (default: `0.0.0.0`)
- `UVICORN_PORT`: Server port (default: `8000`)

**Frontend** (`docker-compose.yml`):
- `VITE_API_BASE`: Backend API URL for production builds

## 📝 API Documentation

Once running, visit:
- **Swagger UI**: http://localhost:8080/docs
- **ReDoc**: http://localhost:8080/redoc

## 🎯 Next Steps

1. **Add Routes**: Create new routers in `backend/app/routers/`
2. **Build UI**: Modify `frontend/src/App.tsx` and add components
3. **Configure Database**: Add your preferred database (PostgreSQL, SQLite, etc.)
4. **Add Authentication**: Implement JWT or OAuth
5. **Deploy**: Use Docker Compose on your server or cloud platform

---

**Happy Coding! 🚀**
