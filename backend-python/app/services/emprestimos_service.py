from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.models.emprestimos_model import Emprestimo
from app.schemas.emprestimos_schema import EmprestimoCreate

from app.repositories.emprestimos_repository import EmprestimoRepository
from app.repositories.livros_repository import LivrosRepository
from app.repositories.usuarios_repository import UsuariosRepository


class EmprestimoService:

    def __init__(self, db: Session):
        self.db = db

        self.repository = EmprestimoRepository(db)
        self.livro_repository = LivrosRepository(db)
        self.usuario_repository = UsuariosRepository(db)

    def create(self, data: EmprestimoCreate) -> Emprestimo:

        try:
            usuario = self.usuario_repository.find_by_id(
                data.usuario_id
            )

            if usuario is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Usuário não encontrado."
                )

            livro = self.livro_repository.find_with_lock(
                data.livro_id
            )

            if livro is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Livro não encontrado."
                )

            if livro.qtd_disponivel <= 0:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Livro indisponível para empréstimo."
                )

            livro.qtd_disponivel -= 1

            emprestimo = Emprestimo(
                **data.model_dump()
            )

            emprestimo = self.repository.create(emprestimo)

            self.db.commit()

            return emprestimo

        except HTTPException:
            self.db.rollback()
            raise

        except SQLAlchemyError as error:
            self.db.rollback()

            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Erro ao realizar empréstimo."
            ) from error

    def find_all(
        self,
        usuario_id: int | None = None,
        livro_id: int | None = None,
        ativo: bool | None = None
    ) -> list[Emprestimo]:

        return self.repository.find_all(
            usuario_id=usuario_id,
            livro_id=livro_id,
            ativo=ativo
        )

    def find_by_id(
        self,
        emprestimo_id: int
    ) -> Emprestimo:

        emprestimo = self.repository.find_by_id(
            emprestimo_id
        )

        if emprestimo is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Empréstimo não encontrado."
            )

        return emprestimo

    def devolver(
        self,
        emprestimo_id: int
    ) -> Emprestimo:

        try:
            emprestimo = self.repository.find_with_lock(
                emprestimo_id
            )

            if emprestimo is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Empréstimo não encontrado."
                )

            if emprestimo.data_devolucao is not None:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Este empréstimo já foi devolvido."
                )

            livro = self.livro_repository.find_with_lock(
                emprestimo.livro_id
            )

            if livro is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Livro não encontrado."
                )

            if livro.qtd_disponivel >= livro.qtd_total:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Estoque do livro inconsistente."
                )

            emprestimo.data_devolucao = datetime.now(
                timezone.utc
            )

            livro.qtd_disponivel += 1

            self.db.commit()

            return emprestimo

        except HTTPException:
            self.db.rollback()
            raise

        except SQLAlchemyError as error:
            self.db.rollback()

            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Erro ao realizar devolução."
            ) from error
