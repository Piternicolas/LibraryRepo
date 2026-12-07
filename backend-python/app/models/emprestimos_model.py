from sqlalchemy import (
    Integer,
    CheckConstraint,
    ForeignKey,
    DateTime,
    CheckConstraint,
    func
    )
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from datetime import datetime

class Emprestimo(Base):
    __tablename__ = "emprestimos"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    livro_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("livros.id", ondelete="RESTRICT"),
        nullable=False
    )

    usuario_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("usuarios.id", ondelete="RESTRICT"),
        nullable=False
    )

    data_emprestimo: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    data_devolucao: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    __table_args__ = (
        CheckConstraint(
            "data_devolucao IS NULL OR "
            "data_devolucao >= data_emprestimo",
            name="ck_emprestimos_data_devolucao"
        ),
    )

    livro: Mapped["Livro"] = relationship(
        "Livro",
        back_populates="emprestimos"
    )

    usuario: Mapped["Usuario"] = relationship(
        "Usuario",
        back_populates="emprestimos"
    )