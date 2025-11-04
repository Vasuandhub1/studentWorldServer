import { ApiProperty } from "@nestjs/swagger"
import { OrgType } from "@prisma/client"
import { IsEmail, IsEnum, IsNotEmpty, IsPhoneNumber, IsString } from "class-validator"


export class RegisterOrgDTO{
     @ApiProperty({description:"Organization Name", example:"Vector School"})
    @IsString()
    @IsNotEmpty()
    Orgname:string

    @ApiProperty({description:"Organization Origin city", example:"Indore"})
    @IsString()
    @IsNotEmpty()
    city:string

    @ApiProperty({description:"Organization Origin Country", example:"India"})
    @IsString()
    @IsNotEmpty()
    country:string

    @ApiProperty({description:"Organization registration No", example:"RegistrationNo"})
    @IsString()
    @IsNotEmpty()
    registrationNo:string

    @ApiProperty({description:"Organization Email", example:"Orgexample@gmail.com"})
    @IsEmail()
    @IsNotEmpty()
    orgEmail:string

    @ApiProperty({description:"Organization Phoen", example:"97873158"})
    @IsPhoneNumber()
    @IsNotEmpty()
    orgPhone:string

    @ApiProperty({description:"Organization Type", example:"School or University"})
    @IsEnum(OrgType)
    @IsNotEmpty()
    type:OrgType
}