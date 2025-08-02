import { VehiculoService } from './VehiculoService';
import { UsuarioService } from './UsuarioService';
import { CalculadoraPrecio } from '../patterns/CalculadoraPrecio';

/**
 * Servicio para gestión de alquileres
 * Coordina vehículos, usuarios y cálculo de precios
 */
export class AlquilerService {
  private vehiculoService: VehiculoService;
  private usuarioService: UsuarioService;
  private calculadoraPrecio: CalculadoraPrecio;
  private alquileres: any[] = [];

  constructor(
    vehiculoService: VehiculoService,
    usuarioService: UsuarioService,
    calculadoraPrecio: CalculadoraPrecio
  ) {
    this.vehiculoService = vehiculoService;
    this.usuarioService = usuarioService;
    this.calculadoraPrecio = calculadoraPrecio;
  }

  /**
   * Cotizar un alquiler
   */
  public cotizarAlquiler(
    vehiculoId: string,
    usuarioId: string,
    dias: number,
    esFinDeSemana: boolean = false,
    esTemporadaAlta: boolean = false
  ): number | null {
    const vehiculo = this.vehiculoService.buscarVehiculoPorId(vehiculoId);
    const usuario = this.usuarioService.buscarUsuarioPorId(usuarioId);

    if (!vehiculo || !usuario) {
      return null;
    }

    if (!usuario.puedeAlquilar()) {
      throw new Error('El usuario no puede alquilar vehículos');
    }

    const precioBase = vehiculo.calcularCostoAlquiler(dias);
    const precio = this.calculadoraPrecio.calcularPrecio(
      vehiculo,
      dias,
      usuario
    );

    console.log('\n--- COTIZACIÓN DE ALQUILER ---');
    console.log(`   Vehículo: ${vehiculo.getMarca()} ${vehiculo.getModelo()}`);
    console.log(`   Cliente: ${usuario.getNombre()}`);
    console.log(`   Días: ${dias}`);
    console.log(`   Precio total: $${precio.toFixed(2)}`);
    console.log(`   Precio base: $${precioBase.toFixed(2)}`);
    console.log(`   Descuento aplicado: ${usuario.obtenerDescuento() * 100}%`);
    console.log('--------------------------------');

    return precio;
  }

  /**
   * Crear un alquiler
   */
  public crearAlquiler(
    vehiculoId: string,
    usuarioId: string,
    dias: number
  ): any {
    const precio = this.cotizarAlquiler(vehiculoId, usuarioId, dias);

    if (precio === null) {
      throw new Error('No se pudo crear el alquiler');
    }

    const alquiler = {
      id: `ALQ${Date.now()}`,
      vehiculoId,
      usuarioId,
      dias,
      precio,
      fechaInicio: new Date(),
      fechaFin: new Date(Date.now() + dias * 24 * 60 * 60 * 1000),
      activo: true,
    };

    this.alquileres.push(alquiler);
    this.vehiculoService.cambiarEstadoVehiculo(vehiculoId, false);

    return alquiler;
  }

  /**
   * Obtener alquileres activos
   */
  public obtenerAlquileresActivos(): any[] {
    return this.alquileres.filter((a) => a.activo);
  }

  /**
   * Finalizar un alquiler
   */
  public finalizarAlquiler(alquilerId: string): void {
    const alquiler = this.alquileres.find((a) => a.id === alquilerId);
    if (alquiler) {
      alquiler.activo = false;
      this.vehiculoService.cambiarEstadoVehiculo(alquiler.vehiculoId, true);
    }
  }
}
