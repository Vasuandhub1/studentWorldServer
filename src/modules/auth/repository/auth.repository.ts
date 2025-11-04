import { Injectable,Inject, Logger, BadRequestException } from "@nestjs/common";
import { IAuthRepository } from "./auth.repository.interface";
import { User } from "@prisma/client";
import { RegisterUserDTO } from "../dto/validations/registerUser.DTO";
import { PrismaService } from "src/infra/database/prisma.service";




@Injectable()
export class Auth implements IAuthRepository{
    private className =  "AUTH"

    constructor(@Inject(PrismaService) private readonly prisma :PrismaService){}

    async registerUser(data: RegisterUserDTO): Promise<User> {
        const functionName = "REGISTER_USER";
        try{
            const user =  await this.prisma.user.create({data})
            return user
        }catch(error:any){
            Logger.error(error.message,`${this.className}-${functionName}`)
            throw new BadRequestException(error)
        }
    }
}