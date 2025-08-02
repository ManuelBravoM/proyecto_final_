import { VehiculoService } from '../services/VehiculoService';
import { UsuarioService } from '../services/UsuarioService';
import { AlquilerService } from '../services/AlquilerService';
import { DatabaseManager } from '../patterns/DatabaseManager';
import {
  NotificadorEstadoVehiculo,
  NotificadorSistema,
  NotificadorEmail,
  NotificadorSMS,
} from '../patterns/NotificadorEstado';
import {
  CalculadoraPrecio,
  CalculoPrecioNormal,
} from '../patterns/CalculadoraPrecio';

/**
 * Controlador principal del sistema
 * Implementa la arquitectura MVC coordinando servicios y vistas
 */
export class SistemaController {
  private vehiculoService: VehiculoService;
  private usuarioService: UsuarioService;
  private alquilerService: AlquilerService;
  private db: DatabaseManager;
  private notificador: NotificadorEstadoVehiculo;

  constructor() {
    this.notificador = new NotificadorEstadoVehiculo();
    this.configurarObservadores();

    this.vehiculoService = new VehiculoService(this.notificador);
    this.usuarioService = new UsuarioService();
    this.alquilerService = new AlquilerService(
      this.vehiculoService,
      this.usuarioService,
      new CalculadoraPrecio(new CalculoPrecioNormal())
    );

    this.db = DatabaseManager.getInstance();
  }

  private configurarObservadores(): void {
    const notificadorSistema = new NotificadorSistema();
    const notificadorEmail = new NotificadorEmail('admin@vehiculos.com');
    const notificadorSMS = new NotificadorSMS('+1234567890');

    this.notificador.agregarObservador(notificadorSistema);
    this.notificador.agregarObservador(notificadorEmail);
    this.notificador.agregarObservador(notificadorSMS);
  }

  /**
   * Inicializar datos de prueba
   */
  public inicializarDatosPrueba(): void {
    console.log('🔄 Inicializando datos de prueba...\n');

    // Crear vehículos de prueba usando Factory Pattern
    this.vehiculoService.crearVehiculo(
      'automovil' as any,
      'AUTO001',
      'Toyota',
      'Camry',
      2022,
      50,
      4,
      'Automática',
      'V6'
    );
    this.vehiculoService.crearVehiculo(
      'motocicleta' as any,
      'MOTO001',
      'Honda',
      'CBR600RR',
      2023,
      35,
      600,
      'deportiva',
      false
    );
    this.vehiculoService.crearVehiculo(
      'camion' as any,
      'CAM001',
      'Volvo',
      'FH16',
      2021,
      120,
      15,
      3,
      'Carga seca'
    );

    // Crear usuarios de prueba
    this.usuarioService.crearCliente(
      'CLI001',
      'Juan Pérez',
      'juan@email.com',
      '123-456-7890',
      'LIC123456'
    );
    this.usuarioService.crearEmpleado(
      'EMP001',
      'María García',
      'maria@vehiculos.com',
      '098-765-4321',
      'gerente' as any,
      5000,
      'EMP001'
    );

    console.log('✅ Datos de prueba inicializados correctamente\n');
  }

  /**
   * Mostrar menú principal
   */
  public mostrarMenuPrincipal(): void {
    console.log('\n' + '='.repeat(50));
    console.log('🚗 SISTEMA DE GESTIÓN DE VEHÍCULOS');
    console.log('='.repeat(50));
    console.log('1. Gestión de Vehículos');
    console.log('2. Gestión de Usuarios');
    console.log('3. Gestión de Alquileres');
    console.log('4. Reportes y Estadísticas');
    console.log('5. Configuración del Sistema');
    console.log('0. Salir');
    console.log('='.repeat(50));
  }

  /**
   * Mostrar menú de gestión de vehículos
   */
  public mostrarMenuVehiculos(): void {
    console.log('\n--- GESTIÓN DE VEHÍCULOS ---');
    console.log('1. Crear vehículo');
    console.log('2. Listar todos los vehículos');
    console.log('3. Listar vehículos disponibles');
    console.log('4. Buscar vehículo');
    console.log('5. Mostrar detalles de vehículo');
    console.log('6. Enviar a mantenimiento');
    console.log('7. Calcular costos de mantenimiento');
    console.log('8. Eliminar vehículo');
    console.log('0. Volver al menú principal');
  }

  /**
   * Mostrar menú de gestión de usuarios
   */
  public mostrarMenuUsuarios(): void {
    console.log('\n--- GESTIÓN DE USUARIOS ---');
    console.log('1. Crear cliente');
    console.log('2. Crear empleado');
    console.log('3. Listar todos los usuarios');
    console.log('4. Buscar usuario');
    console.log('5. Mostrar información de usuario');
    console.log('6. Estadísticas de usuarios');
    console.log('7. Eliminar usuario');
    console.log('0. Volver al menú principal');
  }

