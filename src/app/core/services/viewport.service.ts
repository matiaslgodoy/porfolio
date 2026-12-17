import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Envuelve IntersectionObserver en un Observable para que directivas y
 * servicios no dependan de la API del navegador directamente.
 */
@Injectable({ providedIn: 'root' })
export class ViewportService {
  observe(
    element: Element,
    options?: IntersectionObserverInit,
  ): Observable<IntersectionObserverEntry> {
    return new Observable((subscriber) => {
      if (typeof IntersectionObserver === 'undefined') {
        // Entornos sin soporte (tests, navegadores antiguos): se considera visible.
        subscriber.next({ isIntersecting: true, target: element } as IntersectionObserverEntry);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => subscriber.next(entry)),
        options,
      );
      observer.observe(element);
      return () => observer.disconnect();
    });
  }
}
