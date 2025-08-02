import { Usuario } from '../models/Usuario';
import { Cliente, TipoCliente } from '../models/Cliente';
import { Empleado, Cargo } from '../models/Empleado';

/**
 * Servicio para gestión de usuarios (clientes y empleados)
 * Implementa la lógica de negocio relacionada con usuarios
 */
export class UsuarioService {
  private usuarios: Usuario[] = [];

  /**
   * Crear un cliente
   */
  public crearCliente(
    id: string,
    nombre: string,
    email: string,
    telefono: string,
    licenciaConducir: string,
    tipoCliente: TipoCliente = TipoCliente.REGULAR
  ): Cliente {
    const cliente = new Cliente(
      id,
      nombre,
      email,
      telefono,
      licenciaConducir,
      tipoCliente
    );
    this.usuarios.push(cliente);
    return cliente;
  }

  /**
   * Crear un empleado
   */
  public crearEmpleado(
    id: string,
    nombre: string,
    email: string,
    telefono: string,
    cargo: Cargo,
    salario: number,
    codigoEmpleado: string
  ): Empleado {
    const empleado = new Empleado(
      id,
      nombre,
      email,
      telefono,
      cargo,
      salario,
      codigoEmpleado
    );
    this.usuarios.push(empleado);
    return empleado;
  }

  /**
   * Obtener todos los usuarios
   */
  public obtenerTodosLosUsuarios(): Usuario[] {
    return [...this.usuarios];
  }

  /**
   * Buscar usuario por ID
   */
  public buscarUsuarioPorId(id: string): Usuario | null {
    return this.usuarios.find((u) => u.getId() === id) || null;
  }

  /**
   * Obtener solo clientes
   */
  public obtenerClientes(): Cliente[] {
    return this.usuarios.filter((u) => u instanceof Cliente) as Cliente[];
  }

  /**
   * Obtener solo empleados
   */
  public obtenerEmpleados(): Empleado[] {
    return this.usuarios.filter((u) => u instanceof Empleado) as Empleado[];
  }

  /**
   * Validar si un usuario puede alquilar
   */
  public puedeAlquilar(id: string): boolean {
    const usuario = this.buscarUsuarioPorId(id);
    return usuario ? usuario.puedeAlquilar() : false;
  }
}
