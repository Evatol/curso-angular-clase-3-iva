import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DatetimeService {
  now(): Date {
    return new Date();
  }

  format(d: Date): string {
    // simple y legible (podés cambiar locale)
    return d.toLocaleString('es-PY');
  }
}
