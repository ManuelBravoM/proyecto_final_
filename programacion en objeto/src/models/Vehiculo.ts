/**
 * Clase abstracta base para todos los vehículos
 * Implementa el concepto de HERENCIA
 */
export abstract class Vehiculo {
  protected id: string;
  protected marca: string;
  protected modelo: string;
  protected año: number;
  protected disponible: boolean;
  protected precioPorDia: number;

  constructor(
    id: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number
  ) {
    this.id = id;
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
    this.disponible = true;
    this.precioPorDia = precioPorDia;
  }

  abstract calcularCostoMantenimiento(): number;
  abstract obtenerCapacidad(): string;
  abstract mostrarEspecificaciones(): void;

  public alquilar(): boolean {
    if (this.disponible) {
      this.disponible = false;
      return true;
    }
    return false;
  }

  public devolver(): void {
    this.disponible = true;
  }

  public calcularCostoAlquiler(dias: number): number {
    return this.precioPorDia * dias;
  }

  // Getters
  public getId(): string {
    return this.id;
  }
  public getMarca(): string {
    return this.marca;
  }
  public getModelo(): string {
    return this.modelo;
  }
  public getAño(): number {
    return this.año;
  }
  public isDisponible(): boolean {
    return this.disponible;
  }
  public getPrecioPorDia(): number {
    return this.precioPorDia;
  }

  public toString(): string {
    return `${this.marca} ${this.modelo} (${this.año}) - ID: ${this.id}`;
  }
}
