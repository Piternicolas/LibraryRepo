from pydantic import BaseModel, Field, ConfigDict

class UsuarioBase(BaseModel):
    nome: str = Field(min_length=1, max_length=255)
    contato: str = Field(min_length=1, max_length=150)

class UsuarioCreate(UsuarioBase):
    pass

class UsuarioResponse(UsuarioBase):
    id: int
    id_numero: str

    model_config = ConfigDict(from_attributes=True)
