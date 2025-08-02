import { Vehiculo } from './Vehiculo';

/**
 * Clase derivada que implementa HERENCIA y POLIMORFISMO
 */
export class Automovil extends Vehiculo {
  private numeroPuertas: number;
  private tipoTransmision: string;
  private tipoMotor: string;

  constructor(
    id: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number,
    numeroPuertas: number,
    tipoTransmision: string,
    tipoMotor: string
  ) {
    super(id, marca, modelo, año, precioPorDia);
    this.numeroPuertas = numeroPuertas;
    this.tipoTransmision = tipoTransmision;
    this.tipoMotor = tipoMotor;
  }

  public calcularCostoMantenimiento(): number {
    const costoBase = 150;
    const factorAño = (2024 - this.año) * 10;
    const factorMotor = this.tipoMotor === 'V8' ? 50 : 0;
    return costoBase + factorAño + factorMotor;
  }

  public obtenerCapacidad(): string {
    return `${this.numeroPuertas === 2 ? '2-4' : '4-5'} pasajeros`;
  }

  public mostrarEspecificaciones(): void {
    console.log(`=== AUTOMÓVIL ===`);
    console.log(`ID: ${this.id}`);
    console.log(`Marca: ${this.marca}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Año: ${this.año}`);
    console.log(`Puertas: ${this.numeroPuertas}`);
    console.log(`Transmisión: ${this.tipoTransmision}`);
    console.log(`Motor: ${this.tipoMotor}`);
    console.log(`Capacidad: ${this.obtenerCapacidad()}`);
    console.log(`Precio por día: $${this.precioPorDia}`);
    console.log(`Disponible: ${this.disponible ? 'Sí' : 'No'}`);
  }

  public getNumeroPuertas(): number {
    return this.numeroPuertas;
  }
  public getTipoTransmision(): string {
    return this.tipoTransmision;
  }
  public getTipoMotor(): string {
    return this.tipoMotor;
  }
}
