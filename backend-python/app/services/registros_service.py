
from sqlalchemy.orm import Session

from app.models.livros_model import Livro
from app.models.usuarios_model import Usuario
from app.models.emprestimos_model import Emprestimo

from app.repositories.livros_repository import LivrosRepository
from app.repositories.usuarios_repository import UsuariosRepository
from app.repositories.emprestimos_repository import EmprestimoRepository


class RegistroService:

    def __init__(self, db: Session):
        self.livro_repository = LivrosRepository(db)
        self.usuario_repository = UsuariosRepository(db)
        self.emprestimo_repository = EmprestimoRepository(db)

    def find_available_books(self) -> list[Livro]:

        return self.livro_repository.find_available()

    def find_borrowed_books(self) -> list[Emprestimo]:

        return self.emprestimo_repository.find_all(
            ativo=True
        )

    def find_users(self) -> list[Usuario]:

        return self.usuario_repository.find()
