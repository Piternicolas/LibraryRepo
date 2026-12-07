from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.usuarios_model import Usuario

class UsuariosRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, usuario: Usuario) -> Usuario:
        self.db.add(usuario)
        self.db.flush()
        self.db.refresh(usuario)

        return usuario

    def find(self) -> list[Usuario]:
        stmt = select(Usuario).order_by(Usuario.id)

        return list(self.db.scalars(stmt).all())

    def find_by_id(self, usuario_id: int) -> Usuario | None:
        return self.db.get(Usuario, usuario_id)

    def find_by_id_numero(
        self,
        id_numero: str
    ) -> Usuario | None:

        stmt = select(Usuario).where(
            Usuario.id_numero == id_numero
        )

        return self.db.scalars(stmt).one_or_none()
