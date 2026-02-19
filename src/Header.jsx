import React, { useState } from "react";

const IconSwap = ({ defaultSrc, hoverSrc, alt, className }) => {
  const [src, setSrc] = useState(defaultSrc);
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onMouseEnter={() => setSrc(hoverSrc)}
      onMouseLeave={() => setSrc(defaultSrc)}
      onFocus={() => setSrc(hoverSrc)}
      onBlur={() => setSrc(defaultSrc)}
    />
  );
};

const Header = ({ onMenuClick, onSearchClick }) => {
  return (
    <div className="w-full fixed top-0 left-0 right-0 z-50 bg-[#f7f7f7] flex flex-col items-center">
      <div className="flex mt-6 sm:mt-10 mb-8 sm:mb-15 w-full relative px-4 sm:px-10 md:px-20 lg:px-40 xl:px-80">
        <div className="w-[33.3%] flex items-center">
          <img
            src="/lupa-titular.svg"
            alt="Buscar"
            onClick={onSearchClick}
            className="inline-block md:hidden mr-3 w-5 cursor-pointer hover:opacity-70 transition-opacity"
          />
          <div 
            onClick={onSearchClick}
            className="w-35 border hidden md:inline-block border-[#9b9b9b] rounded-4xl px-6 py-1 text-[#9b9b9b] Helvetica-Light cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <img
              src="/lupa-titular.svg"
              alt="Buscar"
              className="inline-block mr-3 w-5"
            />
            Buscar
          </div>
        </div>
        <div className="w-[33.3%] flex items-center justify-center">
          <img src="/eltitular.svg" className="w-24 sm:w-28 md:w-36 lg:w-35" />
        </div>
        <div className="w-[33.3%] flex justify-end items-center">
          <span className="menu" onClick={onMenuClick}>
            <img
              src="/menunoticias.svg"
              alt=""
              className="w-7 sm:w-8 cursor-pointer"
            />
          </span>
        </div>
      </div>

      {/* Iconos laterales - horizontal en mobile, vertical en desktop */}
      <div className="flex fixed z-20 gap-8 sm:gap-10 flex-row left-1/2 bottom-6 sm:bottom-10 -translate-x-1/2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-md lg:bg-transparent lg:shadow-none lg:px-0 lg:py-0 lg:rounded-none lg:flex-col lg:fixed lg:bottom-auto lg:left-[60px] xl:left-[100px] lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2">
        <IconSwap
          defaultSrc="/youtube.svg"
          hoverSrc="/youtubehover.svg"
          alt="YouTube"
          className="w-7 h-7 sm:w-5 sm:h-5 cursor-pointer"
        />
        <a
          href="https://www.instagram.com/eltitular_co/"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <IconSwap
            defaultSrc="/instagram.svg"
            hoverSrc="/instagramhover.svg"
            alt="Instagram"
            className="w-7 h-7 sm:w-5 sm:h-5 cursor-pointer"
          />
        </a>
        <IconSwap
          defaultSrc="/mail.svg"
          hoverSrc="/mailhover.svg"
          alt="Correo"
          className="w-7 h-7 sm:w-5 sm:h-5 cursor-pointer"
        />
      </div>

    </div>
  );
};

export default Header;
