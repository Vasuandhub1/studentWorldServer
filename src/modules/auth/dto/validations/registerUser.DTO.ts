import  {ApiProperty} from "@nestjs/swagger"
import { OrgType } from "@prisma/client"
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, IsStrongPassword, IsUrl } from "class-validator"


export class RegisterUserDTO{

    @ApiProperty({description:"User Name",example:"Denim Json"})
    @IsString()
    @IsNotEmpty()
    name:string

    @ApiProperty({description:"User Email", example:"jone@gmail.com"})
    @IsEmail()
    @IsNotEmpty()
    email:string

    @ApiProperty({description:"User Phone", example:"84676475687"})
    @IsPhoneNumber()
    @IsOptional()
    phone?:number

    @ApiProperty({description:"User Profile Url", example:"dn/efdwfew/fcrewc/re"})
    @IsUrl()
    @IsOptional()
    profileUrl?:string

    @ApiProperty({description:"User Password ", example:"***********"})
    @IsStrongPassword()
    @IsNotEmpty()
    password:string

    @ApiProperty({description:"User Role", example:"Admin"})
    @IsString()
    @IsNotEmpty()
    roleId:string

     @ApiProperty({description:"User Org", example:"Vector"})
    @IsString()
    @IsNotEmpty()
    orgId:string



}