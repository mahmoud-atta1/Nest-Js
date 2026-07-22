import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { map, Observable } from "rxjs";

@Injectable()
export class WrapDataInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Before Request
    console.log("Before, Request Intercepting >>");

    return next.handle().pipe(
      map((data) => {
        console.log("After Response Intercepting >>", data);

        return {response :data};
      }),
    );
  }
}
