import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
    selector: '[appScrollAnimate]'
})
export class ScrollAnimateDirective implements AfterViewInit {
    constructor(private el: ElementRef) { }

    ngAfterViewInit() {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.el.nativeElement.classList.add('animate-in');
            }
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        observer.observe(this.el.nativeElement);
    }
}
