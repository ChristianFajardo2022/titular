import { motion } from "framer-motion";
import Header from "./Header";
import MenuNoticias from "./MenuNoticias";
import BuscadorNoticias from "./BuscadorNoticias";
import { useEffect, useState } from "react";
import { getCategoriaLabel } from "./noticiasService";

export default function NoticiaDetalle({ noticia, noticias, categoriaActual, onCategoriaChange, onVolver }) {
  // slider inferior: responsive visible count
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  // Responsive: number of visible cards
  const getVisibleCount = () => {
    if (screenWidth < 480) return 1;
    if (screenWidth < 640) return 2;
    if (screenWidth < 1024) return 3;
    return 5;
  };

  const visible = getVisibleCount();
  const maxIndex = Math.max(0, noticias.length - visible);

  // nuevo: estado del menú para poder abrir MenuNoticias desde el detalle
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscadorAbierto, setBuscadorAbierto] = useState(false);

  // NUEVO: estado para la noticia actualmente mostrada y sincronización con la prop
  const [currentNoticia, setCurrentNoticia] = useState(noticia);
  useEffect(() => {
    setCurrentNoticia(noticia);
  }, [noticia]);

  // Track screen width for responsive slider
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  // Card width percentage based on visible count
  const cardWidthPercent = 100 / visible;

  // Handle drag gestures for mobile navigation
  const handleSliderDragEnd = (event, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    
    if (offset < -50 || velocity < -500) {
      // Deslizar a la izquierda - siguiente
      setSlideIndex((prev) => Math.min(prev + 1, maxIndex));
    } else if (offset > 50 || velocity > 500) {
      // Deslizar a la derecha - anterior
      setSlideIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen w-full pb-20 lg:pb-0">
      <Header 
        onMenuClick={() => setMenuAbierto(true)}
        onSearchClick={() => setBuscadorAbierto(true)}
      />
      {menuAbierto && (
        <MenuNoticias
          onClose={() => setMenuAbierto(false)}
          onSelectCategoria={(catId) => {
            setMenuAbierto(false);
            onCategoriaChange(catId);
          }}
          categoriaActual={categoriaActual}
        />
      )}
      
      <BuscadorNoticias
        isOpen={buscadorAbierto}
        onClose={() => setBuscadorAbierto(false)}
        onSelectNoticia={(noticia) => {
          setCurrentNoticia(noticia);
        }}
      />

      {/* Contenedor central */}
      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 md:pt-32">
        <div className="w-full max-w-7xl flex flex-col items-center justify-center">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold border-b-2 w-full border-gray-300 mb-0 MetaSerifPro-Bold">
        {getCategoriaLabel(categoriaActual)}
      </h1>
          {/* Contenido principal */}
          <motion.div
            key="detalle"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-start gap-4 sm:gap-6 w-full py-6 sm:py-10 border-b-2 border-gray-300"
          >
            <img
              src={currentNoticia.imagen}
              alt={currentNoticia.titulo}
              className="w-full md:w-1/2 h-48 sm:h-64 md:h-80 lg:h-96 rounded-lg object-cover"
            />

            <div className="w-full md:w-1/2 text-left flex flex-col justify-between gap-4 md:h-80 lg:h-96">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold MetaSerifPro-Bold">
                {currentNoticia.titulo}
              </h2>

              <div className="text-gray-700 text-sm md:text-base Helvetica-Light max-h-32 sm:max-h-40 overflow-auto pr-2">
                {currentNoticia.descripcion}
              </div>
              <div className="flex items-center gap-5">
                <img src="/compartirredes.svg" className="w-5" />
                <div className="flex items-center gap-2 px-2 w-max border-l-2 border-gray-300">
                  <img src="/reloj.svg" className=" w-4" />

                  <p className="text-gray-400 text-xs Helvetica-Light">
                    {currentNoticia.tiempo}
                  </p>
                </div>
              </div>
              <button
                onClick={onVolver}
                className="px-6 py-2 border w-max border-black rounded-full text-sm hover:bg-black hover:text-white transition-all mt-2"
              >
                Volver
              </button>
            </div>
          </motion.div>

          {/* Slider inferior responsive */}
          <div className="w-full mt-5 overflow-hidden">
            <motion.div
              className="flex cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragStart={() => setPaused(true)}
              onDragEnd={(e, info) => {
                handleSliderDragEnd(e, info);
                setPaused(false);
              }}
              onHoverStart={() => setPaused(true)}
              onHoverEnd={() => setPaused(false)}
              animate={{ x: `-${slideIndex * cardWidthPercent}%` }}
              transition={{ type: "tween", duration: 0.6 }}
            >
              {noticias.map((item) => (
                <div
                  key={item.id}
                  className="shrink-0 p-1 sm:p-2"
                  style={{ width: `${cardWidthPercent}%` }}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="bg-white rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all duration-300 h-full"
                    onClick={() => {
                      // al hacer clic en la card, cambiar la noticia mostrada
                      setCurrentNoticia(item);
                      // opcional: resetear slideIndex para que no quede fuera de vista
                      // setSlideIndex(0);
                    }}
                  >
                    <div className="p-2 sm:p-3">
                      <div className="border-b-2 border-gray-200 pb-2 min-h-24 sm:h-32">
                        <h3 className="font-semibold text-xs sm:text-sm MetaSerifPro-Bold line-clamp-2">
                          {item.titulo.length > 70
                            ? item.titulo.slice(0, 70) + "..."
                            : item.titulo}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 sm:mt-2 Helvetica-Light line-clamp-2 sm:line-clamp-3">
                          {item.descripcion.length > 100
                            ? item.descripcion.slice(0, 100) + "..."
                            : item.descripcion}
                        </p>
                      </div>
                      <div className="flex items-center gap-5 mt-2 h-auto">
                        <img src="/compartirredes.svg" className="w-5" />
                        <div className="flex items-center gap-2 px-2 w-max border-l-2 border-gray-300">
                          <img src="/reloj.svg" className=" w-4" />

                          <p className="text-gray-400 text-xs Helvetica-Light">
                            {item.tiempo}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