  /**
   * Mostrar menú de gestión de alquileres
   */
  public mostrarMenuAlquileres(): void {
    console.log('\n--- GESTIÓN DE ALQUILERES ---');
    console.log('1. Crear alquiler');
    console.log('2. Finalizar alquiler');
    console.log('3. Cotizar alquiler');
    console.log('4. Listar alquileres activos');
    console.log('5. Ver historial de alquileres');
    console.log('6. Estadísticas de alquileres');
    console.log('0. Volver al menú principal');
  }

  /**
   * Mostrar estadísticas generales del sistema
   */
  public mostrarEstadisticasGenerales(): void {
    console.log('\n' + '='.repeat(50));
    console.log('📊 ESTADÍSTICAS GENERALES DEL SISTEMA');
    console.log('='.repeat(50));

    const estadisticas = this.db.obtenerEstadisticas();

    console.log(`🚗 Vehículos:`);
    console.log(`   Total: ${estadisticas.totalVehiculos}`);
    console.log(`   Disponibles: ${estadisticas.vehiculosDisponibles}`);
    console.log(`   Alquilados: ${estadisticas.vehiculosAlquilados}`);

    console.log(`\n👥 Usuarios:`);
    console.log(`   Total: ${estadisticas.totalUsuarios}`);

    console.log(`\n📋 Alquileres:`);
    console.log(`   Activos: ${estadisticas.alquileresActivos}`);
    console.log(`   Total histórico: ${estadisticas.totalAlquileres}`);

    console.log(`\n💰 Ingresos:`);
    console.log(`   Total: $${estadisticas.ingresosTotales.toFixed(2)}`);

    console.log('='.repeat(50));
  }

  /**
   * Demostrar polimorfismo con diferentes tipos de vehículos
   */
  public demostrarPolimorfismo(): void {
    console.log('\n' + '='.repeat(50));
    console.log('🔄 DEMOSTRACIÓN DE POLIMORFISMO');
    console.log('='.repeat(50));

    const vehiculos = this.vehiculoService.obtenerTodosLosVehiculos();

    if (vehiculos.length === 0) {
      console.log('❌ No hay vehículos para demostrar polimorfismo');
      return;
    }

    vehiculos.forEach((vehiculo, index) => {
      console.log(`\n--- Vehículo ${index + 1} ---`);

      // Polimorfismo: cada tipo de vehículo implementa estos métodos de manera diferente
      vehiculo.mostrarEspecificaciones();
      console.log(`Capacidad: ${vehiculo.obtenerCapacidad()}`);
      console.log(
        `Costo de mantenimiento: $${vehiculo.calcularCostoMantenimiento()}`
      );
      console.log('-'.repeat(30));
    });

    console.log('✅ Demostración de polimorfismo completada');
    console.log(
      'Cada tipo de vehículo implementa los métodos de manera específica'
    );
  }

  /**
   * Demostrar patrones de diseño
   */
  public demostrarPatrones(): void {
    console.log('\n' + '='.repeat(50));
    console.log('🎯 DEMOSTRACIÓN DE PATRONES DE DISEÑO');
    console.log('='.repeat(50));

    console.log('\n1. PATRÓN FACTORY:');
    console.log('   Creando vehículo usando Factory...');
    this.vehiculoService.crearVehiculoPredefinido(
      'automovil' as any,
      'DEMO001'
    );
    console.log('   ✅ Vehículo creado usando Factory Pattern');

    console.log('\n2. PATRÓN SINGLETON:');
    console.log('   Verificando instancia única de DatabaseManager...');
    const db1 = DatabaseManager.getInstance();
    const db2 = DatabaseManager.getInstance();
    console.log(`   Misma instancia: ${db1 === db2 ? 'Sí' : 'No'} ✅`);

    console.log('\n3. PATRÓN STRATEGY:');
    console.log('   Calculando precios con diferentes estrategias...');
    const vehiculos = this.vehiculoService.obtenerTodosLosVehiculos();
    const usuarios = this.usuarioService.obtenerTodosLosUsuarios();

    if (vehiculos.length > 0 && usuarios.length > 0) {
      const vehiculo = vehiculos[0]!;
      const usuario = usuarios[0]!;

      const precioNormal = this.alquilerService.cotizarAlquiler(
        vehiculo.getId(),
        usuario.getId(),
        3,
        false,
        false
      );
      const precioFinDeSemana = this.alquilerService.cotizarAlquiler(
        vehiculo.getId(),
        usuario.getId(),
        3,
        true,
        false
      );

      console.log(`   Precio normal (3 días): $${precioNormal?.toFixed(2)}`);
      console.log(
        `   Precio fin de semana (3 días): $${precioFinDeSemana?.toFixed(2)}`
      );
    }

    console.log('\n4. PATRÓN OBSERVER:');
    console.log(
      '   Las notificaciones se muestran automáticamente cuando cambia el estado de los vehículos'
    );

    console.log('\n✅ Demostración de patrones completada');
  }

  // Getters para acceder a los servicios desde la vista
  public getVehiculoService(): VehiculoService {
    return this.vehiculoService;
  }
  public getUsuarioService(): UsuarioService {
    return this.usuarioService;
  }
  public getAlquilerService(): AlquilerService {
    return this.alquilerService;
  }

