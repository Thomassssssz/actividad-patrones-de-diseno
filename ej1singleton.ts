interface Equipo {
  nombre: string;
  tipo: string;
  estado: string;
}

class Inventario {
  private static instancia: Inventario;

  private equipos: Equipo[] = [];

  private constructor() {}

  public static obtenerInstancia(): Inventario {
    if (!Inventario.instancia) {
      Inventario.instancia = new Inventario();
    }

    return Inventario.instancia;
  }

  public agregarEquipo(nombre: string, tipo: string, estado: string): void {
    const equipo: Equipo = {
      nombre: nombre,
      tipo: tipo,
      estado: estado,
    };

    this.equipos.push(equipo);
  }

  public listarEquipos(): Equipo[] {
    return this.equipos;
  }
}

const inventario = Inventario.obtenerInstancia();

inventario.agregarEquipo("Notebook HP", "Portátil", "disponible");

console.log(inventario.listarEquipos());
