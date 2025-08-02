import { Vehiculo } from '../models/Vehiculo';
import { VehiculoFactory, TipoVehiculo } from '../patterns/VehiculoFactory';
import { NotificadorEstadoVehiculo } from '../patterns/NotificadorEstado';

/**
 * Servicio para gestión de vehículos
 * Implementa la lógica de negocio relacionada con vehículos
 */
export class VehiculoService {
  private vehiculos: Vehiculo[] = [];
  private notificador: NotificadorEstadoVehiculo;

  constructor(notificador: NotificadorEstadoVehiculo) {
    this.notificador = notificador;
  }

  /**
   * Crear un vehículo usando el patrón Factory
   */
  public crearVehiculo(
    tipo: string,
    placa: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number,
    ...parametrosEspecificos: any[]
  ): Vehiculo {
    let tipoVehiculo: TipoVehiculo;

    switch (tipo.toLowerCase()) {
      case 'automovil':
        tipoVehiculo = TipoVehiculo.AUTOMOVIL;
        break;
      case 'motocicleta':
        tipoVehiculo = TipoVehiculo.MOTOCICLETA;
        break;
      case 'camion':
        tipoVehiculo = TipoVehiculo.CAMION;
        break;
      default:
        throw new Error(`Tipo de vehículo no válido: ${tipo}`);
    }

    const vehiculo = VehiculoFactory.crearVehiculo(
      tipoVehiculo,
      placa,
      marca,
      modelo,
      año,
      precioPorDia,
      ...parametrosEspecificos
    );

    this.vehiculos.push(vehiculo);
    this.notificador.notificar('vehiculo_creado', { vehiculo });

    return vehiculo;
  }

  /**
   * Crear vehículo predefinido para demostraciones
   */
  public crearVehiculoPredefinido(tipo: string, placa: string): Vehiculo {
    switch (tipo.toLowerCase()) {
      case 'automovil':
        return this.crearVehiculo(
          'automovil',
          placa,
          'Toyota',
          'Corolla',
          2023,
          45,
          4,
          'Manual',
          'Gasolina'
        );
      case 'motocicleta':
        return this.crearVehiculo(
          'motocicleta',
          placa,
          'Honda',
          'CBR',
          2023,
          30,
          600,
          'deportiva',
          false
        );
      case 'camion':
        return this.crearVehiculo(
          'camion',
          placa,
          'Volvo',
          'FH',
          2023,
          80,
          10,
          2,
          'Carga general'
        );
      default:
        throw new Error(`Tipo predefinido no válido: ${tipo}`);
    }
  }

  /**
   * Obtener todos los vehículos
   */
  public obtenerTodosLosVehiculos(): Vehiculo[] {
    return [...this.vehiculos];
  }

  /**
   * Buscar vehículo por ID
   */
  public buscarVehiculoPorId(id: string): Vehiculo | null {
    return this.vehiculos.find((v) => v.getId() === id) || null;
  }

  /**
   * Buscar vehículo por placa
   */
  public buscarVehiculoPorPlaca(placa: string): Vehiculo | null {
    return this.vehiculos.find((v) => v.getId() === placa) || null;
  }

  /**
   * Obtener vehículos disponibles
   */
  public obtenerVehiculosDisponibles(): Vehiculo[] {
    return this.vehiculos.filter((v) => v.isDisponible());
  }

  /**
   * Cambiar estado de vehículo
   */
  public cambiarEstadoVehiculo(id: string, disponible: boolean): void {
    const vehiculo = this.buscarVehiculoPorId(id);
    if (vehiculo) {
      if (disponible) {
        vehiculo.devolver();
      } else {
        vehiculo.alquilar();
      }
      this.notificador.notificar('estado_cambiado', { vehiculo, disponible });
    }
  }
}
