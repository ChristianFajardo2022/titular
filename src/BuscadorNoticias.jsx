import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buscarNoticias } from "./noticiasService";

export default function BuscadorNoticias({ isOpen, onClose, onSelectNoticia }) {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busquedaRealizada, setBusquedaRealizada] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setResultados([]);
      setBusquedaRealizada(false);
    }
  }, [isOpen]);

  const handleBuscar = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setBusquedaRealizada(true);
    try {
      const results = await buscarNoticias(query.trim());
      setResultados(results);
    } catch (err) {
      console.error("Error al buscar:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectNoticia = (noticia) => {
    onSelectNoticia(noticia);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl bg-white rounded-2xl shadow-2xl z-[9999] max-h-[80vh] flex flex-col"
          >
            {/* Header con búsqueda */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold MetaSerifPro-Bold">
                  Buscar noticias
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleBuscar} className="flex gap-3">
                <div className="flex-1 relative">
                  <img
                    src="/lupa-titular.svg"
                    alt=""
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Escribe palabras clave..."
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none Helvetica-Light"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  disabled={!query.trim() || loading}
                  className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {loading ? "Buscando..." : "Buscar"}
                </button>
              </form>
            </div>

            {/* Resultados */}
            <div className="flex-1 overflow-y-auto p-6">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
                </div>
              ) : busquedaRealizada && resultados.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-400 text-lg mb-2">Sin resultados</p>
                  <p className="text-gray-400 text-sm Helvetica-Light">
                    No se encontraron noticias con "{query}"
                  </p>
                </div>
              ) : busquedaRealizada ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-500 mb-4 Helvetica-Light">
                    {resultados.length} resultado{resultados.length !== 1 ? "s" : ""} encontrado{resultados.length !== 1 ? "s" : ""}
                  </p>
                  {resultados.map((noticia) => (
                    <motion.div
                      key={noticia.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => handleSelectNoticia(noticia)}
                      className="flex gap-4 p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group"
                    >
                      <img
                        src={noticia.imagen}
                        alt=""
                        className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors">
                          {noticia.titulo}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 Helvetica-Light mb-2">
                          {noticia.descripcion}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <span className="px-2 py-1 bg-gray-100 rounded-full">
                            {noticia.categoriaLabel}
                          </span>
                          <span>•</span>
                          <span>{noticia.tiempo}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <img
                    src="/lupa-titular.svg"
                    alt=""
                    className="w-16 h-16 mx-auto mb-4 opacity-20"
                  />
                  <p className="text-gray-400 text-sm Helvetica-Light">
                    Escribe algo para buscar noticias
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
