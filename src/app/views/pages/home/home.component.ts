import { Component, AfterViewInit, HostListener, ViewEncapsulation, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class HomeComponent implements AfterViewInit {
  navbarOpen = false;
  dropdownOpen = false;
  scrolledFromTop = false;
  isDarkMode = false;

  constructor(private elementRef: ElementRef) {} // ✅ Inyección del ElementRef

  menuItems = [
    { label: 'Inicio', link: '#features' },
    { label: 'Nosotros', link: '#about' },
    { label: 'Servicios', link: '#pricing' },
    { label: 'Reseñas', link: '#testimonial' },
    { label: 'Contactanos', link: '#contact' },
  ];

  ngAfterViewInit(): void {
    if ((window as any).GLightbox) {
      (window as any).GLightbox({ selector: '.glightbox' });
    }

    if ((window as any).WOW) {
      new (window as any).WOW().init();
    }

    this.scrolledFromTop = window.scrollY > 0;

    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    document.documentElement.classList.toggle('dark', this.isDarkMode);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolledFromTop = window.scrollY > 0;
    this.updateActiveSection();
  }

  private updateActiveSection(): void {
    const shadowRoot = this.elementRef.nativeElement.shadowRoot as ShadowRoot;
    const sections = shadowRoot.querySelectorAll('.scroll-menu') as NodeListOf<HTMLElement>;
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
    const scrollOffset = scrollPos + 73;

    sections.forEach((section: HTMLElement) => {
      const val = section.getAttribute('href');
      if (!val) return;
      const refElement = shadowRoot.querySelector(val) as HTMLElement | null;
      if (!refElement) return;

      if (
        refElement.offsetTop <= scrollOffset &&
        refElement.offsetTop + refElement.offsetHeight > scrollOffset
      ) {
        shadowRoot.querySelectorAll('.scroll-menu').forEach((el) => {
  (el as HTMLElement).classList.remove('text-primary');
});
        section.classList.add('text-primary');
      } else {
        section.classList.remove('text-primary');
      }
    });
  }

  scrollToSection(targetId: string): void {
    const shadowRoot = this.elementRef.nativeElement.shadowRoot as ShadowRoot;
    const element = shadowRoot.querySelector(targetId) as HTMLElement | null;
    if (element) {
      const headerOffset = 68;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      this.navbarOpen = false;
    }
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.classList.toggle('dark', this.isDarkMode);
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }
}
