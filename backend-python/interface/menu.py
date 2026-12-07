
import json

from interface.api_client import ApiClient


class BibliotecaMenu:

    def __init__(self):
        self.api = ApiClient()

    def show_result(self, result):

        if result is None:
            return

        if result == []:
            print("\nNenhum registro encontrado.")
            return

        print(
            json.dumps(
                result,
                indent=4,
                ensure_ascii=False
            )
        )

    def cadastrar_livro(self):

        data = {
            "titulo": input("Título: "),
            "autor": input("Autor: "),
            "ano_publicacao": int(input("Ano de publicação: ")),
            "qtd_total": int(input("Quantidade: "))
        }

        result = self.api.post("/livros", data)

        if result is not None:
            print("\nLivro cadastrado com sucesso!")
            self.show_result(result)

    def listar_livros(self):

        result = self.api.get("/livros")

        self.show_result(result)

    def consultar_livros(self):

        titulo = input("Título (opcional): ")
        autor = input("Autor (opcional): ")
        ano = input("Ano de publicação (opcional): ")

        params = {}

        if titulo:
            params["titulo"] = titulo

        if autor:
            params["autor"] = autor

        if ano:
            params["ano_publicacao"] = int(ano)

        result = self.api.get(
            "/livros",
            params=params
        )

        self.show_result(result)

    def cadastrar_usuario(self):

        data = {
            "nome": input("Nome: "),
            "contato": input("Contato: ")
        }

        result = self.api.post("/usuarios", data)

        if result is not None:
            print("\nUsuário cadastrado com sucesso!")
            self.show_result(result)

    def listar_usuarios(self):

        result = self.api.get("/usuarios")

        self.show_result(result)

    def realizar_emprestimo(self):

        data = {
            "livro_id": int(input("ID do livro: ")),
            "usuario_id": int(input("ID do usuário: "))
        }

        result = self.api.post("/emprestimos", data)

        if result is not None:
            print("\nEmpréstimo realizado com sucesso!")
            self.show_result(result)

    def realizar_devolucao(self):

        emprestimo_id = int(
            input("ID do empréstimo: ")
        )

        result = self.api.patch(
            f"/emprestimos/{emprestimo_id}/devolucao"
        )

        if result is not None:
            print("\nDevolução realizada com sucesso!")
            self.show_result(result)

    def listar_emprestimos(self):

        result = self.api.get("/emprestimos")

        self.show_result(result)

    def relatorio_disponiveis(self):

        result = self.api.get(
            "/relatorios/livros-disponiveis"
        )

        self.show_result(result)

    def relatorio_emprestados(self):

        result = self.api.get(
            "/relatorios/livros-emprestados"
        )

        self.show_result(result)

    def relatorio_usuarios(self):

        result = self.api.get(
            "/relatorios/usuarios"
        )

        self.show_result(result)

    def show_menu(self):

        print("\n" + "=" * 45)
        print("        SISTEMA DE BIBLIOTECA")
        print("=" * 45)

        print("1  - Cadastrar livro")
        print("2  - Listar livros")
        print("3  - Consultar livros")
        print("4  - Cadastrar usuário")
        print("5  - Listar usuários")
        print("6  - Realizar empréstimo")
        print("7  - Realizar devolução")
        print("8  - Listar empréstimos")
        print("9  - Relatório de livros disponíveis")
        print("10 - Relatório de livros emprestados")
        print("11 - Relatório de usuários")
        print("0  - Sair")

        print("=" * 45)

    def run(self):

        actions = {
            "1": self.cadastrar_livro,
            "2": self.listar_livros,
            "3": self.consultar_livros,
            "4": self.cadastrar_usuario,
            "5": self.listar_usuarios,
            "6": self.realizar_emprestimo,
            "7": self.realizar_devolucao,
            "8": self.listar_emprestimos,
            "9": self.relatorio_disponiveis,
            "10": self.relatorio_emprestados,
            "11": self.relatorio_usuarios
        }

        while True:

            self.show_menu()

            opcao = input("Escolha uma opção: ")

            if opcao == "0":
                print("\nSistema encerrado.")
                break

            action = actions.get(opcao)

            if action is None:
                print("\nOpção inválida.")
                continue

            try:
                action()

            except ValueError:
                print("\nInforme um valor numérico válido.")

            input("\nPressione ENTER para continuar...")


if __name__ == "__main__":
    menu = BibliotecaMenu()
    menu.run()
