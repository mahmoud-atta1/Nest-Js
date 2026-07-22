import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { WrapDataInterceptor } from "./common/interceptors/wrap-data/wrap-data.interceptor";
import { timeout } from "rxjs";
import { TimeoutInterceptor } from "./common/interceptors/timeout/timeout.interceptor";
import { CustomExceptionFilter } from "./common/filters/custom-exception/custom-exception.filter";
import { AuthGuard } from "./common/guards/auth/auth.guard";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.useGlobalInterceptors(
    new WrapDataInterceptor(),
    new TimeoutInterceptor(),
  );
  app.useGlobalGuards(new AuthGuard());
  
  await app.listen(3000);
}

bootstrap();
