/**
 * Clase base abstracta para usuarios del sistema
 * Implementa herencia como concepto fundamental
 */
export abstract class Usuario {
  protected id: string;
  protected nombre: string;
  protected email: string;
  protected telefono: string;
  protected fechaRegistro: Date;

  constructor(id: string, nombre: string, email: string, telefono: string) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    this.fechaRegistro = new Date();
  }

  // Métodos abstractos que implementan polimorfismo
  public abstract obtenerDescuento(): number;
  public abstract puedeAlquilar(): boolean;
  public abstract mostrarInformacion(): void;

  // Métodos comunes
  public getId(): string {
    return this.id;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public getEmail(): string {
    return this.email;
  }

  public getTelefono(): string {
    return this.telefono;
  }

  public getFechaRegistro(): Date {
    return this.fechaRegistro;
  }

  public toString(): string {
    return `${this.nombre} (${this.id}) - ${this.email}`;
  }
}
