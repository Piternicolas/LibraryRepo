from sqlalchemy import Integer, String, CheckConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

class Livro(Base):
    __tablename__ = "livros"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    titulo: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    autor: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    ano_publicacao: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    qtd_total: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    qtd_disponivel: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    __table_args__ = (
        CheckConstraint(
            "qtd_total >= 0",
            name="ck_livros_qtd_total"
        ),
        CheckConstraint(
            "qtd_disponivel >= 0",
            name="ck_livros_qtd_disponivel"
        ),
        CheckConstraint(
            "qtd_disponivel <= qtd_total",
            name="ck_livros_qtd_disponivel_total"
        )
    )

    emprestimos: Mapped[list["Emprestimo"]] = relationship(
        "Emprestimo",
        back_populates="livro",
    )