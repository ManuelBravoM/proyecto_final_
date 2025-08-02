import { Vehiculo } from '../models/Vehiculo';
import { Automovil } from '../models/Automovil';
import { Motocicleta } from '../models/Motocicleta';
import { Camion } from '../models/Camion';

export enum TipoVehiculo {
  AUTOMOVIL = 'automovil',
  MOTOCICLETA = 'motocicleta',
  CAMION = 'camion',
}

/**
 * PATRÓN FACTORY
 * Crea diferentes tipos de vehículos sin exponer la lógica de creación
 */
export class VehiculoFactory {
  public static crearVehiculo(
    tipo: TipoVehiculo,
    id: string,
    marca: string,
    modelo: string,
    año: number,
    precioPorDia: number,
    ...parametrosEspecificos: any[]
  ): Vehiculo {
    switch (tipo) {
      case TipoVehiculo.AUTOMOVIL:
        return new Automovil(
          id,
          marca,
          modelo,
          año,
          precioPorDia,
          parametrosEspecificos[0] || 4, // numeroPuertas
          parametrosEspecificos[1] || 'Automática', // tipoTransmision
          parametrosEspecificos[2] || 'V6' // tipoMotor
        );

      case TipoVehiculo.MOTOCICLETA:
        return new Motocicleta(
          id,
          marca,
          modelo,
          año,
          precioPorDia,
          parametrosEspecificos[0] || 250, // cilindrada
          parametrosEspecificos[1] || 'deportiva', // tipoMotocicleta
          parametrosEspecificos[2] || false // tieneMaletero
        );

      case TipoVehiculo.CAMION:
        return new Camion(
          id,
          marca,
          modelo,
          año,
          precioPorDia,
          parametrosEspecificos[0] || 5, // capacidadCarga
          parametrosEspecificos[1] || 2, // numeroEjes
          parametrosEspecificos[2] || 'Carga seca' // tipoCarroceria
        );

      default:
        throw new Error(`Tipo de vehículo no soportado: ${tipo}`);
    }
  }

  /**
   * Método de conveniencia para crear vehículos con configuraciones predefinidas
   */
  public static crearVehiculoPredefinido(
    tipo: TipoVehiculo,
    id: string
  ): Vehiculo {
    const configuraciones = {
      [TipoVehiculo.AUTOMOVIL]: {
        marca: 'Toyota',
        modelo: 'Corolla',
        año: 2022,
        precio: 45,
        params: [4, 'Automática', 'V4'],
      },
      [TipoVehiculo.MOTOCICLETA]: {
        marca: 'Honda',
        modelo: 'CBR600RR',
        año: 2023,
        precio: 35,
        params: [600, 'deportiva', false],
      },
      [TipoVehiculo.CAMION]: {
        marca: 'Volvo',
        modelo: 'FH16',
        año: 2021,
        precio: 120,
        params: [10, 3, 'Carga seca'],
      },
    };

    const config = configuraciones[tipo];
    return this.crearVehiculo(
      tipo,
      id,
      config.marca,
      config.modelo,
      config.año,
      config.precio,
      ...config.params
    );
  }
}
