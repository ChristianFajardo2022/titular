import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NoticiaDetalle from "./NoticiaDetalle";
import Header from "./Header";
import MenuNoticias from "./MenuNoticias";
import BuscadorNoticias from "./BuscadorNoticias";
import { getNoticiasPorCategoria, getCategoriaLabel } from "./noticiasService";

export default function App() {
  const [index, setIndex] = useState(0);
  const [screenSize, setScreenSize] = useState("desktop");
  const [selectedNoticia, setSelectedNoticia] = useState(null);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscadorAbierto, setBuscadorAbierto] = useState(false);

  // Categoría activa y noticias dinámicas
  const [categoriaActual, setCategoriaActual] = useState("internacional");
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Cargar noticias cuando cambia la categoría
  useEffect(() => {
    setCargando(true);
    setIndex(0);
    setSelectedNoticia(null);
    getNoticiasPorCategoria(categoriaActual).then((data) => {
      setNoticias(data);
      setCargando(false);
    });
  }, [categoriaActual]);

  const handleCategoriaChange = (categoriaId) => {
    setCategoriaActual(categoriaId);
    setMenuAbierto(false);
  };


  const siguiente = () => setIndex((prev) => (prev + 1) % noticias.length);
  const anterior = () =>
    setIndex((prev) => (prev - 1 + noticias.length) % noticias.length);

  // Detectar tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setScreenSize("mobile");
      else if (window.innerWidth < 1024) setScreenSize("tablet");
      else setScreenSize("desktop");
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDragEnd = (event, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset < -100 || velocity < -300) siguiente();
    else if (offset > 100 || velocity > 300) anterior();
  };

  const getSignedOffset = (signedDiff) => {
    const config = {
      mobile: [0, 40, 80, 100],
      tablet: [0, 120, 200, 280],
      desktop: [0, 90, 170, 250],
    };
    const values = config[screenSize];
    const abs = Math.abs(signedDiff);
    if (abs > 3) return 0;
    const base = values[abs];
    return signedDiff === 0 ? 0 : signedDiff > 0 ? base : -base;
  };

  // Clic solo en la card principal
  const handleCardClick = (item, diff) => {
    if (diff === 0) {
      setSelectedNoticia(item);
    }
  };

  const handleVolver = () => {
    setSelectedNoticia(null);
  };

  return (
    <AnimatePresence mode="wait">
      {!selectedNoticia ? (
        <motion.div
          key="carousel"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col min-h-screen relative select-none overflow-hidden"
        >
          {/* Encabezado */}
      <Header 
        onMenuClick={() => setMenuAbierto(true)}
        onSearchClick={() => setBuscadorAbierto(true)}
      />
         {menuAbierto && (
           <MenuNoticias
             onClose={() => setMenuAbierto(false)}
             onSelectCategoria={handleCategoriaChange}
             categoriaActual={categoriaActual}
           />
         )}
         
         <BuscadorNoticias
           isOpen={buscadorAbierto}
           onClose={() => setBuscadorAbierto(false)}
           onSelectNoticia={(noticia) => {
             setSelectedNoticia(noticia);
             setIndex(0);
           }}
         />

      {/* Contenedor flex que ocupa el espacio restante */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-20 lg:pb-0 pt-24 sm:pt-28 md:pt-32">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 md:mb-10 MetaSerifPro-Bold text-center">
        {getCategoriaLabel(categoriaActual)}
      </h1>

          {/* Estado de carga */}
          {cargando ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
          ) : noticias.length === 0 ? (
            <div className="flex items-center justify-center">
              <p className="text-gray-500 text-lg Helvetica-Light">No hay noticias en esta categoría</p>
            </div>
          ) : (
          /* Carrusel */
          <div className="relative w-full max-w-7xl mx-auto px-0 sm:px-0 md:px-0 lg:px-0">
              {/* Botón izquierdo */}
              <button
                onClick={anterior}
                className="absolute left-40 sm:left-40 md:left-40 lg:left-40 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full cursor-pointer hover:opacity-70 transition-opacity"
              >
                <img src="/flechaIz.svg" alt="Anterior" className="h-6 sm:h-8 md:h-10" />
              </button>

              {/* Cards */}
              <motion.div
                className="flex items-center justify-center relative w-full h-[350px] sm:h-[420px] md:h-[480px] lg:h-[550px]"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
              >
                {noticias.map((item, i) => {
                  const rawDiff = (i - index + noticias.length) % noticias.length;
                  const signedDiff =
                    rawDiff <= Math.floor(noticias.length / 2)
                      ? rawDiff
                      : rawDiff - noticias.length;
                  const absDiff = Math.abs(signedDiff);
                  const offset = getSignedOffset(signedDiff);
                  const scale =
                    absDiff === 0
                      ? 1
                      : absDiff === 1
                      ? 0.9
                      : absDiff === 2
                      ? 0.8
                      : absDiff === 3
                      ? 0.7
                      : 0.5;
                  const opacity =
                    absDiff === 0
                      ? 1
                      : absDiff === 1
                      ? 0.9
                      : absDiff === 2
                      ? 0.7
                      : absDiff === 3
                      ? 0.4
                      : 0;
                  const zIndex = 100 - absDiff;

                  return (
                    <motion.div
                      key={item.id}
                      className="absolute bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer w-[80%] sm:w-[360px] md:w-[460px] lg:w-[550px] h-[330px] sm:h-[400px] md:h-[450px] lg:h-[500px]"
                      animate={{ x: offset, scale, opacity, zIndex }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                      onClick={() => handleCardClick(item, signedDiff)}
                    >
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="w-full h-[180px] sm:h-[230px] md:h-[280px] lg:h-[350px] object-cover"
                      />
                      <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 flex flex-col">
                        <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl MetaSerifPro-Bold line-clamp-2">
                          {item.titulo}
                        </h3>
                        <p className="text-xs sm:text-sm mt-1 sm:mt-2 Helvetica-Light line-clamp-2 sm:line-clamp-3">
                          {item.descripcion}
                        </p>
                        <p className="text-xs text-gray-400 mt-2 Helvetica-Light truncate">
                          {item.tiempo}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Botón derecho */}
              <button
                onClick={siguiente}
                className="absolute right-40 sm:right-40 md:right-40 lg:right-40 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full cursor-pointer hover:opacity-70 transition-opacity"
              >
                <img
                  src="/flechaIz.svg"
                  alt="Siguiente"
                  className="h-6 sm:h-8 md:h-10 rotate-180"
                />
              </button>
          </div>
          )}
      </div>
        </motion.div>
      ) : (
       <NoticiaDetalle 
  key="detalle"
  noticia={selectedNoticia}
  noticias={noticias}
  categoriaActual={categoriaActual}
  onCategoriaChange={handleCategoriaChange}
  onVolver={handleVolver}
/>

      )}
    </AnimatePresence>
  );
}
