/**
 * Patrón Singleton para gestión de base de datos
 * Garantiza una única instancia del gestor de base de datos
 */
export class DatabaseManager {
  private static instance: DatabaseManager;
  private datos: any = {
    vehiculos: [],
    usuarios: [],
    alquileres: [],
    estadisticas: {
      totalVehiculos: 0,
      vehiculosDisponibles: 0,
      vehiculosAlquilados: 0,
      totalUsuarios: 0,
      alquileresActivos: 0,
      totalAlquileres: 0,
      ingresosTotales: 0,
    },
  };

  private constructor() {
    console.log('🗄️ Inicializando DatabaseManager (Singleton)');
  }

  public static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  public guardarVehiculo(vehiculo: any): void {
    this.datos.vehiculos.push(vehiculo);
    this.actualizarEstadisticas();
  }

  public guardarUsuario(usuario: any): void {
    this.datos.usuarios.push(usuario);
    this.actualizarEstadisticas();
  }

  public guardarAlquiler(alquiler: any): void {
    this.datos.alquileres.push(alquiler);
    this.actualizarEstadisticas();
  }

  public obtenerEstadisticas(): any {
    return { ...this.datos.estadisticas };
  }

  private actualizarEstadisticas(): void {
    this.datos.estadisticas.totalVehiculos = this.datos.vehiculos.length;
    this.datos.estadisticas.totalUsuarios = this.datos.usuarios.length;
    this.datos.estadisticas.totalAlquileres = this.datos.alquileres.length;

    // Simular cálculos más complejos
    this.datos.estadisticas.vehiculosDisponibles = Math.floor(
      this.datos.estadisticas.totalVehiculos * 0.7
    );
    this.datos.estadisticas.vehiculosAlquilados =
      this.datos.estadisticas.totalVehiculos -
      this.datos.estadisticas.vehiculosDisponibles;
    this.datos.estadisticas.alquileresActivos = Math.floor(
      this.datos.estadisticas.totalAlquileres * 0.3
    );
    this.datos.estadisticas.ingresosTotales =
      this.datos.estadisticas.totalAlquileres * 150; // Promedio de $150 por alquiler
  }
}
