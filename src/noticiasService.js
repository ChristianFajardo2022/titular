import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * Categorías disponibles en la app.
 * El `id` es el valor que se guarda en Firestore (campo "categoria").
 */
export const CATEGORIAS = [
  { id: "politica", label: "Política" },
  { id: "judicial", label: "Judicial" },
  { id: "economia", label: "Economía" },
  { id: "sports", label: "El Titular Sports" },
  { id: "internacional", label: "Internacional" },
  { id: "viral", label: "Viral" },
  { id: "cultura", label: "Cultura" },
  { id: "semana90", label: "La semana en 90'" },
];

/**
 * Obtiene las noticias de una categoría desde Firestore.
 *
 * Estructura esperada en Firestore:
 *   Colección: "noticias"
 *   Documento: {
 *     titulo: string,
 *     descripcion: string,
 *     imagen: string (URL),
 *     categoria: string (ej: "internacional"),
 *     tiempo: string (ej: "Hace 25 min"),
 *     fecha: Timestamp (para ordenar),
 *   }
 */
export async function getNoticiasPorCategoria(categoriaId) {
  try {
    const q = query(
      collection(db, "noticias"),
      where("categoria", "==", categoriaId)
    );
    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    // Ordenar por fecha en el cliente (más reciente primero)
    docs.sort((a, b) => {
      const fechaA = a.fecha?.toMillis?.() || 0;
      const fechaB = b.fecha?.toMillis?.() || 0;
      return fechaB - fechaA;
    });
    return docs;
  } catch (error) {
    console.error("Error al obtener noticias:", error);
    return [];
  }
}

/**
 * Obtiene una noticia individual por su ID.
 */
export async function getNoticiaPorId(noticiaId) {
  try {
    const docRef = doc(db, "noticias", noticiaId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error al obtener noticia:", error);
    return null;
  }
}

/**
 * Obtiene el label de una categoría a partir de su id.
 */
export function getCategoriaLabel(categoriaId) {
  const cat = CATEGORIAS.find((c) => c.id === categoriaId);
  return cat ? cat.label : categoriaId;
}

/**
 * Busca noticias por palabras clave en título y descripción
 */
export async function buscarNoticias(query) {
  try {
    const q = query.toLowerCase();
    const snapshot = await getDocs(collection(db, "noticias"));
    
    const resultados = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter((noticia) => {
        const titulo = (noticia.titulo || "").toLowerCase();
        const descripcion = (noticia.descripcion || "").toLowerCase();
        return titulo.includes(q) || descripcion.includes(q);
      })
      .map((noticia) => ({
        ...noticia,
        categoriaLabel: getCategoriaLabel(noticia.categoria),
      }));

    // Ordenar por relevancia (título coincide primero)
    resultados.sort((a, b) => {
      const tituloA = (a.titulo || "").toLowerCase();
      const tituloB = (b.titulo || "").toLowerCase();
      const enTituloA = tituloA.includes(q);
      const enTituloB = tituloB.includes(q);

      if (enTituloA && !enTituloB) return -1;
      if (!enTituloA && enTituloB) return 1;

      // Si ambos o ninguno están en título, ordenar por fecha
      const fechaA = a.fecha?.toMillis?.() || 0;
      const fechaB = b.fecha?.toMillis?.() || 0;
      return fechaB - fechaA;
    });

    return resultados;
  } catch (error) {
    console.error("Error al buscar noticias:", error);
    throw error;
  }
}
