
export interface UsuarioCreate {
  nome: string;
  contato: string;
}

export interface Usuario extends UsuarioCreate {
  id: number;
  id_numero: string;
}
