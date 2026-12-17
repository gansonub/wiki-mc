"use strict";

const DETALLE_POR_VERSION = {
  "1.8.9": [
    {
      rama: "Release (1.8.9)",
      resumen: "Última versión clásica del combate pre-1.9, muy usada en PvP, minigames y servidores.",
      bugs: "Hitboxes de entidades en movimiento, sincronización de bloques y bugs clásicos de redstone/pistones."
    },
    {
      rama: "Alpha / Snapshots 1.8",
      resumen: "Etapa de desarrollo (Bountiful Update): guardianes, templos oceánicos, conejos, banners y modos de juego.",
      bugs: "Inestabilidad de rendimiento al generar estructuras acuáticas y fallos en entidades nuevas."
    },
    {
      rama: "Beta / Pre-releases 1.8",
      resumen: "Compilaciones finales previas al lanzamiento estable de la rama 1.8.",
      bugs: "Pequeños errores de renderizado en partículas y ajustes en servidores multijugador."
    }
  ],
  "1.12": [
    {
      rama: "Release (1.12.2)",
      resumen: "Última versión oficial de la rama 1.12 (World of Color).",
      bugs: "Corrección de fugas de memoria y problemas de red respecto a 1.12; persisten bugs clásicos de chunks y pistones."
    },
    {
      rama: "Alpha / Snapshots 1.12",
      resumen: "Compilaciones previas donde se probaron terracota vidriada, concreto, recetas y progreso (advancements).",
      bugs: "Duplicaciones tempranas, fallos en el sistema de recetas y crashes al cargar mundos de pruebas."
    },
    {
      rama: "Beta / Pre-releases 1.12",
      resumen: "Versiones de ajuste final antes del lanzamiento estable de 1.12.",
      bugs: "Pequeños errores visuales en logros/avances y ajustes de rendimiento en servidores."
    }
  ],
  "1.16.5": [
    {
      rama: "Release (1.16.5)",
      resumen: "Versión estable de la Nether Update: piglins, bastiones, biomas del Nether y netherita.",
      bugs: "Revisar comportamientos de entidades en portales, chunk loading y mecánicas técnicas específicas de 1.16."
    },
    {
      rama: "Alpha / Snapshots 1.16",
      resumen: "Pruebas tempranas de la renovación del Nether y nuevas mecánicas de comercio con piglins.",
      bugs: "Desbalances en generación de estructuras, bugs de iluminación y fallos en mundos previos."
    },
    {
      rama: "Beta / Pre-releases 1.16",
      resumen: "Ajustes finales de estabilidad y rendimiento antes del cierre de la rama 1.16.",
      bugs: "Correcciones menores en IA de mobs y sincronización de bloques."
    }
  ],
  "1.20": [
    {
      rama: "Release (1.20.4)",
      resumen: "Trails & Tales: arqueología, camellos, bambú, cerezos y plantillas de armadura.",
      bugs: "Revisar bugs específicos de bloques colgantes, sculk y sincronización en multijugador."
    },
    {
      rama: "Snapshot / Preview 1.20",
      resumen: "Pruebas experimentales y snapshots de desarrollo.",
      bugs: "Cambios repentinos en generación de estructuras y posibles corrupciones de mundos de prueba."
    }
  ],
  "1.21": [
    {
      rama: "Release (1.21.x)",
      resumen: "Tricky Trials: cámaras de pruebas, brisa, maza, fabricador (crafter) y autopistas de cobre.",
      bugs: "Comportamientos de trial spawners, redstone con crafter y diferencias Java/Bedrock."
    },
    {
      rama: "Snapshot / Preview 1.21",
      resumen: "Versiones de desarrollo y pruebas técnicas.",
      bugs: "Ajustes de balance y correcciones continuas de errores reportados por la comunidad."
    }
  ]
};

window.renderizarSelectorVersiones = function () {
  const box = document.getElementById("versionSubmenu");
  if (!box) return;

  const versionesDisponibles = Object.keys(DETALLE_POR_VERSION);

  box.innerHTML = `
    <h3>Elegí una versión</h3>
    <p class="muted">Tocá una versión para ver Release, Alpha/Snapshots, Beta/Pre-releases y bugs.</p>
    <div id="versionButtons" class="cards-grid compact" style="margin-top:12px;"></div>
    <div id="versionBranches" style="margin-top:18px;"></div>
  `;

  const btnContainer = document.getElementById("versionButtons");
  versionesDisponibles.forEach((ver) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-card";
    btn.innerHTML = `<span class="cat-tag">VERSIÓN</span><h3>${ver}</h3><p>Ver Release, Alpha, Beta y bugs</p>`;
    btn.addEventListener("click", () => mostrarRamasVersion(ver));
    btnContainer.appendChild(btn);
  });

  mostrarRamasVersion("1.12");
};

function mostrarRamasVersion(version) {
  const target = document.getElementById("versionBranches");
  if (!target) return;

  const ramas = DETALLE_POR_VERSION[version] || [];
  target.innerHTML = `<h4>Variantes y bugs de ${version}</h4><div class="cards-grid"></div>`;
  const grid = target.querySelector(".cards-grid");

  ramas.forEach((item) => {
    const card = document.createElement("article");
    card.className = "result";
    card.innerHTML = `
      <h3>${item.rama}</h3>
      <p style="margin-bottom:8px;">${item.resumen}</p>
      <p><strong>Bugs conocidos:</strong> ${item.bugs}</p>
    `;
    card.addEventListener("click", () => {
      if (typeof abrirModalArticulo === "function") {
        abrirModalArticulo({
          titulo: `${version} — ${item.rama}`,
          categoria: "versiones",
          ediciones: ["java", "bedrock"],
          contenido: [
            { titulo: "Resumen", texto: item.resumen },
            { titulo: "Bugs y errores", texto: item.bugs }
          ]
        });
      }
    });
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const data = window.WIKI_MC_VERSIONES;
  if (!data) return;

  const pintarLista = (id, items, mapper) => {
    const el = document.getElementById(id);
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = "";
    items.forEach((raw) => {
      const info = mapper(raw);
      const card = document.createElement("article");
      card.className = "result";
      card.innerHTML = `<h4>${info.titulo}</h4><p>${info.desc}</p>`;
      el.appendChild(card);
    });
  };

  pintarLista("versionesJava", data.java, (v) => ({
    titulo: v.nombre,
    desc: `${v.periodo} — ${v.descripcion}`
  }));

  pintarLista("versionesBedrock", data.bedrock, (v) => ({
    titulo: v.nombre,
    desc: `${v.periodo} — ${v.descripcion}`
  }));

  pintarLista("listaPocketAlpha", data.pocketAlpha, (v) => ({
    titulo: `Pocket Alpha ${v}`,
    desc: "Versión histórica de Pocket Edition Alpha"
  }));

  const statusEl = document.getElementById("javaManifestStatus");
  const manifestList = document.getElementById("javaManifestList");
  if (statusEl && manifestList && data.catalogoJava && data.catalogoJava.url) {
    fetch(data.catalogoJava.url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
      .then((json) => {
        const ultimas = (json.versions || []).slice(0, 12);
        statusEl.textContent = `Mostrando las últimas ${ultimas.length} versiones del catálogo oficial de Mojang.`;
        manifestList.innerHTML = "";
        ultimas.forEach((v) => {
          const card = document.createElement("article");
          card.className = "result";
          card.innerHTML = `<h4>${v.id}</h4><p>Tipo: ${v.type}</p>`;
          manifestList.appendChild(card);
        });
      })
      .catch(() => {
        statusEl.textContent = "No se pudo cargar el catálogo remoto en este momento.";
      });
  }
});
