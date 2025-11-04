import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {ValidationPipe} from "@nestjs/common"
import { CustomLogger } from './infra/logger/custom-logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:true,
      forbidNonWhitelisted:true,
      transform:true
    })
  )

  const logger  =  new CustomLogger()

  app.useLogger(logger)

  // setting up swagger 
  const config = new DocumentBuilder()
  .setTitle("Student World API")
  .setDescription("Student World Api Descriptions")
  .setVersion("1.0")
  .addTag("Student")
  .build()

  const documentFactory =  ()=> SwaggerModule.createDocument(app,config)
  SwaggerModule.setup("api",app,documentFactory)



  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
