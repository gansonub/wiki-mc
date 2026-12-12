"use strict";

// ======================================
// WIKI MC - MOTOR PRINCIPAL
// ======================================

const WikiMC = {

    categoriaActual: null,

    articulos: [],

    iniciar() {
        this.buscarElementos();
        this.conectarEventos();
        this.cargarArticulos();
    },

    buscarElementos() {
        this.busqueda = document.getElementById("searchInput");
        this.resultados = document.getElementById("resultList");
        this.mensaje = document.getElementById("message");
    },

    cargarArticulos() {

        // Los artículos se cargarán desde nuestra
        // base de datos independiente.

        if (Array.isArray(window.WIKI_MC_ARTICULOS)) {
            this.articulos = window.WIKI_MC_ARTICULOS;
        }

        this.mostrarArticulos(this.articulos);
    },

    conectarEventos() {

        if (!this.busqueda) return;

        this.busqueda.addEventListener("input", () => {
            this.buscar();
        });

        this.busqueda.addEventListener("keydown", (evento) => {

            if (evento.key === "Enter") {
                this.buscar();
            }

        });

    },

    normalizar(texto) {

        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    },

    buscar() {

        const consulta = this.normalizar(
            this.busqueda.value
        );

        const encontrados = this.articulos.filter(articulo => {

            const contenido = this.normalizar([
                articulo.titulo,
                articulo.descripcion,
                articulo.categoria,
                ...(articulo.etiquetas || [])
            ].join(" "));

            return contenido.includes(consulta);

        });

        this.categoriaActual = null;

        this.mensaje.textContent = consulta
            ? "Resultados para: " + consulta
            : "Todos los artículos disponibles.";

        this.mostrarArticulos(encontrados);

    },

    seleccionarCategoria(categoria) {

        this.categoriaActual = categoria;

        const encontrados = this.articulos.filter(articulo =>
            articulo.categoria === categoria
        );

        this.mensaje.textContent =
            "Categoría: " + categoria;

        this.mostrarArticulos(encontrados);

    },

    mostrarArticulos(lista) {

        this.resultados.innerHTML = "";

        if (!lista.length) {

            const aviso = document.createElement("p");

            aviso.textContent =
                "Todavía no hay artículos cargados en esta sección.";

            this.resultados.appendChild(aviso);

            return;
        }

        lista.forEach(articulo => {

            const tarjeta = document.createElement("article");
            tarjeta.className = "result";

            const titulo = document.createElement("h3");
            titulo.textContent = articulo.titulo;

            const descripcion = document.createElement("p");
            descripcion.textContent = articulo.descripcion;

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);

            this.resultados.appendChild(tarjeta);

        });

    }

};

// ======================================
// COMPATIBILIDAD CON LOS BOTONES HTML
// ======================================

function searchWiki() {
    WikiMC.buscar();
}

function selectCategory(categoria) {
    WikiMC.seleccionarCategoria(categoria);
}

// ======================================
// INICIAR WIKI MC
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    WikiMC.iniciar();
});
