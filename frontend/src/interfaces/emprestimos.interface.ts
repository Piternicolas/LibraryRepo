
import { Livro } from './livros.interface';
import { Usuario } from './usuarios.interface';

export interface EmprestimoCreate {
  livro_id: number;
  usuario_id: number;
}

export interface Emprestimo extends EmprestimoCreate {
  id: number;
  data_emprestimo: string;
  data_devolucao: string | null;
  livro: Livro;
  usuario: Usuario;
}
