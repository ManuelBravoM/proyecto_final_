import { ConsoleView } from './views/ConsoleView';

/**
 * Punto de entrada principal de la aplicación
 * Sistema de Gestión de Vehículos
 */
async function main(): Promise<void> {
  const app = new ConsoleView();

  try {
    await app.iniciar();
  } catch (error) {
    console.error('Error en la aplicación:', error);
  } finally {
    app.cerrar();
  }
}

// Ejecutar la aplicación
main().catch(console.error);
