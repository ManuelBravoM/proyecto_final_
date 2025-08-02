# Diagrama de Clases Simplificado

## Vista General de la Arquitectura

```mermaid
classDiagram
    %% HERENCIA - USUARIOS
    class Usuario {
        <<abstract>>
        +obtenerDescuento()*
        +puedeAlquilar()*
        +mostrarInformacion()*
    }

    class Cliente {
        -tipoCliente: TipoCliente
        -numeroAlquileres: number
        +obtenerDescuento(): number
    }

    class Empleado {
        -cargo: Cargo
        -salario: number
        +obtenerDescuento(): number
    }

    %% HERENCIA - VEHÍCULOS
    class Vehiculo {
        <<abstract>>
        +calcularCostoMantenimiento()*
        +obtenerCapacidad()*
        +mostrarEspecificaciones()*
    }

    class Automovil {
        -numeroPuertas: number
        -tipoTransmision: string
        +calcularCostoMantenimiento(): number
    }

    class Motocicleta {
        -cilindrada: number
        -tipoMotocicleta: string
        +calcularCostoMantenimiento(): number
    }

    class Camion {
        -capacidadCarga: number
        -numeroEjes: number
        +calcularCostoMantenimiento(): number
    }

    %% PATRONES DE DISEÑO
    class VehiculoFactory {
        <<Factory>>
        +crearVehiculo(): Vehiculo
    }

    class CalculadoraPrecio {
        <<Strategy>>
        -estrategia: EstrategiaCalculoPrecio
        +calcularPrecio(): number
    }

    class NotificadorEstadoVehiculo {
        <<Observer>>
        -observadores: Observer[]
        +notificar(): void
    }

    class DatabaseManager {
        <<Singleton>>
        -instance: DatabaseManager
        +getInstance(): DatabaseManager
    }

    %% ARQUITECTURA MVC
    class SistemaController {
        <<Controller>>
        -vehiculoService: VehiculoService
        -usuarioService: UsuarioService
        -alquilerService: AlquilerService
    }

    class ConsoleView {
        <<View>>
        -controller: SistemaController
        +iniciar(): void
    }

    %% RELACIONES PRINCIPALES
    Usuario <|-- Cliente
    Usuario <|-- Empleado
    Vehiculo <|-- Automovil
    Vehiculo <|-- Motocicleta
    Vehiculo <|-- Camion

    VehiculoFactory ..> Vehiculo : creates
    ConsoleView --> SistemaController
    SistemaController --> VehiculoService
    SistemaController --> UsuarioService
    SistemaController --> AlquilerService
```

## Conceptos Clave Demostrados

### ✅ **HERENCIA**

- `Usuario` → `Cliente`, `Empleado`
- `Vehiculo` → `Automovil`, `Motocicleta`, `Camion`

### ✅ **POLIMORFISMO**

- Métodos abstractos implementados de forma específica
- `obtenerDescuento()` - comportamiento diferente por tipo de usuario
- `calcularCostoMantenimiento()` - cálculo específico por tipo de vehículo

### ✅ **PATRONES DE DISEÑO**

- **Factory**: Creación de vehículos
- **Strategy**: Cálculo de precios
- **Observer**: Notificaciones
- **Singleton**: Gestor de base de datos

### ✅ **ARQUITECTURA MVC**

- **Modelo**: Entidades y servicios
- **Vista**: Interfaz de consola
- **Controlador**: Lógica de coordinación
