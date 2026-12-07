
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.livros_model import Livro

class LivrosRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, livro: Livro) -> Livro:
        self.db.add(livro)
        self.db.flush()
        self.db.refresh(livro)

        return livro

    def find(
        self,
        titulo: str | None = None,
        autor: str | None = None,
        ano_publicacao: int | None = None,
    ) -> list[Livro]:
        stmt = select(Livro)

        if titulo:
            stmt = stmt.where(
                Livro.titulo.ilike(f"%{titulo}%")
            )

        if autor:
            stmt = stmt.where(
                Livro.autor.ilike(f"%{autor}%")
            )

        if ano_publicacao:
            stmt = stmt.where(
                Livro.ano_publicacao == ano_publicacao
            )

        stmt = stmt.order_by(Livro.id)

        return list(self.db.scalars(stmt).all())

    def find_by_id(self, livro_id: int) -> Livro | None:
        return self.db.get(Livro, livro_id)

    def find_available(self) -> list[Livro]:
        stmt = select(Livro).where(
            Livro.qtd_disponivel > 0
        ).order_by(Livro.id)

        return list(self.db.scalars(stmt).all())

    def find_with_lock(
        self,
        livro_id: int
    ) -> Livro | None:

        stmt = select(Livro).where(
            Livro.id == livro_id
        ).with_for_update()

        return self.db.scalars(stmt).one_or_none()