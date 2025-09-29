import { Component, OnInit } from '@angular/core';
declare var $: any;
import { Router } from '@angular/router';

import { CartService } from './services/cart.service';
@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
    cartCount: number = 0;
    constructor(public router: Router, private cartService: CartService) {
        this.cartService.cartCount$.subscribe(count => {
            this.cartCount = count;
            console.log(this.cartCount);
        });
    }
    title = 'PieStore';
    ngOnInit() {

        $(window).scroll(function () {
            var sticky = $('.header-inner'),
                scroll = $(window).scrollTop();

            if (scroll >= 100) sticky.addClass('fixed');
            else sticky.removeClass('fixed');
        });
    }
    openCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');

        if (sidebar) {
            sidebar.classList.add('open');
            overlay?.classList.add('active');
        }
    }
    toggleMobileMenu() {
        document.getElementById('navLinks')?.classList.toggle('show');
    }


}
