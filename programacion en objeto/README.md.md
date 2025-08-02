# Documentación del Proyecto Final

## Sistema de Gestión de Alquiler de Vehículos


## 1. Descripción del Proyecto

El **Sistema de Gestión de Alquiler de Vehículos** es una aplicación de consola desarrollada en TypeScript que permite administrar el alquiler de diferentes tipos de vehículos (automóviles, motocicletas, camiones) a distintos tipos de clientes (regulares, VIP, corporativos) con la gestión de empleados del sistema.

---

## 2. Conceptos de Programación Orientada a Objetos Aplicados

### 2.1 Herencia

La herencia se implementa a través de las siguientes jerarquías:

#### Jerarquía de Personas:

```
Persona (clase abstracta)
├── Cliente
└── Empleado
```

#### Jerarquía de Vehículos:

```
Vehiculo (clase abstracta)
├── Automovil
├── Motocicleta
└── Camion
```

**Beneficios aplicados:**

- Reutilización de código común (atributos como nombre, cédula, teléfono)
- Especialización de comportamientos en clases derivadas
- Mantenimiento centralizado de funcionalidades base

### 2.2 Polimorfismo

El polimorfismo se manifiesta en varios aspectos:

#### Polimorfismo de Método:

- `calcularPrecioAlquiler()`: Cada tipo de vehículo calcula su precio de manera diferente
- `mostrarDetalles()`: Cada clase muestra información específica según su tipo
- `aplicarDescuento()`: Los clientes aplican descuentos según su tipo (VIP, Corporativo, Regular)

#### Polimorfismo de Interfaz:

- Todos los vehículos implementan la misma interfaz pero con comportamientos específicos
- Los clientes responden de manera diferente a las mismas operaciones

**Ejemplo práctico:**

```typescript
// El mismo método, diferentes implementaciones
vehiculos.forEach((vehiculo) => {
  vehiculo.calcularPrecioAlquiler(dias); // Comportamiento específico por tipo
});
```

---

## 3. Patrones de Diseño Implementados

### 3.1 Patrón Factory (Creacional)

**Ubicación:** `src/patterns/VehiculoFactory.ts`

**Propósito:** Centralizar la creación de diferentes tipos de vehículos sin exponer la lógica de instanciación.

**Implementación:**

```typescript
export class VehiculoFactory {
  static crearVehiculo(tipo: TipoVehiculo, ...params): Vehiculo {
    switch (tipo) {
      case TipoVehiculo.AUTOMOVIL:
        return new Automovil(...params);
      case TipoVehiculo.MOTOCICLETA:
        return new Motocicleta(...params);
      case TipoVehiculo.CAMION:
        return new Camion(...params);
    }
  }
}
```

**Beneficios:**

- Desacopla la creación de objetos del código cliente
- Facilita la adición de nuevos tipos de vehículos
- Centraliza la lógica de creación

### 3.2 Patrón Strategy (Comportamental)

**Ubicación:** `src/patterns/CalculadoraPrecio.ts`

**Propósito:** Permitir diferentes algoritmos de cálculo de precios según el tipo de cliente.

**Implementación:**

```typescript
export interface EstrategiaDescuento {
  calcularDescuento(precioBase: number): number;
}

export class DescuentoRegular implements EstrategiaDescuento {
  calcularDescuento(precioBase: number): number {
    return precioBase; // Sin descuento
  }
}

export class DescuentoVIP implements EstrategiaDescuento {
  calcularDescuento(precioBase: number): number {
    return precioBase * 0.85; // 15% descuento
  }
}
```

**Beneficios:**

- Algoritmos intercambiables en tiempo de ejecución
- Fácil adición de nuevas estrategias de descuento
- Cumple con el principio abierto/cerrado

### 3.3 Patrón Observer (Comportamental)

**Ubicación:** `src/patterns/NotificacionObserver.ts`

**Propósito:** Notificar automáticamente cuando ocurren eventos importantes (alquileres, devoluciones).

**Implementación:**

```typescript
export interface Observer {
  actualizar(evento: string, datos: any): void;
}

export class SistemaNotificaciones {
  private observadores: Observer[] = [];

  agregarObservador(observer: Observer): void {
    this.observadores.push(observer);
  }

  notificar(evento: string, datos: any): void {
    this.observadores.forEach((obs) => obs.actualizar(evento, datos));
  }
}
```

---

## 4. Arquitectura del Sistema

### 4.1 Patrón MVC (Modelo-Vista-Controlador)

#### Modelo (Model):

- **Ubicación:** `src/models/`
- **Responsabilidad:** Representar los datos y la lógica de negocio
- **Clases:** Vehiculo, Cliente, Empleado, Persona

#### Vista (View):

- **Ubicación:** `src/views/`
- **Responsabilidad:** Interfaz de usuario y presentación
- **Clases:** ConsoleView

