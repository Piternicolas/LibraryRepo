from pydantic import BaseModel, Field, ConfigDict

class LivroBase(BaseModel):
    titulo: str = Field(min_length=1, max_length=100)

    autor: str = Field(min_length=1, max_length=100)

    ano_publicacao: int = Field(gt=0)

    qtd_total: int = Field(ge=0)

class LivroCreate(LivroBase):
    pass

class LivroResponse(LivroBase):
    id: int
    
    qtd_disponivel: int = Field(ge=0)

    model_config = ConfigDict(from_attributes=True)