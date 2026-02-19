import {
  collection,
  query,
  where,
  getDocs,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";

/**
 * Obtiene todas las noticias, opcionalmente filtradas por categoría.
 */
export async function getAllNoticias(categoriaId = null) {
  try {
    let q;
    if (categoriaId) {
      q = query(
        collection(db, "noticias"),
        where("categoria", "==", categoriaId)
      );
    } else {
      q = query(collection(db, "noticias"));
    }

    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    docs.sort((a, b) => {
      const fechaA = a.fecha?.toMillis?.() || 0;
      const fechaB = b.fecha?.toMillis?.() || 0;
      return fechaB - fechaA;
    });

    return docs;
  } catch (error) {
    console.error("Error al obtener noticias:", error);
    throw error;
  }
}

/**
 * Crea una nueva noticia en Firestore.
 */
export async function crearNoticia(data) {
  try {
    const noticiaData = {
      titulo: data.titulo,
      descripcion: data.descripcion,
      imagen: data.imagen,
      categoria: data.categoria,
      tiempo: data.tiempo || "Recién publicada",
      fecha: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, "noticias"), noticiaData);
    return { id: docRef.id, ...noticiaData };
  } catch (error) {
    console.error("Error al crear noticia:", error);
    throw error;
  }
}

/**
 * Actualiza una noticia existente.
 */
export async function actualizarNoticia(id, data) {
  try {
    const docRef = doc(db, "noticias", id);
    const updateData = {
      titulo: data.titulo,
      descripcion: data.descripcion,
      imagen: data.imagen,
      categoria: data.categoria,
      tiempo: data.tiempo,
    };

    await updateDoc(docRef, updateData);
    return { id, ...updateData };
  } catch (error) {
    console.error("Error al actualizar noticia:", error);
    throw error;
  }
}

/**
 * Elimina una noticia de Firestore.
 */
export async function eliminarNoticia(id) {
  try {
    await deleteDoc(doc(db, "noticias", id));
    return true;
  } catch (error) {
    console.error("Error al eliminar noticia:", error);
    throw error;
  }
}
