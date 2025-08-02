/**
 * Patrón Observer para notificaciones del sistema
 * Permite notificar automáticamente cuando ocurren eventos
 */

export interface Observer {
  actualizar(evento: string, datos: any): void;
}

export class NotificadorEstadoVehiculo {
  private observadores: Observer[] = [];

  public agregarObservador(observer: Observer): void {
    this.observadores.push(observer);
  }

  public removerObservador(observer: Observer): void {
    const index = this.observadores.indexOf(observer);
    if (index > -1) {
      this.observadores.splice(index, 1);
    }
  }

  public notificar(evento: string, datos: any): void {
    this.observadores.forEach((observer) => {
      observer.actualizar(evento, datos);
    });
  }
}

export class NotificadorSistema implements Observer {
  public actualizar(evento: string, datos: any): void {
    console.log(`[SISTEMA] Evento: ${evento}`);
    if (datos.vehiculo) {
      console.log(
        `   Vehículo: ${datos.vehiculo.getMarca()} ${datos.vehiculo.getModelo()}`
      );
    }
  }
}

export class NotificadorEmail implements Observer {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  public actualizar(evento: string, datos: any): void {
    console.log(`[EMAIL] Enviando notificación a ${this.email}`);
    console.log(`   Evento: ${evento}`);
  }
}

export class NotificadorSMS implements Observer {
  private telefono: string;

  constructor(telefono: string) {
    this.telefono = telefono;
  }

  public actualizar(evento: string, datos: any): void {
    console.log(`[SMS] Enviando mensaje a ${this.telefono}`);
    console.log(`   Evento: ${evento}`);
  }
}
