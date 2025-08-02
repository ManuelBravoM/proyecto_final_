# Diagrama de Clases - Sistema de Gestión de Alquiler de Vehículos

## Diagrama UML Completo

```mermaid
classDiagram
    %% ===== JERARQUÍA DE USUARIOS =====
    class Usuario {
        <<abstract>>
        #id: string
        #nombre: string
        #email: string
        #telefono: string
        #fechaRegistro: Date
        +Usuario(id, nombre, email, telefono)
        +getId(): string
        +getNombre(): string
        +getEmail(): string
        +getTelefono(): string
        +getFechaRegistro(): Date
        +toString(): string
        +obtenerDescuento(): number*
        +puedeAlquilar(): boolean*
        +mostrarInformacion(): void*
    }

    class Cliente {
        -tipoCliente: TipoCliente
        -numeroAlquileres: number
        -licenciaConducir: string
        +Cliente(id, nombre, email, telefono, licencia, tipo)
        +obtenerDescuento(): number
        +puedeAlquilar(): boolean
        +mostrarInformacion(): void
        +incrementarAlquileres(): void
        -actualizarTipoCliente(): void
        +getTipoCliente(): TipoCliente
        +getNumeroAlquileres(): number
        +getLicenciaConducir(): string
    }

    class Empleado {
        -cargo: Cargo
        -salario: number
        -codigoEmpleado: string
        +Empleado(id, nombre, email, telefono, cargo, salario, codigo)
        +obtenerDescuento(): number
        +puedeAlquilar(): boolean
        +mostrarInformacion(): void
        +puedeGestionarVehiculos(): boolean
        +puedeVerReportes(): boolean
        +getCargo(): Cargo
        +getSalario(): number
        +getCodigoEmpleado(): string
    }

    class TipoCliente {
        <<enumeration>>
        REGULAR
        PREMIUM
        VIP
    }

    class Cargo {
        <<enumeration>>
        VENDEDOR
        SUPERVISOR
        GERENTE
    }

    %% ===== JERARQUÍA DE VEHÍCULOS =====
    class Vehiculo {
        <<abstract>>
        #id: string
        #marca: string
        #modelo: string
        #año: number
        #disponible: boolean
        #precioPorDia: number
        +Vehiculo(id, marca, modelo, año, precio)
        +alquilar(): boolean
        +devolver(): void
        +calcularCostoAlquiler(dias): number
        +getId(): string
        +getMarca(): string
        +getModelo(): string
        +getAño(): number
        +isDisponible(): boolean
        +getPrecioPorDia(): number
        +toString(): string
        +calcularCostoMantenimiento(): number*
        +obtenerCapacidad(): string*
        +mostrarEspecificaciones(): void*
    }

    class Automovil {
        -numeroPuertas: number
        -tipoTransmision: string
        -tipoMotor: string
        +Automovil(id, marca, modelo, año, precio, puertas, transmision, motor)
        +calcularCostoMantenimiento(): number
        +obtenerCapacidad(): string
        +mostrarEspecificaciones(): void
        +getNumeroPuertas(): number
        +getTipoTransmision(): string
        +getTipoMotor(): string
    }

    class Motocicleta {
        -cilindrada: number
        -tipoMotocicleta: string
        -tieneMaletero: boolean
        +Motocicleta(id, marca, modelo, año, precio, cilindrada, tipo, maletero)
        +calcularCostoMantenimiento(): number
        +obtenerCapacidad(): string
        +mostrarEspecificaciones(): void
        +getCilindrada(): number
        +getTipoMotocicleta(): string
        +tieneMaleteroDisponible(): boolean
    }

    class Camion {
        -capacidadCarga: number
        -numeroEjes: number
        -tipoCarroceria: string
        +Camion(id, marca, modelo, año, precio, capacidad, ejes, carroceria)
        +calcularCostoMantenimiento(): number
        +obtenerCapacidad(): string
        +mostrarEspecificaciones(): void
        +puedeCargar(peso): boolean
        +getCapacidadCarga(): number
        +getNumeroEjes(): number
        +getTipoCarroceria(): string
    }

    %% ===== PATRONES DE DISEÑO =====
    class VehiculoFactory {
        <<Factory Pattern>>
        +crearVehiculo(tipo, id, marca, modelo, año, precio, ...params): Vehiculo
    }

    class TipoVehiculo {
        <<enumeration>>
        AUTOMOVIL
        MOTOCICLETA
        CAMION
    }

    class EstrategiaCalculoPrecio {
        <<interface>>
        +calcular(vehiculo, dias, usuario): number
    }

    class CalculoPrecioNormal {
        +calcular(vehiculo, dias, usuario): number
    }

    class CalculoPrecioFinDeSemana {
        +calcular(vehiculo, dias, usuario): number
    }

    class CalculoPrecioTemporadaAlta {
        +calcular(vehiculo, dias, usuario): number
    }

    class CalculoPrecioLargaDuracion {
        +calcular(vehiculo, dias, usuario): number
    }

    class CalculadoraPrecio {
        <<Strategy Pattern>>
        -estrategia: EstrategiaCalculoPrecio
        +CalculadoraPrecio(estrategia)
        +setEstrategia(estrategia): void
        +calcularPrecio(vehiculo, dias, usuario): number
        +seleccionarEstrategia(dias, finSemana, temporadaAlta): EstrategiaCalculoPrecio
    }

    class Observer {
        <<interface>>
        +actualizar(evento, datos): void
    }

    class NotificadorEstadoVehiculo {
        <<Observer Pattern>>
        -observadores: Observer[]
        +agregarObservador(observer): void
        +removerObservador(observer): void
        +notificar(evento, datos): void
    }

    class NotificadorSistema {
        +actualizar(evento, datos): void
    }

    class NotificadorEmail {
        -email: string
        +NotificadorEmail(email)
        +actualizar(evento, datos): void
    }

    class NotificadorSMS {
        -telefono: string
        +NotificadorSMS(telefono)
        +actualizar(evento, datos): void
    }

    class DatabaseManager {
        <<Singleton Pattern>>
        -instance: DatabaseManager
        -datos: any
        -DatabaseManager()
        +getInstance(): DatabaseManager
        +guardarVehiculo(vehiculo): void
        +guardarUsuario(usuario): void
        +guardarAlquiler(alquiler): void
        +obtenerEstadisticas(): any
        -actualizarEstadisticas(): void
    }

    %% ===== SERVICIOS =====
    class VehiculoService {
        -vehiculos: Vehiculo[]
        -notificador: NotificadorEstadoVehiculo
        +VehiculoService(notificador)
        +crearVehiculo(tipo, placa, marca, modelo, año, precio, ...params): Vehiculo
        +crearVehiculoPredefinido(tipo, placa): Vehiculo
        +obtenerTodosLosVehiculos(): Vehiculo[]
        +buscarVehiculoPorId(id): Vehiculo
        +buscarVehiculoPorPlaca(placa): Vehiculo
        +obtenerVehiculosDisponibles(): Vehiculo[]
        +cambiarEstadoVehiculo(id, disponible): void
    }

    class UsuarioService {
        -usuarios: Usuario[]
        +crearCliente(id, nombre, email, telefono, licencia, tipo): Cliente
        +crearEmpleado(id, nombre, email, telefono, cargo, salario, codigo): Empleado
        +obtenerTodosLosUsuarios(): Usuario[]
        +buscarUsuarioPorId(id): Usuario
        +obtenerClientes(): Cliente[]
        +obtenerEmpleados(): Empleado[]
        +puedeAlquilar(id): boolean
    }

    class AlquilerService {
        -vehiculoService: VehiculoService
        -usuarioService: UsuarioService
        -calculadoraPrecio: CalculadoraPrecio
        -alquileres: any[]
        +AlquilerService(vehiculoService, usuarioService, calculadora)
        +cotizarAlquiler(vehiculoId, usuarioId, dias, finSemana, temporadaAlta): number
        +crearAlquiler(vehiculoId, usuarioId, dias): any
        +obtenerAlquileresActivos(): any[]
        +finalizarAlquiler(alquilerId): void
    }

    %% ===== ARQUITECTURA MVC =====
    class SistemaController {
        <<MVC Controller>>
        -vehiculoService: VehiculoService
        -usuarioService: UsuarioService
        -alquilerService: AlquilerService
        -db: DatabaseManager
        -notificador: NotificadorEstadoVehiculo
        +SistemaController()
        -configurarObservadores(): void
        +inicializarDatosPrueba(): void
        +mostrarMenuPrincipal(): void
        +mostrarMenuVehiculos(): void
        +mostrarMenuUsuarios(): void
        +mostrarMenuAlquileres(): void
        +mostrarEstadisticasGenerales(): void
        +demostrarPolimorfismo(): void
        +demostrarPatrones(): void
        +listarVehiculos(): void
        +agregarVehiculo(...): void
        +buscarVehiculo(placa): any
        +listarClientes(): void
        +agregarCliente(...): void
        +buscarCliente(cedula): any
        +listarEmpleados(): void
        +agregarEmpleado(...): void
        +buscarEmpleado(cedula): any
        +procesarAlquiler(cliente, vehiculo, dias): number
        +mostrarVehiculosDisponibles(): void
        +mostrarVehiculosAlquilados(): void
        +mostrarEstadisticas(): void
    }

    class ConsoleView {
        <<MVC View>>
        -rl: readline.Interface
        -controller: SistemaController
        +ConsoleView()
        +iniciar(): Promise~void~
        -mostrarMenuPrincipal(): Promise~void~
        -menuVehiculos(): Promise~void~
        -menuClientes(): Promise~void~
        -menuEmpleados(): Promise~void~
        -agregarVehiculo(): Promise~void~
        -buscarVehiculo(): Promise~void~
        -agregarCliente(): Promise~void~
        -buscarCliente(): Promise~void~
        -agregarEmpleado(): Promise~void~
        -buscarEmpleado(): Promise~void~
        -procesarAlquiler(): Promise~void~
        -mostrarReportes(): Promise~void~
        -preguntarUsuario(pregunta): Promise~string~
        +cerrar(): void
    }

    %% ===== RELACIONES DE HERENCIA =====
    Usuario <|-- Cliente
    Usuario <|-- Empleado
    Vehiculo <|-- Automovil
    Vehiculo <|-- Motocicleta
    Vehiculo <|-- Camion

    %% ===== RELACIONES DE COMPOSICIÓN =====
    Cliente --> TipoCliente
    Empleado --> Cargo

    %% ===== RELACIONES DE PATRONES =====
    EstrategiaCalculoPrecio <|.. CalculoPrecioNormal
    EstrategiaCalculoPrecio <|.. CalculoPrecioFinDeSemana
    EstrategiaCalculoPrecio <|.. CalculoPrecioTemporadaAlta
    EstrategiaCalculoPrecio <|.. CalculoPrecioLargaDuracion
    CalculadoraPrecio --> EstrategiaCalculoPrecio

    Observer <|.. NotificadorSistema
    Observer <|.. NotificadorEmail
    Observer <|.. NotificadorSMS
    NotificadorEstadoVehiculo --> Observer

    VehiculoFactory --> TipoVehiculo
    VehiculoFactory ..> Vehiculo : creates

    %% ===== RELACIONES DE SERVICIOS =====
    VehiculoService --> Vehiculo
    VehiculoService --> NotificadorEstadoVehiculo
    VehiculoService --> VehiculoFactory
    UsuarioService --> Usuario
    AlquilerService --> VehiculoService
    AlquilerService --> UsuarioService
    AlquilerService --> CalculadoraPrecio

    %% ===== RELACIONES MVC =====
    SistemaController --> VehiculoService
    SistemaController --> UsuarioService
    SistemaController --> AlquilerService
    SistemaController --> DatabaseManager
    SistemaController --> NotificadorEstadoVehiculo
    ConsoleView --> SistemaController
```

