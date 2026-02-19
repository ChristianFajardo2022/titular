import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getAllNoticias, crearNoticia, actualizarNoticia, eliminarNoticia } from "./adminService";
import { getCategoriaLabel } from "../noticiasService";
import NoticiaForm from "./NoticiaForm";

export default function AdminNoticias() {
  const { categoriaId } = useParams();
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Vista: "list" | "create" | "edit"
  const [view, setView] = useState("list");
  const [editingNoticia, setEditingNoticia] = useState(null);

  // Modal de confirmación para eliminar
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Búsqueda
  const [search, setSearch] = useState("");

  const cargarNoticias = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllNoticias(categoriaId || null);
      setNoticias(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [categoriaId]);

  useEffect(() => {
    cargarNoticias();
    setView("list");
    setSearch("");
  }, [cargarNoticias]);

  // Crear
  const handleCreate = async (formData) => {
    setSaving(true);
    try {
      await crearNoticia(formData);
      await cargarNoticias();
      setView("list");
    } catch (err) {
      alert("Error al crear la noticia");
    } finally {
      setSaving(false);
    }
  };

  // Editar
  const handleUpdate = async (formData) => {
    if (!editingNoticia) return;
    setSaving(true);
    try {
      await actualizarNoticia(editingNoticia.id, formData);
      await cargarNoticias();
      setView("list");
      setEditingNoticia(null);
    } catch (err) {
      alert("Error al actualizar la noticia");
    } finally {
      setSaving(false);
    }
  };

  // Eliminar
  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await eliminarNoticia(deleteTarget.id);
      await cargarNoticias();
      setDeleteTarget(null);
    } catch (err) {
      alert("Error al eliminar la noticia");
    } finally {
      setDeleting(false);
    }
  };

  // Filtrar noticias por búsqueda
  const noticiasFiltradas = noticias.filter((n) =>
    n.titulo?.toLowerCase().includes(search.toLowerCase())
  );

  const titulo = categoriaId
    ? getCategoriaLabel(categoriaId)
    : "Todas las noticias";

  // ── Vista de crear/editar ──
  if (view === "create") {
    return (
      <div className="max-w-3xl mx-auto">
        <NoticiaForm
          onSubmit={handleCreate}
          onCancel={() => setView("list")}
          loading={saving}
        />
      </div>
    );
  }

  if (view === "edit" && editingNoticia) {
    return (
      <div className="max-w-3xl mx-auto">
        <NoticiaForm
          noticia={editingNoticia}
          onSubmit={handleUpdate}
          onCancel={() => {
            setView("list");
            setEditingNoticia(null);
          }}
          loading={saving}
        />
      </div>
    );
  }

  // ── Vista de listado ──
  return (
    <div>
      {/* Header con título, buscador y botón crear */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold MetaSerifPro-Bold">{titulo}</h2>
          <p className="text-sm text-gray-500 Helvetica-Light">
            {noticias.length} noticia{noticias.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Buscador */}
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none w-48"
            />
          </div>

          {/* Botón crear */}
          <button
            onClick={() => setView("create")}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nueva noticia
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
        </div>
      ) : noticiasFiltradas.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg mb-2">
            {search ? "Sin resultados" : "No hay noticias"}
          </p>
          <p className="text-gray-400 text-sm Helvetica-Light">
            {search
              ? `No se encontraron noticias con "${search}"`
              : "Crea la primera noticia usando el botón de arriba"}
          </p>
        </div>
      ) : (
        /* Tabla de noticias */
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header tabla - solo desktop */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <div className="col-span-1">Imagen</div>
            <div className="col-span-4">Título</div>
            <div className="col-span-2">Categoría</div>
            <div className="col-span-2">Tiempo</div>
            <div className="col-span-3 text-right">Acciones</div>
          </div>

          {/* Rows */}
          {noticiasFiltradas.map((noticia) => (
            <div
              key={noticia.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-4 md:px-6 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors items-center"
            >
              {/* Imagen */}
              <div className="col-span-1 hidden md:block">
                <img
                  src={noticia.imagen}
                  alt=""
                  className="w-12 h-12 rounded-lg object-cover"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ccc'%3E%3Cpath d='M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z'/%3E%3C/svg%3E";
                  }}
                />
              </div>

              {/* Título + descripción */}
              <div className="col-span-4">
                <p className="font-medium text-sm line-clamp-1 MetaSerifPro-Bold">
                  {noticia.titulo}
                </p>
                <p className="text-xs text-gray-400 line-clamp-1 mt-0.5 Helvetica-Light hidden md:block">
                  {noticia.descripcion}
                </p>
              </div>

              {/* Categoría */}
              <div className="col-span-2">
                <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                  {getCategoriaLabel(noticia.categoria)}
                </span>
              </div>

              {/* Tiempo */}
              <div className="col-span-2">
                <span className="text-xs text-gray-500">
                  {noticia.tiempo || "—"}
                </span>
              </div>

              {/* Acciones */}
              <div className="col-span-3 flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setEditingNoticia(noticia);
                    setView("edit");
                  }}
                  className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Editar"
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => setDeleteTarget(noticia)}
                  className="px-3 py-1.5 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                  title="Eliminar"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de confirmación para eliminar */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold mb-2 MetaSerifPro-Bold">
              ¿Eliminar esta noticia?
            </h3>
            <p className="text-sm text-gray-600 mb-1 Helvetica-Light">
              Esta acción no se puede deshacer.
            </p>
            <p className="text-sm font-medium mb-6 line-clamp-2">
              "{deleteTarget.titulo}"
            </p>

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {deleting ? "Eliminando..." : "Sí, eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
