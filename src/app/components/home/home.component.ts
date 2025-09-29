import { Component } from '@angular/core';
import { StoresService, Store } from './stores.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {

    words: string[] = ["GROCERIES", "TOYS", "GIFT", "SNACKS", "SHOES"];
    currentWord: string = this.words[0];
    private index: number = 0;
    private intervalId: any;
    stores: Store[] = [];

    constructor(private storesService: StoresService) {
        this.storesService.getStores().subscribe((items: Store[]) => {
            this.stores = items;
        });
    }
    ngOnInit(): void {
        this.intervalId = setInterval(() => {
            this.index = (this.index + 1) % this.words.length;
            this.currentWord = this.words[this.index];
        }, 3000); // change every 2s


    }

    ngOnDestroy(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    }
    goToStore(store: Store): void {
        localStorage.setItem('store-' + store.organizationId, JSON.stringify(store));
        localStorage.setItem('organizationId', store.organizationId);
        window.location.href = `/store/${store.organizationId}`;
    }
}

