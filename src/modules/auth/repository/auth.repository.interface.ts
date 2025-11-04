import { User } from "@prisma/client";
import { RegisterUserDTO } from "../dto/validations/registerUser.DTO";

export interface IAuthRepository{
    registerUser(user:RegisterUserDTO):Promise<User>
}