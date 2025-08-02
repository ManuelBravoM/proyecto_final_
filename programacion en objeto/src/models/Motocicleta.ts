import { Vehiculo } from './Vehiculo';

/**
 * Clase derivada que implementa HERENCIA y POLIMORFISMO
 */
export class Motocicleta extends Vehiculo {
  private cilindrada: number;
  private tipoMotocicleta: string;
  private tieneMaletero: boolean;

  constructor(
    id: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number,
    cilindrada: number,
    tipoMotocicleta: string,
    tieneMaletero: boolean = false
  ) {
    super(id, marca, modelo, año, precioPorDia);
    this.cilindrada = cilindrada;
    this.tipoMotocicleta = tipoMotocicleta;
    this.tieneMaletero = tieneMaletero;
  }

  public calcularCostoMantenimiento(): number {
    const costoBase = 80;
    const factorCilindrada = this.cilindrada > 600 ? 30 : 15;
    const factorAño = (2024 - this.año) * 5;
    return costoBase + factorCilindrada + factorAño;
  }

  public obtenerCapacidad(): string {
    return this.tipoMotocicleta === 'touring' ? '1-2 pasajeros' : '1 pasajero';
  }

  public mostrarEspecificaciones(): void {
    console.log(`=== MOTOCICLETA ===`);
    console.log(`ID: ${this.id}`);
    console.log(`Marca: ${this.marca}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Año: ${this.año}`);
    console.log(`Cilindrada: ${this.cilindrada}cc`);
    console.log(`Tipo: ${this.tipoMotocicleta}`);
    console.log(`Maletero: ${this.tieneMaletero ? 'Sí' : 'No'}`);
    console.log(`Capacidad: ${this.obtenerCapacidad()}`);
    console.log(`Precio por día: $${this.precioPorDia}`);
    console.log(`Disponible: ${this.disponible ? 'Sí' : 'No'}`);
  }

  public getCilindrada(): number {
    return this.cilindrada;
  }
  public getTipoMotocicleta(): string {
    return this.tipoMotocicleta;
  }
  public tieneMaleteroDisponible(): boolean {
    return this.tieneMaletero;
  }
}
