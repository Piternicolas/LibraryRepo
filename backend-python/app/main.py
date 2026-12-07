from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import app.routers.livros_router as livros_router
import app.routers.usuarios_router as usuarios_router
import app.routers.emprestimos_router as emprestimos_router
import app.routers.registros_router as registros_router

app = FastAPI(
    title="Projeto Integrado - Biblioteca API",
    description="API de gerenciamento de livros, usuários e empréstimos.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(livros_router.router)
app.include_router(usuarios_router.router)
app.include_router(emprestimos_router.router)
app.include_router(registros_router.router)

@app.get(
    "/",
    tags=["Sistema"],
    summary="Página inicial do sistema"
    )

def check_system():
    return {
        "status": "ONLINE",
        "message": "Libray API working correctly!"
    }