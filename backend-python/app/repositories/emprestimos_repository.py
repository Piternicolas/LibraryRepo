
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models.emprestimos_model import Emprestimo


class EmprestimoRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, emprestimo: Emprestimo) -> Emprestimo:
        self.db.add(emprestimo)
        self.db.flush()
        self.db.refresh(emprestimo)

        return emprestimo

    def find_all(
        self,
        usuario_id: int | None = None,
        livro_id: int | None = None,
        ativo: bool | None = None
    ) -> list[Emprestimo]:

        stmt = select(Emprestimo).options(
            joinedload(Emprestimo.livro),
            joinedload(Emprestimo.usuario)
        )

        if usuario_id is not None:
            stmt = stmt.where(
                Emprestimo.usuario_id == usuario_id
            )

        if livro_id is not None:
            stmt = stmt.where(
                Emprestimo.livro_id == livro_id
            )

        if ativo is True:
            stmt = stmt.where(
                Emprestimo.data_devolucao.is_(None)
            )

        elif ativo is False:
            stmt = stmt.where(
                Emprestimo.data_devolucao.is_not(None)
            )

        stmt = stmt.order_by(Emprestimo.id.desc())

        return list(self.db.scalars(stmt).all())

    def find_by_id(
        self,
        emprestimo_id: int
    ) -> Emprestimo | None:

        stmt = select(Emprestimo).options(
            joinedload(Emprestimo.livro),
            joinedload(Emprestimo.usuario)
        ).where(
            Emprestimo.id == emprestimo_id
        )

        return self.db.scalars(stmt).one_or_none()

    def find_with_lock(
        self,
        emprestimo_id: int
    ) -> Emprestimo | None:

        stmt = select(Emprestimo).where(
            Emprestimo.id == emprestimo_id
        ).with_for_update()

        return self.db.scalars(stmt).one_or_none()
