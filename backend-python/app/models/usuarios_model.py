from sqlalchemy import Integer, String, Computed
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

class Usuario(Base):
    __tablename__ = "usuarios"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    nome: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    id_numero: Mapped[str] = mapped_column(
        String(20),
        Computed(
            "'LIB-' || LPAD(id::text, GREATEST(5, LENGTH(id::text)), '0')",
            persisted=True
        ),
        nullable=False,
        unique=True
    )

    contato: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    emprestimos: Mapped[list["Emprestimo"]] = relationship(
        "Emprestimo",
        back_populates="usuario",
    )