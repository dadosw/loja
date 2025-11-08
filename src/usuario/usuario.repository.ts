import { Injectable } from '@nestjs/common';
import { UsuarioEntity } from './usuario.entity';

@Injectable()
export class UsuarioRepository {
  private usuarios: UsuarioEntity[] = [];

  salvar(usuario: UsuarioEntity) {
    this.usuarios.push(usuario);
    console.log('Usuário salvo:', usuario);
  }

  async listar() {
    return this.usuarios;
  }

  async existeComEmail(email: string) {
    const possivelUsuario = this.usuarios.find(
      (usuario) => usuario.email === email,
    );
    return possivelUsuario !== undefined;
  }

  private buscarPorId(id: string) {
    const possivelUsuario = this.usuarios.find(
      (usuarioSalvo) => usuarioSalvo.id === id,
    );
    if (!possivelUsuario) {
      throw new Error('Usuário não encontrado');
    }
    return possivelUsuario;
  }

  async atualiza(id: string, novosDados: Partial<UsuarioEntity>) {
    const usuario = this.buscarPorId(id);
    Object.assign(usuario, novosDados);
    return usuario;
  }

  async remove(id: string) {
    const usuario = this.buscarPorId(id);
    this.usuarios = this.usuarios.filter(
      (usuarioSalvo) => usuarioSalvo.id !== usuario.id,
    );
    return usuario;
  }
}
