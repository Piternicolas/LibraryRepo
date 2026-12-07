
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.usuarios_model import Usuario
from app.schemas.usuarios_schema import UsuarioCreate
from app.repositories.usuarios_repository import UsuariosRepository


class UsuarioService:

    def __init__(self, db: Session):
        self.db = db
        self.repository = UsuariosRepository(db)

    def create(self, data: UsuarioCreate) -> Usuario:

        usuario = Usuario(**data.model_dump())

        try:
            usuario = self.repository.create(usuario)

            self.db.commit()

            return usuario

        except SQLAlchemyError as error:
            self.db.rollback()

            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Erro ao cadastrar usuário."
            ) from error

    def find_all(self) -> list[Usuario]:

        return self.repository.find()

    def find_by_id(self, usuario_id: int) -> Usuario:

        usuario = self.repository.find_by_id(usuario_id)

        if usuario is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Usuário não encontrado."
            )

        return usuario

    def find_by_id_numero(self, id_numero: str) -> Usuario:

        usuario = self.repository.find_by_id_numero(id_numero)

        if usuario is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Matrícula não encontrada."
            )

        return usuario
