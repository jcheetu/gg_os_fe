import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../../models/product.model';
import { environment } from '../../../../environment/environment';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private apiUrl = `${environment.apiUrl}/get-items`;

    constructor(private http: HttpClient) { }

    getProducts(): Observable<Product[]> {
        return this.http.get<{ items: Product[] }>(this.apiUrl).pipe(
            map(response => response.items.filter(p => p.can_be_sold))
        );
    }
}