#### Controlador (Controller):

- **Ubicación:** `src/controllers/`
- **Responsabilidad:** Coordinar entre modelo y vista, manejar lógica de aplicación
- **Clases:** SistemaController

### 4.2 Separación en Capas

```
┌─────────────────────────────────────┐
│           Capa de Presentación      │
│              (Views)                │
├─────────────────────────────────────┤
│           Capa de Control           │
│            (Controllers)            │
├─────────────────────────────────────┤
│          Capa de Servicios          │
│             (Services)              │
├─────────────────────────────────────┤
│           Capa de Modelo            │
│             (Models)                │
├─────────────────────────────────────┤
│          Patrones de Diseño         │
│            (Patterns)               │
└─────────────────────────────────────┘
```

---

## 5. Funcionalidades Implementadas

### 5.1 Gestión de Vehículos

- ✅ Agregar vehículos (Automóvil, Motocicleta, Camión)
- ✅ Listar todos los vehículos
- ✅ Buscar vehículo por placa
- ✅ Mostrar disponibilidad

### 5.2 Gestión de Clientes

- ✅ Agregar clientes (Regular, VIP, Corporativo)
- ✅ Listar todos los clientes
- ✅ Buscar cliente por cédula
- ✅ Aplicar descuentos según tipo

### 5.3 Gestión de Empleados

- ✅ Agregar empleados (Vendedor, Supervisor, Gerente)
- ✅ Listar todos los empleados
- ✅ Buscar empleado por cédula
- ✅ Gestión de roles y permisos

### 5.4 Procesamiento de Alquileres

- ✅ Procesar alquiler de vehículos
- ✅ Cálculo automático de precios
- ✅ Aplicación de descuentos
- ✅ Control de disponibilidad

### 5.5 Sistema de Reportes

- ✅ Vehículos disponibles
- ✅ Vehículos alquilados
- ✅ Estadísticas generales
- ✅ Historial de transacciones

---

## 6. Instrucciones de Ejecución

### 6.1 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn
- TypeScript

### 6.2 Instalación

```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]

# Instalar dependencias
npm install

# Compilar el proyecto
npm run build
```

### 6.3 Ejecución

```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

---

## 7. Estructura de Archivos

```
src/
├── controllers/
│   └── SistemaController.ts     # Controlador principal
├── models/
│   ├── Persona.ts              # Clase base abstracta
│   ├── Cliente.ts              # Hereda de Persona
│   ├── Empleado.ts             # Hereda de Persona
│   ├── Vehiculo.ts             # Clase base abstracta
│   ├── Automovil.ts            # Hereda de Vehiculo
│   ├── Motocicleta.ts          # Hereda de Vehiculo
│   └── Camion.ts               # Hereda de Vehiculo
├── patterns/
│   ├── VehiculoFactory.ts      # Patrón Factory
│   ├── CalculadoraPrecio.ts    # Patrón Strategy
│   └── NotificacionObserver.ts # Patrón Observer
├── services/
│   └── AlquilerService.ts      # Servicios de negocio
├── views/
│   └── ConsoleView.ts          # Interfaz de consola
├── utils/
│   └── Validadores.ts          # Utilidades de validación
└── main.ts                     # Punto de entrada
```

---

## 8. Diagramas

### 8.1 Diagrama de Clases

[Incluir imagen del diagrama de clases mostrando herencia, composición y relaciones]

### 8.2 Diagrama de Arquitectura

[Incluir imagen del diagrama de arquitectura MVC]

---

## 9. Pruebas y Validación

### 9.1 Casos de Prueba Implementados

- ✅ Creación de vehículos de diferentes tipos
- ✅ Aplicación correcta de descuentos por tipo de cliente
- ✅ Cálculo de precios según tipo de vehículo
- ✅ Validación de datos de entrada
- ✅ Manejo de errores y excepciones

### 9.2 Escenarios de Uso

1. **Alquiler Básico:** Cliente regular alquila un automóvil
2. **Alquiler con Descuento:** Cliente VIP alquila una motocicleta
3. **Alquiler Corporativo:** Cliente corporativo alquila un camión
4. **Gestión de Inventario:** Consulta de vehículos disponibles

---

## 10. Conclusiones

Este proyecto demuestra exitosamente la aplicación de:

- **Herencia:** Jerarquías bien definidas que promueven la reutilización de código
- **Polimorfismo:** Comportamientos específicos según el tipo de objeto
- **Patrones de Diseño:** Factory, Strategy y Observer implementados correctamente
- **Arquitectura MVC:** Separación clara de responsabilidades
- **Buenas Prácticas:** Código limpio, documentado y mantenible

El sistema es completamente funcional y cumple con todos los requisitos establecidos para el proyecto final de la asignatura.
