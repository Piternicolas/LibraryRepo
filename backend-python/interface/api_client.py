
import requests


class ApiClient:

    def __init__(self):
        self.base_url = "http://127.0.0.1:8000"

    def request(
        self,
        method: str,
        endpoint: str,
        data: dict | None = None,
        params: dict | None = None
    ):
        try:
            response = requests.request(
                method=method,
                url=f"{self.base_url}{endpoint}",
                json=data,
                params=params,
                timeout=10
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.HTTPError as error:
            try:
                detail = error.response.json().get(
                    "detail",
                    "Erro na requisição."
                )
            except ValueError:
                detail = error.response.text

            print(f"\nErro: {detail}")

        except requests.exceptions.ConnectionError:
            print("\nNão foi possível conectar à API.")

        except requests.exceptions.Timeout:
            print("\nTempo limite da requisição excedido.")

        except requests.exceptions.RequestException as error:
            print(f"\nErro na comunicação: {error}")

        return None

    def get(self, endpoint: str, params: dict | None = None):
        return self.request(
            "GET",
            endpoint,
            params=params
        )

    def post(self, endpoint: str, data: dict):
        return self.request(
            "POST",
            endpoint,
            data=data
        )

    def patch(self, endpoint: str, data: dict | None = None):
        return self.request(
            "PATCH",
            endpoint,
            data=data
        )
