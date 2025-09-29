import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { DeliveryOption } from '../checkout/checkout.enum';


export interface Store {
    storeId: string;
    storeName: string;
    ownerName: string;
    contactEmail: string;
    contactPhone: string;
    whatsappNumber: string;
    domain: string;
    organizationId: string;
    address: {
        street: string;
        city: string;
        state: string;
        country: string;
        postalCode: string;
    };
    bannerImage: string;
    geoLocation: {
        lat: number;
        lng: number;
    };
    storeType: string;
    productCategories: string[];
    currency: string;
    taxConfig: {
        gstNumber: string;
        taxRate: number;
    };
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    logoImage: string;
    checkoutOptions: {
        delivery: DeliveryOption[];
        deliveryFee: number;
    };
    gmbIframe: string;
}

@Injectable({
    providedIn: 'root'
})
export class StoresService {
    private apiUrl = `${environment.apiUrl}/stores`;

    constructor(private http: HttpClient) { }

    getStores(): Observable<Store[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            map(items =>
                items.map(item => ({
                    storeId: item.storeId ?? item.id ?? '',
                    storeName: item.storeName ?? item.name ?? '',
                    ownerName: item.ownerName ?? item.owner ?? '',
                    contactEmail: item.contactEmail ?? '',
                    contactPhone: item.contactPhone ?? '',
                    whatsappNumber: item.whatsappNumber ?? '',
                    domain: item.domain ?? '',
                    organizationId: item.organizationId ?? '',
                    address: item.address ?? {
                        street: '', city: '', state: '', country: '', postalCode: ''
                    },
                    geoLocation: item.geoLocation ?? { lat: 0, lng: 0 },
                    storeType: item.storeType ?? '',
                    productCategories: item.productCategories ?? [],
                    currency: item.currency ?? '',
                    taxConfig: item.taxConfig ?? { gstNumber: '', taxRate: 0 },
                    isActive: item.isActive ?? false,
                    createdAt: item.createdAt ?? '',
                    updatedAt: item.updatedAt ?? '',
                    logoImage: item.logoImage ?? '',
                    checkoutOptions: {
                        delivery: item.checkoutOptions.delivery,
                        deliveryFee: item.checkoutOptions.deliveryFee
                    },
                    gmbIframe: item.gmbIframe,
                    bannerImage: item.bannerImage
                }))
            )
        );
    }
}
