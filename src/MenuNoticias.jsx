import { motion } from "framer-motion";
import { CATEGORIAS } from "./noticiasService";

export default function MenuNoticias({ onClose, onSelectCategoria, categoriaActual }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center z-[9999]"
    >
      {/* Botón cerrar */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 sm:top-10 sm:right-10 text-2xl sm:text-3xl p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        ✕
      </button>
              <div className="absolute top-6 sm:top-10 w-auto flex items-center justify-center">
          <img src="/eltitular.svg" className="w-24 sm:w-28 md:w-36 lg:w-35" />
        </div>


      <motion.ul
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col text-center gap-4 sm:gap-5 text-lg sm:text-xl Helvetica-Light"
      >
        {CATEGORIAS.map((cat) => (
          <li
            key={cat.id}
            onClick={() => onSelectCategoria(cat.id)}
            className={`cursor-pointer transition-all duration-200 hover:text-black ${
              categoriaActual === cat.id
                ? "text-black font-bold border-b-2 border-black"
                : "text-gray-500 hover:scale-105"
            }`}
          >
            {cat.label}
          </li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
