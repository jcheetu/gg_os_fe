import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductDataService {
    storesData = [ /* ... your data from data.js ... */];
    productsData = { /* ... your data from data.js ... */ };

    getStores() {
        return this.storesData;
    }

    getProductsByStore(storeId: string) {
      //  return this.productsData[storeId] || [];
    }
}
