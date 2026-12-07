
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db

from app.schemas.livros_schema import LivroResponse
from app.schemas.usuarios_schema import UsuarioResponse
from app.schemas.emprestimos_schema import EmprestimoResponse

from app.services.registros_service import RegistroService


router = APIRouter(
    prefix="/relatorios",
    tags=["Relatórios"]
)


@router.get(
    "/livros-disponiveis",
    response_model=list[LivroResponse],
    summary="Relatório de livros disponíveis",
    description="Lista os livros com exemplares disponíveis."
)
def find_available_books(
    db: Session = Depends(get_db)
):
    service = RegistroService(db)

    return service.find_available_books()


@router.get(
    "/livros-emprestados",
    response_model=list[EmprestimoResponse],
    summary="Relatório de livros emprestados",
    description="Lista todos os empréstimos ainda não devolvidos."
)
def find_borrowed_books(
    db: Session = Depends(get_db)
):
    service = RegistroService(db)

    return service.find_borrowed_books()


@router.get(
    "/usuarios",
    response_model=list[UsuarioResponse],
    summary="Relatório de usuários cadastrados",
    description="Lista todos os usuários cadastrados na biblioteca."
)
def find_users(
    db: Session = Depends(get_db)
):
    service = RegistroService(db)

    return service.find_users()
