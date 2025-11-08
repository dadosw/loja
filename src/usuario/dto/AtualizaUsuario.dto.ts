import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';
import { EmailEhUnico } from '../validacao/email-eh-unico.validator';

export class AtualizaUsuarioDTO {
  @IsNotEmpty({ message: 'O nome não pode ser vazio' })
  @IsOptional()
  nome: string;

  @IsEmail({}, { message: 'O email deve ser um email válido' })
  @EmailEhUnico({ message: 'O email já está em uso' })
  @IsOptional()
  email: string;

  @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
  @IsOptional()
  senha: string;
}
