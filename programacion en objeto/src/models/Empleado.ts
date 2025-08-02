import { Usuario } from './Usuario';

export enum Cargo {
  VENDEDOR = 'vendedor',
  SUPERVISOR = 'supervisor',
  GERENTE = 'gerente',
}

/**
 * Clase derivada que implementa HERENCIA y POLIMORFISMO
 */
export class Empleado extends Usuario {
  private cargo: Cargo;
  private salario: number;
  private codigoEmpleado: string;

  constructor(
    id: string,
    nombre: string,
    email: string,
    telefono: string,
    cargo: Cargo,
    salario: number,
    codigoEmpleado: string
  ) {
    super(id, nombre, email, telefono);
    this.cargo = cargo;
    this.salario = salario;
    this.codigoEmpleado = codigoEmpleado;
  }

  // Implementación polimórfica
  public obtenerDescuento(): number {
    switch (this.cargo) {
      case Cargo.VENDEDOR:
        return 0.15;
      case Cargo.SUPERVISOR:
        return 0.25;
      case Cargo.GERENTE:
        return 0.35;
      default:
        return 0;
    }
  }

  public puedeAlquilar(): boolean {
    return true; // Los empleados siempre pueden alquilar
  }

  public mostrarInformacion(): void {
    console.log(`=== EMPLEADO ===`);
    console.log(`ID: ${this.id}`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Email: ${this.email}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Código de empleado: ${this.codigoEmpleado}`);
    console.log(`Cargo: ${this.cargo}`);
    console.log(`Salario: $${this.salario}`);
    console.log(`Descuento empleado: ${this.obtenerDescuento() * 100}%`);
    console.log(
      `Fecha de registro: ${this.fechaRegistro.toLocaleDateString()}`
    );
  }

  // Métodos específicos
  public puedeGestionarVehiculos(): boolean {
    return this.cargo === Cargo.SUPERVISOR || this.cargo === Cargo.GERENTE;
  }

  public puedeVerReportes(): boolean {
    return this.cargo === Cargo.GERENTE;
  }

  // Getters
  public getCargo(): Cargo {
    return this.cargo;
  }
  public getSalario(): number {
    return this.salario;
  }
  public getCodigoEmpleado(): string {
    return this.codigoEmpleado;
  }
}
