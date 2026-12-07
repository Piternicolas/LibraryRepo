
export interface LivroCreate {
  titulo: string;
  autor: string;
  ano_publicacao: number;
  qtd_total: number;
}

export interface Livro extends LivroCreate {
  id: number;
  qtd_disponivel: number;
}
