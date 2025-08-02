import * as readline from 'readline';
import { SistemaController } from '../controllers/SistemaController';
import { TipoVehiculo } from '../patterns/VehiculoFactory';
import { TipoCliente } from '../models/Cliente';
import { Cargo } from '../models/Empleado';

/**
 * Vista de consola para interactuar con el usuario
 * Implementa la capa de presentación en la arquitectura MVC
 */
export class ConsoleView {
  private rl: readline.Interface;
  private controller: SistemaController;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    this.controller = new SistemaController();
  }

  /**
   * Inicia la aplicación mostrando el menú principal
   */
  public async iniciar(): Promise<void> {
    console.log('\n=== SISTEMA DE GESTIÓN DE VEHÍCULOS ===');
    console.log('Bienvenido al sistema de alquiler de vehículos\n');

    await this.mostrarMenuPrincipal();
  }

  /**
   * Muestra el menú principal y maneja las opciones
   */
  private async mostrarMenuPrincipal(): Promise<void> {
    while (true) {
      console.log('\n--- MENÚ PRINCIPAL ---');
      console.log('1. Gestión de Vehículos');
      console.log('2. Gestión de Clientes');
      console.log('3. Gestión de Empleados');
      console.log('4. Procesar Alquiler');
      console.log('5. Mostrar Reportes');
      console.log('6. Salir');

      const opcion = await this.preguntarUsuario('Seleccione una opción: ');

      switch (opcion) {
        case '1':
          await this.menuVehiculos();
          break;
        case '2':
          await this.menuClientes();
          break;
        case '3':
          await this.menuEmpleados();
          break;
        case '4':
          await this.procesarAlquiler();
          break;
        case '5':
          await this.mostrarReportes();
          break;
        case '6':
          console.log('¡Gracias por usar el sistema!');
          this.rl.close();
          return;
        default:
          console.log('Opción no válida. Intente nuevamente.');
      }
    }
  }

  /**
   * Menú para gestión de vehículos
   */
  private async menuVehiculos(): Promise<void> {
    while (true) {
      console.log('\n--- GESTIÓN DE VEHÍCULOS ---');
      console.log('1. Agregar Vehículo');
      console.log('2. Listar Vehículos');
      console.log('3. Buscar Vehículo');
      console.log('4. Volver al menú principal');

      const opcion = await this.preguntarUsuario('Seleccione una opción: ');

      switch (opcion) {
        case '1':
          await this.agregarVehiculo();
          break;
        case '2':
          this.controller.listarVehiculos();
          break;
        case '3':
          await this.buscarVehiculo();
          break;
        case '4':
          return;
        default:
          console.log('Opción no válida.');
      }
    }
  }

  /**
   * Agregar un nuevo vehículo al sistema
   */
  private async agregarVehiculo(): Promise<void> {
    console.log('\n--- AGREGAR VEHÍCULO ---');
    console.log('Tipos disponibles:');
    console.log('1. Automóvil');
    console.log('2. Motocicleta');
    console.log('3. Camión');

    const tipoOpcion = await this.preguntarUsuario('Seleccione el tipo: ');
    let tipo: TipoVehiculo;

    switch (tipoOpcion) {
      case '1':
        tipo = TipoVehiculo.AUTOMOVIL;
        break;
      case '2':
        tipo = TipoVehiculo.MOTOCICLETA;
        break;
      case '3':
        tipo = TipoVehiculo.CAMION;
        break;
      default:
        console.log('Tipo no válido.');
        return;
    }

    const marca = await this.preguntarUsuario('Marca: ');
    const modelo = await this.preguntarUsuario('Modelo: ');
    const año = parseInt(await this.preguntarUsuario('Año: '));
    const placa = await this.preguntarUsuario('Placa: ');

    try {
      this.controller.agregarVehiculo(tipo, marca, modelo, año, placa);
      console.log('✓ Vehículo agregado exitosamente');
    } catch (error) {
      console.log('✗ Error al agregar vehículo:', error);
    }
  }

  /**
   * Buscar un vehículo por placa
   */
  private async buscarVehiculo(): Promise<void> {
    const placa = await this.preguntarUsuario(
      'Ingrese la placa del vehículo: '
    );
    const vehiculo = this.controller.buscarVehiculo(placa);

    if (vehiculo) {
      console.log('\n--- VEHÍCULO ENCONTRADO ---');
      if (vehiculo.mostrarInformacion) {
        vehiculo.mostrarInformacion();
      } else {
        console.log(vehiculo.toString());
      }
    } else {
      console.log('✗ Vehículo no encontrado');
    }
  }

  /**
   * Menú para gestión de clientes
   */
  private async menuClientes(): Promise<void> {
    while (true) {
      console.log('\n--- GESTIÓN DE CLIENTES ---');
      console.log('1. Agregar Cliente');
      console.log('2. Listar Clientes');
      console.log('3. Buscar Cliente');
      console.log('4. Volver al menú principal');

      const opcion = await this.preguntarUsuario('Seleccione una opción: ');

      switch (opcion) {
        case '1':
          await this.agregarCliente();
          break;
        case '2':
          this.controller.listarClientes();
          break;
        case '3':
          await this.buscarCliente();
          break;
        case '4':
          return;
        default:
          console.log('Opción no válida.');
      }
    }
  }

  /**
   * Agregar un nuevo cliente
   */
  private async agregarCliente(): Promise<void> {
    console.log('\n--- AGREGAR CLIENTE ---');
    console.log('Tipos de cliente:');
    console.log('1. Regular');
    console.log('2. Premium');
    console.log('3. VIP');

    const tipoOpcion = await this.preguntarUsuario('Seleccione el tipo: ');
    let tipo: TipoCliente;

    switch (tipoOpcion) {
      case '1':
        tipo = TipoCliente.REGULAR;
        break;
      case '2':
        tipo = TipoCliente.PREMIUM;
        break;
      case '3':
        tipo = TipoCliente.VIP;
        break;
      default:
        console.log('Tipo no válido.');
        return;
    }

    const nombre = await this.preguntarUsuario('Nombre: ');
    const cedula = await this.preguntarUsuario('Cédula: ');
    const telefono = await this.preguntarUsuario('Teléfono: ');
    const email = await this.preguntarUsuario('Email: ');

    try {
      this.controller.agregarCliente(nombre, cedula, telefono, email, tipo);
      console.log('✓ Cliente agregado exitosamente');
    } catch (error) {
      console.log('✗ Error al agregar cliente:', error);
    }
  }

  /**
   * Buscar un cliente por cédula
   */
  private async buscarCliente(): Promise<void> {
    const cedula = await this.preguntarUsuario(
      'Ingrese la cédula del cliente: '
    );
    const cliente = this.controller.buscarCliente(cedula);

    if (cliente) {
      console.log('\n--- CLIENTE ENCONTRADO ---');
      cliente.mostrarInformacion();
    } else {
      console.log('✗ Cliente no encontrado');
    }
  }

  /**
   * Menú para gestión de empleados
   */
  private async menuEmpleados(): Promise<void> {
    while (true) {
      console.log('\n--- GESTIÓN DE EMPLEADOS ---');
      console.log('1. Agregar Empleado');
      console.log('2. Listar Empleados');
      console.log('3. Buscar Empleado');
      console.log('4. Volver al menú principal');

      const opcion = await this.preguntarUsuario('Seleccione una opción: ');

      switch (opcion) {
        case '1':
          await this.agregarEmpleado();
          break;
        case '2':
          this.controller.listarEmpleados();
          break;
        case '3':
          await this.buscarEmpleado();
          break;
        case '4':
          return;
        default:
          console.log('Opción no válida.');
      }
    }
  }

  /**
   * Agregar un nuevo empleado
   */
  private async agregarEmpleado(): Promise<void> {
    console.log('\n--- AGREGAR EMPLEADO ---');
    console.log('Cargos disponibles:');
    console.log('1. Vendedor');
    console.log('2. Supervisor');
    console.log('3. Gerente');

    const cargoOpcion = await this.preguntarUsuario('Seleccione el cargo: ');
    let cargo: Cargo;

    switch (cargoOpcion) {
      case '1':
        cargo = Cargo.VENDEDOR;
        break;
      case '2':
        cargo = Cargo.SUPERVISOR;
        break;
      case '3':
        cargo = Cargo.GERENTE;
        break;
      default:
        console.log('Cargo no válido.');
        return;
    }

    const nombre = await this.preguntarUsuario('Nombre: ');
    const cedula = await this.preguntarUsuario('Cédula: ');
    const telefono = await this.preguntarUsuario('Teléfono: ');
    const email = await this.preguntarUsuario('Email: ');
    const salario = parseFloat(await this.preguntarUsuario('Salario: '));

    try {
      this.controller.agregarEmpleado(
        nombre,
        cedula,
        telefono,
        email,
        cargo,
        salario
      );
      console.log('✓ Empleado agregado exitosamente');
    } catch (error) {
      console.log('✗ Error al agregar empleado:', error);
    }
  }

  /**
   * Buscar un empleado por cédula
   */
  private async buscarEmpleado(): Promise<void> {
    const cedula = await this.preguntarUsuario(
      'Ingrese la cédula del empleado: '
    );
    const empleado = this.controller.buscarEmpleado(cedula);

    if (empleado) {
      console.log('\n--- EMPLEADO ENCONTRADO ---');
      empleado.mostrarInformacion();
    } else {
      console.log('✗ Empleado no encontrado');
    }
  }

  /**
   * Procesar un alquiler de vehículo
   */
  private async procesarAlquiler(): Promise<void> {
    console.log('\n--- PROCESAR ALQUILER ---');

    const cedulaCliente = await this.preguntarUsuario('Cédula del cliente: ');
    const placaVehiculo = await this.preguntarUsuario('Placa del vehículo: ');
    const dias = parseInt(await this.preguntarUsuario('Días de alquiler: '));

    try {
      const precio = this.controller.procesarAlquiler(
        cedulaCliente,
        placaVehiculo,
        dias
      );
      console.log(`✓ Alquiler procesado exitosamente`);
      console.log(`💰 Precio total: $${precio.toFixed(2)}`);
    } catch (error) {
      console.log('✗ Error al procesar alquiler:', error);
    }
  }

  /**
   * Mostrar reportes del sistema
   */
  private async mostrarReportes(): Promise<void> {
    console.log('\n--- REPORTES DEL SISTEMA ---');
    console.log('1. Vehículos disponibles');
    console.log('2. Vehículos alquilados');
    console.log('3. Estadísticas generales');

    const opcion = await this.preguntarUsuario('Seleccione un reporte: ');

    switch (opcion) {
      case '1':
        this.controller.mostrarVehiculosDisponibles();
        break;
      case '2':
        this.controller.mostrarVehiculosAlquilados();
        break;
      case '3':
        this.controller.mostrarEstadisticas();
        break;
      default:
        console.log('Opción no válida.');
    }
  }

  /**
   * Método auxiliar para hacer preguntas al usuario
   */
  private preguntarUsuario(pregunta: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(pregunta, (respuesta) => {
        resolve(respuesta.trim());
      });
    });
  }

  /**
   * Cerrar la interfaz de readline
   */
  public cerrar(): void {
    this.rl.close();
  }
}
