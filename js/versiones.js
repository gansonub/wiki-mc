
"use strict";

// ============================================
// WIKI MC - VISUALIZADOR DE VERSIONES
// ============================================

const HistorialMC = {

  iniciar() {
    this.mostrarJava();
    this.mostrarBedrock();
    this.mostrarPocketAlpha();
    this.cargarCatalogoJava();
  },

  crearTarjeta(version) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "result";

    const titulo = document.createElement("h3");
    titulo.textContent = version.nombre;

    const periodo = document.createElement("p");
    periodo.textContent = version.periodo;

    const descripcion = document.createElement("p");
    descripcion.textContent = version.descripcion;

    const tipo = document.createElement("small");
    tipo.textContent = "Tipo: " + version.tipo;

    tarjeta.append(titulo, periodo, descripcion, tipo);

    return tarjeta;
  },

  mostrarEtapas(id, lista) {
    const contenedor = document.getElementById(id);

    if (!contenedor) return;

    contenedor.replaceChildren();

    lista.forEach(version => {
      contenedor.appendChild(this.crearTarjeta(version));
    });
  },

  mostrarJava() {
    const datos = window.WIKI_MC_VERSIONES;

    if (!datos) return;

    this.mostrarEtapas("versionesJava", datos.java);
  },

  mostrarBedrock() {
    const datos = window.WIKI_MC_VERSIONES;

    if (!datos) return;

    this.mostrarEtapas("versionesBedrock", datos.bedrock);
  },

  mostrarPocketAlpha() {
    const datos = window.WIKI_MC_VERSIONES;

    if (!datos) return;

    const contenedor =
      document.getElementById("listaPocketAlpha");

    if (!contenedor) return;

    contenedor.replaceChildren();

    datos.pocketAlpha.forEach(numero => {
      const elemento = document.createElement("span");

      elemento.className = "tag-version";
      elemento.textContent = numero;

      contenedor.appendChild(elemento);
    });
  },

  async cargarCatalogoJava() {
    const estado =
      document.getElementById("javaManifestStatus");

    const contenedor =
      document.getElementById("javaManifestList");

    if (!estado || !contenedor) return;

    estado.textContent = "Consultando el catálogo de Minecraft Java...";

    try {

      const respuesta = await fetch(
        "https://piston-meta.mojang.com/mc/game/version_manifest_v2.json"
      );

      if (!respuesta.ok) {
        throw new Error("No se pudo consultar el catálogo.");
      }

      const datos = await respuesta.json();

      contenedor.replaceChildren();

      datos.versions.forEach(version => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "result";

        const titulo = document.createElement("h3");
        titulo.textContent = version.id;

        const tipo = document.createElement("p");

        const nombres = {
          release: "Versión estable",
          snapshot: "Versión de desarrollo",
          old_alpha: "Alpha antigua",
          old_beta: "Beta antigua"
        };

        tipo.textContent =
          nombres[version.type] || version.type;

        const fecha = document.createElement("p");

        fecha.textContent =
          "Fecha: " +
          new Date(version.releaseTime).toLocaleDateString("es-AR", {
            timeZone: "UTC"
          });

        tarjeta.append(titulo, tipo, fecha);

        contenedor.appendChild(tarjeta);

      });

      estado.textContent =
        "Catálogo cargado: " +
        datos.versions.length +
        " entradas de Java Edition.";

    } catch (error) {

      estado.textContent =
        "No pudimos cargar el catálogo automáticamente. " +
        "Podremos consultar el historial mediante las fuentes históricas.";

    }
  }

};

// ============================================
// INICIAR EL HISTORIAL
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  HistorialMC.iniciar();
});
