import { useState, useEffect } from "react";
import { CATEGORIAS } from "../noticiasService";

/**
 * Formulario reutilizable para crear y editar noticias.
 */
export default function NoticiaForm({ noticia, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    imagen: "",
    categoria: "politica",
    tiempo: "",
  });

  useEffect(() => {
    if (noticia) {
      setForm({
        titulo: noticia.titulo || "",
        descripcion: noticia.descripcion || "",
        imagen: noticia.imagen || "",
        categoria: noticia.categoria || "politica",
        tiempo: noticia.tiempo || "",
      });
    }
  }, [noticia]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const isEditing = !!noticia;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h3 className="font-bold text-lg MetaSerifPro-Bold">
          {isEditing ? "Editar noticia" : "Nueva noticia"}
        </h3>
        <p className="text-sm text-gray-500 Helvetica-Light mt-1">
          {isEditing
            ? "Modifica los campos que necesites"
            : "Completa todos los campos para publicar"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            required
            maxLength={200}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm"
            placeholder="Escribe el título de la noticia..."
          />
          <p className="text-xs text-gray-400 mt-1 text-right">
            {form.titulo.length}/200
          </p>
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción <span className="text-red-500">*</span>
          </label>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm resize-none"
            placeholder="Escribe el contenido de la noticia..."
          />
        </div>

        {/* Imagen + Categoría en fila */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* URL Imagen */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL de imagen <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              name="imagen"
              value={form.imagen}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm"
              placeholder="https://..."
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría <span className="text-red-500">*</span>
            </label>
            <select
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm bg-white"
            >
              {CATEGORIAS.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tiempo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tiempo
          </label>
          <input
            type="text"
            name="tiempo"
            value={form.tiempo}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm"
            placeholder="Ej: Hace 25 min (opcional, se autogenera)"
          />
        </div>

        {/* Preview de imagen */}
        {form.imagen && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vista previa
            </label>
            <img
              src={form.imagen}
              alt="Preview"
              className="w-full max-h-48 object-cover rounded-lg border border-gray-200"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}

        {/* Botones */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {isEditing ? "Guardando..." : "Publicando..."}
              </span>
            ) : isEditing ? (
              "Guardar cambios"
            ) : (
              "Publicar noticia"
            )}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
