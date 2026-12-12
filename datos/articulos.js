
"use strict";

// ============================================
// WIKI MC - BASE DE DATOS DE ARTICULOS
// ============================================

window.WIKI_MC_ARTICULOS = [

  // ==========================================
  // MOBS Y CRIATURAS
  // ==========================================

  {
    id: "zombie",
    titulo: "Zombie",
    categoria: "mobs",
    descripcion: "Criatura hostil del Overworld. Ataca a los jugadores y aldeanos.",
    etiquetas: ["mob", "zombie", "hostil", "criaturas"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Características",
        texto: "El zombie es una criatura hostil no muerta que aparece principalmente durante la noche o en lugares oscuros. Persigue a los jugadores y puede atacar a los aldeanos."
      },
      {
        titulo: "Comportamiento",
        texto: "Puede detectar y perseguir objetivos dentro de su rango de percepción. Recibe daño de la luz solar directa cuando las condiciones permiten que se queme."
      },
      {
        titulo: "Variantes",
        texto: "Existen variantes como el aldeano zombie, el ahogado y el zombie momificado del desierto. Cada una tiene características propias."
      },
      {
        titulo: "Drops",
        texto: "Puede dejar carne podrida. También tiene posibilidades de soltar lingotes de hierro, zanahorias y papas según las condiciones del juego."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Zombie",
        url: "https://minecraft.wiki/w/Zombie"
      }
    ]
  },

  {
    id: "creeper",
    titulo: "Creeper",
    categoria: "mobs",
    descripcion: "Criatura hostil que se acerca al jugador y explota.",
    etiquetas: ["mob", "creeper", "explosion", "polvora"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Características",
        texto: "El creeper es una criatura hostil silenciosa que se acerca al jugador. Cuando se encuentra suficientemente cerca comienza su preparación de explosión."
      },
      {
        titulo: "Explosión",
        texto: "La explosión puede dañar entidades y destruir bloques. El daño y la destrucción dependen de la distancia, la protección y las condiciones del entorno."
      },
      {
        titulo: "Drops",
        texto: "Al morir puede dejar pólvora. Si muere por una explosión de creeper cargado, puede dejar la cabeza de determinadas criaturas."
      },
      {
        titulo: "Uso en granjas",
        texto: "Las granjas de creepers aprovechan las reglas de aparición de criaturas hostiles. El diseño debe corresponder a la edición y versión del mundo."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Creeper",
        url: "https://minecraft.wiki/w/Creeper"
      }
    ]
  },

  // ==========================================
  // BLOQUES Y OBJETOS
  // ==========================================

  {
    id: "crafting-table",
    titulo: "Mesa de trabajo",
    categoria: "bloques",
    descripcion: "Bloque que permite fabricar objetos mediante una cuadrícula de 3 por 3.",
    etiquetas: ["bloque", "fabricacion", "recetas", "crafting"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Fabricación",
        texto: "Se fabrica colocando cuatro tablones de madera de cualquier tipo en una cuadrícula de fabricación de 2 por 2."
      },
      {
        titulo: "Funcionamiento",
        texto: "La mesa de trabajo permite utilizar una cuadrícula de fabricación de 3 por 3, necesaria para muchas recetas del juego."
      },
      {
        titulo: "Uso",
        texto: "Se utiliza para fabricar herramientas, armas, armaduras, bloques, mecanismos y numerosos objetos."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Crafting Table",
        url: "https://minecraft.wiki/w/Crafting_Table"
      }
    ]
  },

  {
    id: "diamond",
    titulo: "Diamante",
    categoria: "bloques",
    descripcion: "Material valioso utilizado para fabricar herramientas, armas y armaduras.",
    etiquetas: ["mineral", "diamante", "mineria", "gema"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Obtención",
        texto: "Los diamantes se obtienen principalmente al extraer mineral de diamante con un pico adecuado. También pueden encontrarse en determinados cofres de estructuras."
      },
      {
        titulo: "Herramientas",
        texto: "Los diamantes permiten fabricar herramientas, armas y piezas de armadura. También se utilizan en otras recetas."
      },
      {
        titulo: "Mineral",
        texto: "El mineral de diamante genera bajo tierra en el Overworld. La distribución depende de la altura y de las reglas de generación de la versión."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Diamond",
        url: "https://minecraft.wiki/w/Diamond"
      }
    ]
  },

  // ==========================================
  // POCIONES Y ALQUIMIA
  // ==========================================

  {
    id: "potion-swiftness",
    titulo: "Poción de rapidez",
    categoria: "bloques",
    descripcion: "Poción que concede el efecto de rapidez y aumenta la velocidad de movimiento.",
    etiquetas: ["pocion", "rapidez", "alquimia", "brewing"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Ingredientes",
        texto: "Se necesita una botella de agua, verruga del Nether y azúcar. También se requiere un soporte para pociones y polvo de blaze como combustible."
      },
      {
        titulo: "Preparación",
        texto: "Primero se prepara una poción rara usando la botella de agua y la verruga del Nether. Después se agrega azúcar para obtener la poción de rapidez."
      },
      {
        titulo: "Modificadores",
        texto: "El polvo de redstone puede aumentar la duración. El polvo de glowstone puede aumentar el nivel del efecto cuando la receta lo permite."
      },
      {
        titulo: "Variantes",
        texto: "Existen versiones bebibles, arrojadizas y persistentes. Se obtienen mediante transformaciones adicionales en el soporte para pociones."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Potion of Swiftness",
        url: "https://minecraft.wiki/w/Potion_of_Swiftness"
      }
    ]
  },

  {
    id: "brewing-stand",
    titulo: "Soporte para pociones",
    categoria: "bloques",
    descripcion: "Bloque utilizado para elaborar pociones mediante ingredientes.",
    etiquetas: ["pociones", "alquimia", "bloque", "soporte"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Fabricación",
        texto: "Se fabrica utilizando una vara de blaze y tres bloques de piedra compatibles con la receta."
      },
      {
        titulo: "Combustible",
        texto: "Utiliza polvo de blaze como combustible. Una unidad permite realizar varias operaciones de elaboración."
      },
      {
        titulo: "Espacios",
        texto: "Dispone de espacios para tres botellas, un ingrediente y combustible."
      },
      {
        titulo: "Proceso",
        texto: "Los ingredientes modifican las botellas colocadas en el soporte. El orden de preparación es importante para conseguir la poción deseada."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Brewing Stand",
        url: "https://minecraft.wiki/w/Brewing_Stand"
      }
    ]
  },

  // ==========================================
  // REDSTONE
  // ==========================================

  {
    id: "redstone-dust",
    titulo: "Polvo de redstone",
    categoria: "redstone",
    descripcion: "Componente que transmite señales de redstone.",
    etiquetas: ["redstone", "circuitos", "señales", "mecanismos"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Obtención",
        texto: "Se obtiene principalmente extrayendo mineral de redstone con un pico adecuado."
      },
      {
        titulo: "Funcionamiento",
        texto: "El polvo transmite señales de potencia entre componentes. La forma en que se conecta y actualiza puede presentar diferencias entre Java y Bedrock."
      },
      {
        titulo: "Aplicaciones",
        texto: "Se utiliza para crear puertas automáticas, granjas, mecanismos, relojes, trampas y sistemas de transporte."
      },
      {
        titulo: "Componentes relacionados",
        texto: "Entre los componentes más utilizados se encuentran los repetidores, comparadores, antorchas, observadores, pistones y dispensadores."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Redstone Dust",
        url: "https://minecraft.wiki/w/Redstone_Dust"
      }
    ]
  },

  // ==========================================
  // GRANJAS
  // ==========================================

  {
    id: "iron-farm",
    titulo: "Granja de hierro",
    categoria: "granjas",
    descripcion: "Sistema que produce hierro aprovechando la aparición de gólems de hierro.",
    etiquetas: ["granja", "hierro", "aldeanos", "golems", "automatica"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Funcionamiento",
        texto: "Estas granjas aprovechan las reglas de aparición de gólems de hierro vinculadas a aldeanos y otros requisitos del juego."
      },
      {
        titulo: "Diferencias entre ediciones",
        texto: "Java y Bedrock utilizan reglas diferentes para la aparición de gólems. Por eso una granja diseñada para Java no debe suponerse compatible con Bedrock."
      },
      {
        titulo: "Materiales",
        texto: "Los materiales dependen del diseño. Una construcción típica puede utilizar bloques de construcción, camas, estaciones de trabajo, agua, tolvas y cofres."
      },
      {
        titulo: "Comprobaciones",
        texto: "Antes de construir, hay que verificar la edición, versión, distancia respecto de otras aldeas y condiciones de aparición del diseño."
      },
      {
        titulo: "Rendimiento",
        texto: "La producción depende del diseño, la cantidad de aldeanos, las reglas de aparición y las condiciones del mundo."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Iron Golem",
        url: "https://minecraft.wiki/w/Iron_Golem"
      }
    ]
  },

  // ==========================================
  // CONSTRUCCION
  // ==========================================

  {
    id: "block-palettes",
    titulo: "Paletas de bloques",
    categoria: "construccion",
    descripcion: "Combinaciones de bloques para crear construcciones con un estilo coherente.",
    etiquetas: ["construccion", "diseño", "bloques", "decoracion"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Bloque principal",
        texto: "Es el material que ocupa la mayor parte de la construcción y define su apariencia general."
      },
      {
        titulo: "Bloques secundarios",
        texto: "Se utilizan para agregar profundidad, contraste y variedad de texturas."
      },
      {
        titulo: "Detalles",
        texto: "Escaleras, losas, vallas, trampillas, botones y otros bloques permiten mejorar los acabados."
      },
      {
        titulo: "Planos",
        texto: "Las construcciones complejas pueden documentarse por capas, indicando la posición de cada bloque."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki",
        url: "https://minecraft.wiki/"
      }
    ]
  },

  // ==========================================
  // DIMENSIONES
  // ==========================================

  {
    id: "nether",
    titulo: "Nether",
    categoria: "dimensiones",
    descripcion: "Dimensión con biomas, criaturas, estructuras y recursos exclusivos.",
    etiquetas: ["nether", "dimension", "biomas", "fortaleza"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Acceso",
        texto: "Se accede normalmente mediante un portal construido con bloques de obsidiana y activado con fuego."
      },
      {
        titulo: "Características",
        texto: "El Nether tiene terreno, biomas, criaturas y estructuras propias. Las camas explotan cuando se intenta dormir en esta dimensión."
      },
      {
        titulo: "Coordenadas",
        texto: "En el eje horizontal, una distancia recorrida en el Nether equivale aproximadamente a ocho veces esa distancia en el Overworld al relacionar portales."
      },
      {
        titulo: "Biomas",
        texto: "Entre sus biomas están Nether wastes, bosques carmesíes, bosques distorsionados, valles de arena de almas y deltas de basalto."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Nether",
        url: "https://minecraft.wiki/w/Nether"
      }
    ]
  },

  {
    id: "end",
    titulo: "El End",
    categoria: "dimensiones",
    descripcion: "Dimensión formada por islas, ciudades del End y el combate contra el dragón.",
    etiquetas: ["end", "dimension", "dragon", "elytra"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Acceso",
        texto: "Se accede mediante un portal del End, que se encuentra en una fortaleza y debe activarse con ojos de ender."
      },
      {
        titulo: "Dragón del End",
        texto: "El dragón del End es el jefe principal de esta dimensión. Su combate utiliza cristales del End y pilares de obsidiana."
      },
      {
        titulo: "Islas exteriores",
        texto: "Después de derrotar al dragón se pueden explorar las islas exteriores, donde aparecen ciudades del End y barcos del End."
      },
      {
        titulo: "Recursos",
        texto: "En esta dimensión se pueden obtener recursos como chorus fruit y encontrar estructuras que contienen botín especial."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - The End",
        url: "https://minecraft.wiki/w/The_End"
      }
    ]
  },

  // ==========================================
  // MECANICAS
  // ==========================================

  {
    id: "game-ticks",
    titulo: "Ticks del juego",
    categoria: "redstone",
    descripcion: "Unidades de actualización utilizadas para medir el tiempo y procesar el mundo.",
    etiquetas: ["ticks", "mecanicas", "tiempo", "redstone"],
    ediciones: ["java", "bedrock"],
    contenido: [
      {
        titulo: "Tick de juego",
        texto: "A la velocidad de juego normal, el mundo procesa aproximadamente veinte ticks de juego por segundo."
      },
      {
        titulo: "Duración del día",
        texto: "Un ciclo completo de día y noche equivale a 24000 ticks de juego, aproximadamente veinte minutos en tiempo real a velocidad normal."
      },
      {
        titulo: "Uso técnico",
        texto: "Los ticks intervienen en actualizaciones del mundo, entidades, mecanismos y otros procesos. No todos los sistemas utilizan exactamente el mismo tipo de temporizador."
      }
    ],
    fuentes: [
      {
        nombre: "Minecraft Wiki - Tick",
        url: "https://minecraft.wiki/w/Tick"
      }
    ]
  }

];
