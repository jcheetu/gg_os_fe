// src/app/services/order.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { OrderRequest } from '../../models/order.request.model';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private apiUrl = `${environment.apiUrl}/create-order`; // adjust if needed

    constructor(private http: HttpClient) { }

    createOrder(orderData: OrderRequest): Observable<any> {
        return this.http.post(this.apiUrl, orderData);
    }
}
