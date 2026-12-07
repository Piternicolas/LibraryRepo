
from fastapi import APIRouter, Depends, status, Query, Path
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.emprestimos_schema import (
    EmprestimoCreate,
    EmprestimoResponse
)
from app.services.emprestimos_service import EmprestimoService


router = APIRouter(
    prefix="/emprestimos",
    tags=["Empréstimos"]
)


@router.post(
    "",
    response_model=EmprestimoResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Realizar empréstimo"
)
def create(
    data: EmprestimoCreate,
    db: Session = Depends(get_db)
):
    service = EmprestimoService(db)

    return service.create(data)


@router.get(
    "",
    response_model=list[EmprestimoResponse],
    summary="Listar empréstimos"
)
def find_all(
    usuario_id: int | None = Query(default=None, gt=0),
    livro_id: int | None = Query(default=None, gt=0),
    ativo: bool | None = Query(default=None),
    db: Session = Depends(get_db)
):
    service = EmprestimoService(db)

    return service.find_all(
        usuario_id=usuario_id,
        livro_id=livro_id,
        ativo=ativo
    )


@router.get(
    "/{emprestimo_id}",
    response_model=EmprestimoResponse,
    summary="Buscar empréstimo por ID"
)
def find_by_id(
    emprestimo_id: int = Path(gt=0),
    db: Session = Depends(get_db)
):
    service = EmprestimoService(db)

    return service.find_by_id(emprestimo_id)


@router.patch(
    "/{emprestimo_id}/devolucao",
    response_model=EmprestimoResponse,
    summary="Realizar devolução de livro"
)
def devolver(
    emprestimo_id: int = Path(gt=0),
    db: Session = Depends(get_db)
):
    service = EmprestimoService(db)

    return service.devolver(emprestimo_id)
