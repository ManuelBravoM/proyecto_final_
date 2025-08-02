import { Vehiculo } from './Vehiculo';

/**
 * Clase derivada que implementa HERENCIA y POLIMORFISMO
 */
export class Camion extends Vehiculo {
  private capacidadCarga: number; // en toneladas
  private numeroEjes: number;
  private tipoCarroceria: string;

  constructor(
    id: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number,
    capacidadCarga: number,
    numeroEjes: number,
    tipoCarroceria: string
  ) {
    super(id, marca, modelo, año, precioPorDia);
    this.capacidadCarga = capacidadCarga;
    this.numeroEjes = numeroEjes;
    this.tipoCarroceria = tipoCarroceria;
  }

  // Implementación polimórfica
  public calcularCostoMantenimiento(): number {
    const costoBase = 300;
    const factorCarga = this.capacidadCarga * 20;
    const factorEjes = this.numeroEjes * 25;
    const factorAño = (2024 - this.año) * 15;
    return costoBase + factorCarga + factorEjes + factorAño;
  }

  public obtenerCapacidad(): string {
    return `${this.capacidadCarga} toneladas de carga`;
  }

  public mostrarEspecificaciones(): void {
    console.log(`=== CAMIÓN ===`);
    console.log(`ID: ${this.id}`);
    console.log(`Marca: ${this.marca}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Año: ${this.año}`);
    console.log(`Capacidad de carga: ${this.capacidadCarga} toneladas`);
    console.log(`Número de ejes: ${this.numeroEjes}`);
    console.log(`Tipo de carrocería: ${this.tipoCarroceria}`);
    console.log(`Precio por día: $${this.precioPorDia}`);
    console.log(`Disponible: ${this.disponible ? 'Sí' : 'No'}`);
  }

  public puedeCargar(peso: number): boolean {
    return peso <= this.capacidadCarga;
  }

  public getCapacidadCarga(): number {
    return this.capacidadCarga;
  }
  public getNumeroEjes(): number {
    return this.numeroEjes;
  }
  public getTipoCarroceria(): string {
    return this.tipoCarroceria;
  }
}
