from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime

from app.schemas.livros_schema import LivroResponse
from app.schemas.usuarios_schema import UsuarioResponse

class EmprestimoBase(BaseModel):
    livro_id: int = Field(gt=0)
    usuario_id: int = Field(gt=0)

class EmprestimoCreate(EmprestimoBase):
    pass

class EmprestimoResponse(EmprestimoBase):
    id: int
    data_emprestimo: datetime
    data_devolucao: datetime | None
    livro: LivroResponse
    usuario: UsuarioResponse

    model_config = ConfigDict(from_attributes=True)
