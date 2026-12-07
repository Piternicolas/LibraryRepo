from sqlalchemy import text
from app.core.database import engine

try:
    with engine.connect() as connection:
        res = connection.execute(text("SELECT 1"))
        print(res.scalar())
        print("Conect OK")

except Exception as error:
        print(f"Erro: {error}")