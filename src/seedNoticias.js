/**
 * Script para poblar Firestore con noticias ficticias de prueba.
 * Ejecutar con: node src/seedNoticias.js
 */
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, Timestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCW36NDXvMOkN9mkLPO0Zb0dhsF1r8pp_c",
  authDomain: "el-titular-a0342.firebaseapp.com",
  projectId: "el-titular-a0342",
  storageBucket: "el-titular-a0342.firebasestorage.app",
  messagingSenderId: "768511403873",
  appId: "1:768511403873:web:7ca10d5e1b62be3b5d8720",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const noticias = [
  // ── POLÍTICA ──
  {
    titulo: "Petro anuncia reforma al sistema de pensiones en Colombia",
    descripcion:
      "El presidente Gustavo Petro presentó una nueva propuesta de reforma pensional que busca ampliar la cobertura a más de 3 millones de colombianos que actualmente no tienen acceso a una pensión digna. La iniciativa contempla cambios en los pilares contributivo y solidario.",
    imagen: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800",
    categoria: "politica",
    tiempo: "Hace 15 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T10:00:00")),
  },
  {
    titulo: "Congreso aprueba proyecto de ley para proteger páramos",
    descripcion:
      "Con 87 votos a favor y 12 en contra, el Congreso aprobó en último debate el proyecto de ley que fortalece la protección de los páramos colombianos, prohibiendo actividades de minería y ganadería extensiva en estas zonas estratégicas para el agua.",
    imagen: "https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=800",
    categoria: "politica",
    tiempo: "Hace 1 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:00:00")),
  },
  {
    titulo: "Debate por la reelección presidencial divide al Pacto Histórico",
    descripcion:
      "Un sector del Pacto Histórico plantea modificar la Constitución para permitir la reelección, mientras que otros miembros de la coalición rechazan la idea. La discusión ha generado tensiones internas y pronunciamientos de distintos líderes políticos.",
    imagen: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800",
    categoria: "politica",
    tiempo: "Hace 2 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T08:00:00")),
  },
  {
    titulo: "Gobernadores piden más recursos para la educación rural",
    descripcion:
      "En una carta conjunta dirigida al Ministerio de Educación, 15 gobernadores solicitan un aumento presupuestal para garantizar la conectividad y acceso a programas educativos en zonas rurales del país.",
    imagen: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    categoria: "politica",
    tiempo: "Hace 4 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T06:00:00")),
  },

  // ── JUDICIAL ──
  {
    titulo: "Corte Suprema ordena investigar a exministro por presunta corrupción",
    descripcion:
      "La Sala Penal de la Corte Suprema de Justicia abrió una investigación preliminar contra un exministro de Transporte por presuntas irregularidades en la adjudicación de contratos de infraestructura vial valorados en más de $500.000 millones.",
    imagen: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
    categoria: "judicial",
    tiempo: "Hace 30 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:30:00")),
  },
  {
    titulo: "Fiscalía captura a red de tráfico de migrantes en la frontera",
    descripcion:
      "En una operación coordinada con Interpol, la Fiscalía General desmanteló una red que cobraba hasta $5.000 dólares por persona para cruzar ilegalmente hacia Panamá por el Darién. Se capturaron 12 personas en tres departamentos.",
    imagen: "https://images.unsplash.com/photo-1453945619913-79ec89a82c51?w=800",
    categoria: "judicial",
    tiempo: "Hace 2 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T08:00:00")),
  },
  {
    titulo: "JEP emite fallo histórico sobre reclutamiento de menores",
    descripcion:
      "La Jurisdicción Especial para la Paz emitió una sentencia que reconoce como víctimas a más de 18.000 menores reclutados por grupos armados durante el conflicto y establece medidas de reparación integral.",
    imagen: "https://images.unsplash.com/photo-1521791055366-0d553872125f?w=800",
    categoria: "judicial",
    tiempo: "Hace 5 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T05:00:00")),
  },
  {
    titulo: "Procuraduría sanciona a alcalde por irregularidades en contratos",
    descripcion:
      "La Procuraduría General de la Nación destituyó e inhabilitó por 13 años al alcalde de un municipio del Cauca por irregularidades en la contratación de obras de acueducto y alcantarillado.",
    imagen: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
    categoria: "judicial",
    tiempo: "Hace 7 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T03:00:00")),
  },

  // ── ECONOMÍA ──
  {
    titulo: "Dólar cae por debajo de los $4.000 por primera vez en dos años",
    descripcion:
      "La divisa estadounidense cerró la jornada a $3.985, impulsada por el fortalecimiento de las exportaciones de petróleo y café colombiano, así como por la entrada de inversión extranjera en el sector tecnológico del país.",
    imagen: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
    categoria: "economia",
    tiempo: "Hace 20 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:40:00")),
  },
  {
    titulo: "Colombia firma acuerdo comercial con Corea del Sur",
    descripcion:
      "El tratado de libre comercio incluye reducción de aranceles para productos agrícolas y acceso preferencial para empresas tecnológicas colombianas al mercado surcoreano, beneficiando a más de 200 empresas exportadoras.",
    imagen: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    categoria: "economia",
    tiempo: "Hace 3 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T07:00:00")),
  },
  {
    titulo: "Inflación de enero fue la más baja en tres años",
    descripcion:
      "El DANE reveló que la inflación mensual fue del 0,42%, la cifra más baja desde 2023. Los alimentos y el transporte fueron los rubros que más contribuyeron a la desaceleración de los precios al consumidor.",
    imagen: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=800",
    categoria: "economia",
    tiempo: "Hace 5 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T05:00:00")),
  },
  {
    titulo: "Banco de la República reduce tasa de interés al 8%",
    descripcion:
      "La junta directiva del Banco de la República decidió por unanimidad reducir la tasa de referencia en 50 puntos básicos, buscando estimular el crédito y la inversión productiva en un contexto de menor inflación.",
    imagen: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800",
    categoria: "economia",
    tiempo: "Hace 8 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T02:00:00")),
  },

  // ── EL TITULAR SPORTS ──
  {
    titulo: "Selección Colombia clasifica al Mundial 2026 con goleada",
    descripcion:
      "La Tricolor venció 4-1 a Paraguay en el Metropolitano de Barranquilla y aseguró su cupo al Mundial de Estados Unidos, Canadá y México. Luis Díaz anotó un doblete y fue la figura del partido ante más de 45.000 aficionados.",
    imagen: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800",
    categoria: "sports",
    tiempo: "Hace 10 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:50:00")),
  },
  {
    titulo: "Millonarios es campeón de la Liga BetPlay 2026-I",
    descripcion:
      "El equipo embajador se coronó campeón tras vencer en penales al Deportivo Cali en El Campín. Fue una final dramática que necesitó de la tanda de penales tras empatar 2-2 en el global.",
    imagen: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800",
    categoria: "sports",
    tiempo: "Hace 1 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:00:00")),
  },
  {
    titulo: "Egan Bernal anuncia su regreso al Tour de Francia",
    descripcion:
      "El ciclista zipaquireño confirmó que estará en la alineación del INEOS Grenadiers para el Tour de Francia 2026 tras su larga recuperación. Será su primera participación en la carrera desde 2022.",
    imagen: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
    categoria: "sports",
    tiempo: "Hace 3 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T07:00:00")),
  },
  {
    titulo: "Mariana Pajón se prepara para los Juegos Olímpicos de Brisbane",
    descripcion:
      "La bicampeona olímpica de BMX anunció que Brisbane 2032 podría ser su última competencia olímpica y reveló su plan de entrenamiento para buscar su tercera medalla de oro.",
    imagen: "https://images.unsplash.com/photo-1461896836934-bd45ba8b0e28?w=800",
    categoria: "sports",
    tiempo: "Hace 6 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T04:00:00")),
  },

  // ── INTERNACIONAL ──
  {
    titulo: "Cumbre climática en París logra acuerdo histórico",
    descripcion:
      "Más de 190 países firmaron un nuevo acuerdo vinculante para reducir las emisiones de carbono en un 60% para 2040. Colombia fue destacada como líder regional en la protección de la biodiversidad y la transición energética.",
    imagen: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800",
    categoria: "internacional",
    tiempo: "Hace 25 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:35:00")),
  },
  {
    titulo: "Crisis diplomática entre Colombia y Venezuela se agudiza",
    descripcion:
      "Los cancilleres de ambos países se reunieron de emergencia tras el cierre unilateral de la frontera por parte de Venezuela. Miles de personas quedaron varadas en los pasos fronterizos de Norte de Santander.",
    imagen: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800",
    categoria: "internacional",
    tiempo: "Hace 1 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:00:00")),
  },
  {
    titulo: "ONU advierte sobre crisis humanitaria en el Sahel africano",
    descripcion:
      "El Secretario General de la ONU pidió $4.000 millones en ayuda urgente para la región del Sahel, donde más de 30 millones de personas enfrentan hambruna severa debido a la sequía y los conflictos armados.",
    imagen: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
    categoria: "internacional",
    tiempo: "Hace 3 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T07:00:00")),
  },
  {
    titulo: "Estados Unidos y China retoman negociaciones comerciales",
    descripcion:
      "Después de meses de tensión, representantes de ambas potencias se sentaron a negociar un nuevo marco de relaciones comerciales que podría eliminar aranceles sobre productos tecnológicos y agrícolas.",
    imagen: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800",
    categoria: "internacional",
    tiempo: "Hace 5 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T05:00:00")),
  },
  {
    titulo: "Brasil lanza programa masivo de reforestación en la Amazonía",
    descripcion:
      "El gobierno brasileño anunció la plantación de 500 millones de árboles en los próximos 5 años como parte de su compromiso con la restauración del bioma amazónico. Colombia se sumó como socio estratégico del programa.",
    imagen: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
    categoria: "internacional",
    tiempo: "Hace 8 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T02:00:00")),
  },

  // ── VIRAL ──
  {
    titulo: "Video de abuela bailando champeta acumula 50 millones de vistas",
    descripcion:
      "Una abuela de 85 años de Cartagena se volvió viral en TikTok tras publicar un video bailando champeta con sus nietos. El clip ya supera las 50 millones de reproducciones y recibió comentarios de celebridades internacionales.",
    imagen: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    categoria: "viral",
    tiempo: "Hace 30 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:30:00")),
  },
  {
    titulo: "Perro callejero adopta a gatito abandonado y se vuelve viral",
    descripcion:
      "En Medellín, un perro callejero adoptó a un gatito recién nacido y lo protegió durante días hasta que ambos fueron rescatados. Las imágenes conmovieron a millones y ambos ya tienen hogar.",
    imagen: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800",
    categoria: "viral",
    tiempo: "Hace 2 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T08:00:00")),
  },
  {
    titulo: "Estudiante colombiano crea app que traduce lenguas indígenas",
    descripcion:
      "Un joven de 19 años de la Universidad Nacional desarrolló una aplicación que traduce en tiempo real 5 lenguas indígenas colombianas al español. La app ya cuenta con más de 100.000 descargas.",
    imagen: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    categoria: "viral",
    tiempo: "Hace 4 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T06:00:00")),
  },
  {
    titulo: "Mural gigante en Bogotá se convierte en atracción turística mundial",
    descripcion:
      "Un artista bogotano pintó un mural de 200 metros en la calle 26 que fue reconocido por la revista Time como una de las obras urbanas más impresionantes del mundo. Miles de turistas lo visitan cada semana.",
    imagen: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=800",
    categoria: "viral",
    tiempo: "Hace 6 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T04:00:00")),
  },

  // ── CULTURA ──
  {
    titulo: "Shakira anuncia concierto gratuito en Barranquilla",
    descripcion:
      "La cantante barranquillera confirmó que ofrecerá un concierto gratuito en su ciudad natal como parte de las celebraciones del Carnaval 2026. Se espera una asistencia de más de 200.000 personas en el Estadio Metropolitano.",
    imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    categoria: "cultura",
    tiempo: "Hace 45 min",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:15:00")),
  },
  {
    titulo: "Película colombiana es nominada al Oscar a Mejor Película Internacional",
    descripcion:
      "El largometraje 'Raíces del Magdalena', dirigido por una cineasta vallecaucana, recibió la nominación al Oscar. La película narra la historia de una familia de pescadores durante el conflicto armado en el río Magdalena.",
    imagen: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    categoria: "cultura",
    tiempo: "Hace 2 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T08:00:00")),
  },
  {
    titulo: "Gabriel García Márquez regresa al cine con nueva adaptación",
    descripcion:
      "Netflix estrenará la serie 'El amor en los tiempos del cólera', una nueva adaptación de la obra maestra del Nobel colombiano. La producción fue filmada íntegramente en Cartagena y Santa Marta.",
    imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
    categoria: "cultura",
    tiempo: "Hace 5 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T05:00:00")),
  },
  {
    titulo: "Festival de Teatro de Manizales celebra 60 años con récord de asistencia",
    descripcion:
      "La edición 60 del Festival Internacional de Teatro de Manizales cerró con más de 500.000 asistentes y la participación de 120 compañías de 30 países. Fue la edición más concurrida en la historia del evento.",
    imagen: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800",
    categoria: "cultura",
    tiempo: "Hace 8 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T02:00:00")),
  },

  // ── LA SEMANA EN 90' ──
  {
    titulo: "Resumen semanal: Los 5 hechos que marcaron a Colombia",
    descripcion:
      "Desde la reforma pensional hasta la clasificación mundialista, repasamos los eventos más importantes de la semana en Colombia. Un análisis profundo de lo que mueve al país en solo 90 minutos.",
    imagen: "https://images.unsplash.com/photo-1504711434969-e33886168d5c?w=800",
    categoria: "semana90",
    tiempo: "Hace 1 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T09:00:00")),
  },
  {
    titulo: "Análisis: ¿Hacia dónde va la economía colombiana en 2026?",
    descripcion:
      "Expertos analizan las perspectivas económicas del país tras la reducción de tasas de interés y la caída del dólar. ¿Es momento de invertir? ¿Qué sectores crecerán más? Todo en nuestro formato de 90 minutos.",
    imagen: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800",
    categoria: "semana90",
    tiempo: "Hace 3 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T07:00:00")),
  },
  {
    titulo: "Debate: El futuro del proceso de paz en Colombia",
    descripcion:
      "Tres analistas políticos debaten sobre los avances y retrocesos del proceso de paz con el ELN y las disidencias de las FARC. Un especial de La Semana en 90' con datos exclusivos y testimonios desde las regiones.",
    imagen: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800",
    categoria: "semana90",
    tiempo: "Hace 6 h",
    fecha: Timestamp.fromDate(new Date("2026-02-17T04:00:00")),
  },
  {
    titulo: "Especial: Colombia frente al cambio climático",
    descripcion:
      "¿Cómo afecta el cambio climático a las regiones colombianas? Desde los páramos que se secan hasta las costas que se inundan, un recorrido por los desafíos ambientales del país en formato largo.",
    imagen: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
    categoria: "semana90",
    tiempo: "Hace 12 h",
    fecha: Timestamp.fromDate(new Date("2026-02-16T22:00:00")),
  },
];

async function seed() {
  console.log("🚀 Iniciando seed de noticias ficticias...\n");

  const colRef = collection(db, "noticias");
  let count = 0;

  for (const noticia of noticias) {
    try {
      const docRef = await addDoc(colRef, noticia);
      count++;
      console.log(`  ✅ [${noticia.categoria}] ${noticia.titulo.slice(0, 50)}... → ${docRef.id}`);
    } catch (err) {
      console.error(`  ❌ Error con "${noticia.titulo.slice(0, 40)}":`, err.message);
    }
  }

  console.log(`\n✅ Seed completado: ${count}/${noticias.length} noticias creadas.`);
  process.exit(0);
}

seed();
