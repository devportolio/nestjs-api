import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateClientCredentialDto {
  @IsNotEmpty()
  @IsUUID()
  @ApiProperty({ description: 'Client Id' })
  client_id: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Api Key' })
  api_key: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Is Disabled', default: false })
  is_disabled: boolean;
}

export class CreateClientCredentialQuery {
  @ApiPropertyOptional({ description: 'User Id', type: Number })
  user_id?: number;
}
