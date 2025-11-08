import { Injectable } from '@nestjs/common';
import { ProdutoEntity } from './produto.entity';

@Injectable()
export class ProdutoRepository {
  private produtos: ProdutoEntity[] = [];

  async listaTodos() {
    return this.produtos;
  }

  async salva(dadosProduto: ProdutoEntity) {
    this.produtos.push(dadosProduto);
    return dadosProduto;
  }

  private buscaPorId(id: string) {
    const possivelProduto = this.produtos.find((produto) => produto.id === id);

    if (!possivelProduto) {
      throw new Error('Produto não encontrado');
    }

    return possivelProduto;
  }

  async atualiza(id: string, novosDados: Partial<ProdutoEntity>) {
    const dadosNaoAtualizaveis = ['id', 'usuarioId'];
    const possivelProduto = this.buscaPorId(id);
    Object.entries(novosDados).forEach(([chave, valor]) => {
      if (!dadosNaoAtualizaveis.includes(chave)) {
        possivelProduto[chave] = valor;
      }
    });
    return possivelProduto;
  }

  async remove(id: string) {
    const produto = this.buscaPorId(id);
    this.produtos = this.produtos.filter(
      (produtoSalvo) => produtoSalvo.id !== produto.id,
    );
    return produto;
  }
}
