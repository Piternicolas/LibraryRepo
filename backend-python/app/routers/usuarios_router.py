
from fastapi import APIRouter, Depends, status, Path
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.usuarios_schema import UsuarioCreate, UsuarioResponse
from app.services.usuarios_service import UsuarioService


router = APIRouter(
    prefix="/usuarios",
    tags=["Usuários"]
)


@router.post(
    "",
    response_model=UsuarioResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Cadastrar usuário"
)
def create(
    data: UsuarioCreate,
    db: Session = Depends(get_db)
):
    service = UsuarioService(db)

    return service.create(data)


@router.get(
    "",
    response_model=list[UsuarioResponse],
    summary="Listar usuários"
)
def find_all(
    db: Session = Depends(get_db)
):
    service = UsuarioService(db)

    return service.find_all()


@router.get(
    "/matricula/{id_numero}",
    response_model=UsuarioResponse,
    summary="Buscar usuário por matrícula"
)
def find_by_id_numero(
    id_numero: str = Path(min_length=1, max_length=20),
    db: Session = Depends(get_db)
):
    service = UsuarioService(db)

    return service.find_by_id_numero(id_numero)


@router.get(
    "/{usuario_id}",
    response_model=UsuarioResponse,
    summary="Buscar usuário por ID"
)
def find_by_id(
    usuario_id: int = Path(gt=0),
    db: Session = Depends(get_db)
):
    service = UsuarioService(db)

    return service.find_by_id(usuario_id)
