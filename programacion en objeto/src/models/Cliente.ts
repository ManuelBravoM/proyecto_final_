import { Usuario } from './Usuario';

export enum TipoCliente {
  REGULAR = 'regular',
  PREMIUM = 'premium',
  VIP = 'vip',
}

/**
 * Clase derivada que implementa HERENCIA y POLIMORFISMO
 */
export class Cliente extends Usuario {
  private tipoCliente: TipoCliente;
  private numeroAlquileres: number;
  private licenciaConducir: string;

  constructor(
    id: string,
    nombre: string,
    email: string,
    telefono: string,
    licenciaConducir: string,
    tipoCliente: TipoCliente = TipoCliente.REGULAR
  ) {
    super(id, nombre, email, telefono);
    this.tipoCliente = tipoCliente;
    this.numeroAlquileres = 0;
    this.licenciaConducir = licenciaConducir;
  }

  // Implementación polimórfica
  public obtenerDescuento(): number {
    switch (this.tipoCliente) {
      case TipoCliente.REGULAR:
        return this.numeroAlquileres > 5 ? 0.05 : 0;
      case TipoCliente.PREMIUM:
        return 0.1;
      case TipoCliente.VIP:
        return 0.2;
      default:
        return 0;
    }
  }

  public puedeAlquilar(): boolean {
    return this.licenciaConducir !== null && this.licenciaConducir.length > 0;
  }

  public mostrarInformacion(): void {
    console.log(`=== CLIENTE ===`);
    console.log(`ID: ${this.id}`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Email: ${this.email}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Tipo: ${this.tipoCliente}`);
    console.log(`Licencia: ${this.licenciaConducir}`);
    console.log(`Alquileres realizados: ${this.numeroAlquileres}`);
    console.log(`Descuento actual: ${this.obtenerDescuento() * 100}%`);
    console.log(
      `Fecha de registro: ${this.fechaRegistro.toLocaleDateString()}`
    );
  }

  // Métodos específicos
  public incrementarAlquileres(): void {
    this.numeroAlquileres++;
    this.actualizarTipoCliente();
  }

  private actualizarTipoCliente(): void {
    if (this.numeroAlquileres >= 20) {
      this.tipoCliente = TipoCliente.VIP;
    } else if (this.numeroAlquileres >= 10) {
      this.tipoCliente = TipoCliente.PREMIUM;
    }
  }

  // Getters
  public getTipoCliente(): TipoCliente {
    return this.tipoCliente;
  }
  public getNumeroAlquileres(): number {
    return this.numeroAlquileres;
  }
  public getLicenciaConducir(): string {
    return this.licenciaConducir;
  }
}