  // Métodos para la vista ConsoleView
  public listarVehiculos(): void {
    const vehiculos = this.vehiculoService.obtenerTodosLosVehiculos();
    console.log('\n--- LISTA DE VEHÍCULOS ---');
    if (vehiculos.length === 0) {
      console.log('No hay vehículos registrados.');
      return;
    }
    vehiculos.forEach((vehiculo, index) => {
      console.log(`${index + 1}. ${vehiculo.toString()}`);
    });
  }

  public agregarVehiculo(
    tipo: any,
    marca: string,
    modelo: string,
    año: number,
    placa: string
  ): void {
    try {
      this.vehiculoService.crearVehiculo(tipo, placa, marca, modelo, año, 50);
      console.log('✓ Vehículo agregado exitosamente');
    } catch (error) {
      throw new Error(`Error al agregar vehículo: ${error}`);
    }
  }

  public buscarVehiculo(placa: string): any {
    return this.vehiculoService.buscarVehiculoPorPlaca(placa);
  }

  public listarClientes(): void {
    const usuarios = this.usuarioService.obtenerTodosLosUsuarios();
    const clientes = usuarios.filter((u) => u.constructor.name === 'Cliente');
    console.log('\n--- LISTA DE CLIENTES ---');
    if (clientes.length === 0) {
      console.log('No hay clientes registrados.');
      return;
    }
    clientes.forEach((cliente, index) => {
      console.log(`${index + 1}. ${cliente.toString()}`);
    });
  }

  public agregarCliente(
    nombre: string,
    cedula: string,
    telefono: string,
    email: string,
    tipo: any
  ): void {
    try {
      this.usuarioService.crearCliente(
        cedula,
        nombre,
        email,
        telefono,
        'LIC' + cedula
      );
      console.log('✓ Cliente agregado exitosamente');
    } catch (error) {
      throw new Error(`Error al agregar cliente: ${error}`);
    }
  }

  public buscarCliente(cedula: string): any {
    const usuarios = this.usuarioService.obtenerTodosLosUsuarios();
    return usuarios.find(
      (u) => u.getId() === cedula && u.constructor.name === 'Cliente'
    );
  }

  public listarEmpleados(): void {
    const usuarios = this.usuarioService.obtenerTodosLosUsuarios();
    const empleados = usuarios.filter((u) => u.constructor.name === 'Empleado');
    console.log('\n--- LISTA DE EMPLEADOS ---');
    if (empleados.length === 0) {
      console.log('No hay empleados registrados.');
      return;
    }
    empleados.forEach((empleado, index) => {
      console.log(`${index + 1}. ${empleado.toString()}`);
    });
  }

  public agregarEmpleado(
    nombre: string,
    cedula: string,
    telefono: string,
    email: string,
    cargo: any,
    salario: number
  ): void {
    try {
      this.usuarioService.crearEmpleado(
        cedula,
        nombre,
        email,
        telefono,
        cargo,
        salario,
        'EMP' + cedula
      );
      console.log('✓ Empleado agregado exitosamente');
    } catch (error) {
      throw new Error(`Error al agregar empleado: ${error}`);
    }
  }

  public buscarEmpleado(cedula: string): any {
    const usuarios = this.usuarioService.obtenerTodosLosUsuarios();
    return usuarios.find(
      (u) => u.getId() === cedula && u.constructor.name === 'Empleado'
    );
  }

  public procesarAlquiler(
    cedulaCliente: string,
    placaVehiculo: string,
    dias: number
  ): number {
    try {
      const cliente = this.buscarCliente(cedulaCliente);
      const vehiculo = this.buscarVehiculo(placaVehiculo);

      if (!cliente) {
        throw new Error('Cliente no encontrado');
      }
      if (!vehiculo) {
        throw new Error('Vehículo no encontrado');
      }

      const precio = this.alquilerService.cotizarAlquiler(
        vehiculo.getId(),
        cliente.getId(),
        dias,
        false,
        false
      );

      if (precio === null) {
        throw new Error('No se pudo calcular el precio');
      }

      return precio;
    } catch (error) {
      throw new Error(`Error al procesar alquiler: ${error}`);
    }
  }

  public mostrarVehiculosDisponibles(): void {
    const disponibles = this.vehiculoService.obtenerVehiculosDisponibles();
    console.log('\n--- VEHÍCULOS DISPONIBLES ---');
    if (disponibles.length === 0) {
      console.log('No hay vehículos disponibles.');
      return;
    }
    disponibles.forEach((vehiculo, index) => {
      console.log(`${index + 1}. ${vehiculo.toString()}`);
    });
  }

  public mostrarVehiculosAlquilados(): void {
    const vehiculos = this.vehiculoService.obtenerTodosLosVehiculos();
    const alquilados = vehiculos.filter((v) => !v.isDisponible());
    console.log('\n--- VEHÍCULOS ALQUILADOS ---');
    if (alquilados.length === 0) {
      console.log('No hay vehículos alquilados.');
      return;
    }
    alquilados.forEach((vehiculo, index) => {
      console.log(`${index + 1}. ${vehiculo.toString()}`);
    });
  }

  public mostrarEstadisticas(): void {
    this.mostrarEstadisticasGenerales();
  }
}
