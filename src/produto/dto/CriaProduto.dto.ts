import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class CaracteristicaProdutoDTO {
  @IsString()
  @IsNotEmpty({ message: 'O nome da característica é obrigatório.' })
  nome: string;

  @IsString()
  @IsNotEmpty({ message: 'A descrição da característica é obrigatória.' })
  descricao: string;
}

export class ImagemProdutoDTO {
  @IsUrl(undefined, { message: 'A URL da imagem deve ser uma URL válida.' })
  url: string;

  @IsString()
  @IsNotEmpty({ message: 'A descrição da imagem é obrigatória.' })
  descricao: string;
}

export class CriaProdutoDTO {
  @IsUUID(undefined, { message: 'ID de usuário inválido.' })
  usuarioId: string;

  @IsString()
  @IsNotEmpty({ message: 'O nome do produto é obrigatório.' })
  nome: string;

  @IsNumber(
    { maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false },
    { message: 'O preço do produto deve ser um número válido.' },
  )
  @IsPositive({ message: 'O preço do produto deve ser um valor positivo.' })
  valor: number;

  @IsNumber(
    {},
    { message: 'A quantidade do produto deve ser um número válido.' },
  )
  @Min(0, { message: 'A quantidade do produto não pode ser negativa.' })
  quantidade: number;

  @IsString()
  @IsNotEmpty({ message: 'A descrição do produto é obrigatória.' })
  @MaxLength(1000, {
    message: 'A descrição do produto não pode exceder 1000 caracteres.',
  })
  descricao: string;

  @ValidateNested()
  @IsArray()
  @ArrayMinSize(3)
  @Type(() => CaracteristicaProdutoDTO)
  caracteristicas: CaracteristicaProdutoDTO[];

  @ValidateNested()
  @IsArray()
  @ArrayMinSize(1)
  @Type(() => ImagemProdutoDTO)
  imagens: ImagemProdutoDTO[];

  @IsString()
  @IsNotEmpty({ message: 'A categoria do produto é obrigatória.' })
  categoria: string;

  @IsDateString()
  dataCriacao: Date;

  @IsDateString()
  dataAtualizacao: Date;
}
