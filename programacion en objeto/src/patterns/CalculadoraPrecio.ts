import { Vehiculo } from '../models/Vehiculo';
import { Usuario } from '../models/Usuario';

/**
 * PATRÓN STRATEGY
 * Define diferentes estrategias para calcular precios de alquiler
 */

// Interfaz Strategy
export interface EstrategiaCalculoPrecio {
  calcular(vehiculo: Vehiculo, dias: number, usuario: Usuario): number;
}

// Estrategia para días normales
export class CalculoPrecioNormal implements EstrategiaCalculoPrecio {
  calcular(vehiculo: Vehiculo, dias: number, usuario: Usuario): number {
    const precioBase = vehiculo.calcularCostoAlquiler(dias);
    const descuento = usuario.obtenerDescuento();
    return precioBase * (1 - descuento);
  }
}

// Estrategia para fines de semana (precio aumentado)
export class CalculoPrecioFinDeSemana implements EstrategiaCalculoPrecio {
  calcular(vehiculo: Vehiculo, dias: number, usuario: Usuario): number {
    const precioBase = vehiculo.calcularCostoAlquiler(dias);
    const incrementoFinDeSemana = 1.3; // 30% más caro
    const descuento = usuario.obtenerDescuento();
    return precioBase * incrementoFinDeSemana * (1 - descuento);
  }
}

// Estrategia para temporada alta
export class CalculoPrecioTemporadaAlta implements EstrategiaCalculoPrecio {
  calcular(vehiculo: Vehiculo, dias: number, usuario: Usuario): number {
    const precioBase = vehiculo.calcularCostoAlquiler(dias);
    const incrementoTemporadaAlta = 1.5; // 50% más caro
    const descuento = usuario.obtenerDescuento();
    return precioBase * incrementoTemporadaAlta * (1 - descuento);
  }
}

// Estrategia para alquileres de larga duración (descuento adicional)
export class CalculoPrecioLargaDuracion implements EstrategiaCalculoPrecio {
  calcular(vehiculo: Vehiculo, dias: number, usuario: Usuario): number {
    const precioBase = vehiculo.calcularCostoAlquiler(dias);
    const descuentoLargaDuracion = dias > 7 ? 0.15 : 0; // 15% descuento si es más de 7 días
    const descuentoUsuario = usuario.obtenerDescuento();
    const descuentoTotal = Math.min(
      descuentoLargaDuracion + descuentoUsuario,
      0.4
    ); // Máximo 40%
    return precioBase * (1 - descuentoTotal);
  }
}

/**
 * Context del patrón Strategy
 */
export class CalculadoraPrecio {
  private estrategia: EstrategiaCalculoPrecio;

  constructor(estrategia: EstrategiaCalculoPrecio) {
    this.estrategia = estrategia;
  }

  public setEstrategia(estrategia: EstrategiaCalculoPrecio): void {
    this.estrategia = estrategia;
  }

  public calcularPrecio(
    vehiculo: Vehiculo,
    dias: number,
    usuario: Usuario
  ): number {
    return this.estrategia.calcular(vehiculo, dias, usuario);
  }

  /**
   * Método de conveniencia para seleccionar estrategia automáticamente
   */
  public static seleccionarEstrategia(
    dias: number,
    esFinDeSemana: boolean,
    esTemporadaAlta: boolean
  ): EstrategiaCalculoPrecio {
    if (esTemporadaAlta) {
      return new CalculoPrecioTemporadaAlta();
    } else if (esFinDeSemana) {
      return new CalculoPrecioFinDeSemana();
    } else if (dias > 7) {
      return new CalculoPrecioLargaDuracion();
    } else {
      return new CalculoPrecioNormal();
    }
  }
}
