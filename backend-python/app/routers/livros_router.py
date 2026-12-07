
from fastapi import APIRouter, Depends, status, Query, Path
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.livros_schema import LivroCreate, LivroResponse
from app.services.livros_service import LivroService


router = APIRouter(
    prefix="/livros",
    tags=["Livros"]
)


@router.post(
    "",
    response_model=LivroResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Cadastrar livro"
)
def create(
    data: LivroCreate,
    db: Session = Depends(get_db)
):
    service = LivroService(db)

    return service.create(data)


@router.get(
    "",
    response_model=list[LivroResponse],
    summary="Listar livros"
)
def find_all(
    titulo: str | None = Query(default=None),
    autor: str | None = Query(default=None),
    ano_publicacao: int | None = Query(default=None, gt=0),
    db: Session = Depends(get_db)
):
    service = LivroService(db)

    return service.find_all(
        titulo=titulo,
        autor=autor,
        ano_publicacao=ano_publicacao
    )


@router.get(
    "/{livro_id}",
    response_model=LivroResponse,
    summary="Buscar livro por ID"
)
def find_by_id(
    livro_id: int = Path(gt=0),
    db: Session = Depends(get_db)
):
    service = LivroService(db)

    return service.find_by_id(livro_id)
