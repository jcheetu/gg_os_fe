import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // You can fetch orgId from storage/session
        const organizationId = localStorage.getItem('organizationId') || 'default-org-id';

        // Clone the request and add custom header
        const clonedRequest = req.clone({
            setHeaders: {
                'x-organization-id': organizationId
            }
        });

        return next.handle(clonedRequest);
    }
}
