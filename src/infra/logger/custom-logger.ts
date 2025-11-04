import { ConsoleLogger } from "@nestjs/common"


export class CustomLogger extends ConsoleLogger{

    log(message:string,context?:string){
        super.log(message,context)
    }

    warn(message: unknown, context?:string): void {
        super.warn(message,context)
    }
    
    error(message: unknown, stack?: unknown, context?: unknown): void {
        super.error(message,stack?stack:context)
    }

}