## Explicación de Conceptos Aplicados

### 🔹 Herencia

- **Jerarquía de Usuarios**: `Usuario` (abstracta) → `Cliente`, `Empleado`
- **Jerarquía de Vehículos**: `Vehiculo` (abstracta) → `Automovil`, `Motocicleta`, `Camion`

### 🔹 Polimorfismo

- **Métodos abstractos**: `obtenerDescuento()`, `puedeAlquilar()`, `mostrarInformacion()` en Usuario
- **Métodos abstractos**: `calcularCostoMantenimiento()`, `obtenerCapacidad()`, `mostrarEspecificaciones()` en Vehiculo
- **Implementaciones específicas**: Cada clase derivada implementa estos métodos de manera única

### 🔹 Patrones de Diseño

#### Factory Pattern

- **VehiculoFactory**: Centraliza la creación de diferentes tipos de vehículos
- **Beneficio**: Desacopla la creación de objetos del código cliente

#### Strategy Pattern

- **CalculadoraPrecio**: Context que usa diferentes estrategias de cálculo
- **Estrategias**: Normal, Fin de Semana, Temporada Alta, Larga Duración
- **Beneficio**: Algoritmos intercambiables en tiempo de ejecución

#### Observer Pattern

- **NotificadorEstadoVehiculo**: Subject que notifica cambios
- **Observadores**: Sistema, Email, SMS
- **Beneficio**: Notificaciones automáticas cuando ocurren eventos

#### Singleton Pattern

- **DatabaseManager**: Garantiza una única instancia del gestor de datos
- **Beneficio**: Control centralizado de acceso a datos

### 🔹 Arquitectura MVC

- **Modelo**: Clases de dominio (`Usuario`, `Vehiculo`, etc.) y servicios
- **Vista**: `ConsoleView` maneja la interfaz de usuario
- **Controlador**: `SistemaController` coordina modelo y vista

### 🔹 Principios SOLID Aplicados

- **SRP**: Cada clase tiene una responsabilidad específica
- **OCP**: Abierto para extensión (nuevos tipos de vehículos/usuarios)
- **LSP**: Las clases derivadas pueden sustituir a las base
- **ISP**: Interfaces específicas (Observer, EstrategiaCalculoPrecio)
- **DIP**: Dependencias hacia abstracciones, no implementaciones concretas

## Leyenda de Relaciones

- `<|--` : Herencia (extends)
- `<|..` : Implementación de interfaz (implements)
- `-->` : Composición/Agregación
- `..>` : Dependencia/Uso
- `*` : Método abstracto

Este diagrama muestra la estructura completa del sistema con todos los conceptos de POO y patrones de diseño implementados correctamente.
