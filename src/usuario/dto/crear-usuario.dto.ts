import { IsInt, IsNotEmpty, IsString, MinLength, IsDateString } from 'class-validator';

export class CrearUsuarioDto {
    @IsString()
    @IsNotEmpty()
    nombres: string;

    @IsString()
    @IsNotEmpty()
    apellidos: string;

    @IsNotEmpty()
    @IsDateString({}, { message: 'La fecha de nacimiento debe tener formato válido (YYYY-MM-DD)' })
    fechaNacimiento: string;

    @IsInt()
    @IsNotEmpty()
    idRol: number;

    @IsInt()
    @IsNotEmpty()
    idTienda: number;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    nombreUsuario: string;


    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    contrasenia: string;

    @IsInt()
    estado: number;
}
