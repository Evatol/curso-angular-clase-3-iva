import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IvaService {

  constructor() { }

  calcularIva(price: number): number {
    return price * 0.10;
  }

  calcularTotal(price: number): number {
    return price + this.calcularIva(price);
  }

}
