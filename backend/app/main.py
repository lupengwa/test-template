from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import example, items


def create_app() -> FastAPI:
    app = FastAPI(title="Web Starter Project", version="0.1.0")

    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Routers
    app.include_router(example.router, prefix="/api", tags=["example"])
    app.include_router(items.router, prefix="/api/items", tags=["items"])

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app


app = create_app()
