from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.livros_model import Livro
from app.schemas.livros_schema import LivroCreate
from app.repositories.livros_repository import LivrosRepository


class LivroService:

    def __init__(self, db: Session):
        self.db = db
        self.repository = LivrosRepository(db)

    def create(self, data: LivroCreate) -> Livro:

        livro = Livro(
            **data.model_dump(),
            qtd_disponivel=data.qtd_total
        )

        try:
            livro = self.repository.create(livro)

            self.db.commit()

            return livro

        except SQLAlchemyError as error:
            self.db.rollback()

            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Erro ao cadastrar livro."
            ) from error

    def find_all(
        self,
        titulo: str | None = None,
        autor: str | None = None,
        ano_publicacao: int | None = None
    ) -> list[Livro]:

        return self.repository.find(
            titulo=titulo,
            autor=autor,
            ano_publicacao=ano_publicacao
        )

    def find_by_id(self, livro_id: int) -> Livro:

        livro = self.repository.find_by_id(livro_id)

        if livro is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Livro não encontrado."
            )

        return livro

    def find_available(self) -> list[Livro]:

        return self.repository.find_available()
