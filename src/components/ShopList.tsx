const ShopList = () => {




  return (
    <div className="flex flex-col p-10 h-11000 z-20 shadow-2xl bg-olive-950">
      <div className="relative text-left mt-6 text-white">
        <div className="text-6xl font-extrabold translate-y-3 pl-1 backdrop-blur-md">
          Suelos{" "}
          <span className="bg-linear-to-t from-white to-stone-900 bg-clip-text text-transparent">
              STONE
            </span>
        </div>
        <div className="flex gap-4 rounded-2xl p-4 overflow-x-auto bg-stone-700 backdrop-blur-md items-center">
          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/7.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Beige Alameda</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/8.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Gris Peñol</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/9.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Gris Pereira</p>
                <p className="text-lg font-semibold">29,48€/m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-170  mt-20 flex items-end bg-white rounded-2xl overflow-hidden bg-cover bg-top"
           style={{backgroundImage: "url('/11.jpg')"}}>
        <div className="absolute inset-0 bg-black/65"></div>
        <p className="text-5xl text-left font-extrabold text-shadow-lg">Colección de</p>
        <p className="text-9xl text-left bottom-0 z-30 text-[#E3BE97] text-shadow-lg font-extrabold leading-none">
          Rodapiés WPS
        </p>
        <div className="absolute inset-0 bg-red-500
              [clip-path:polygon(0_0,100%_0,100%_100%,0_0%)]">
        </div>
      </div>

      <div className="relative h-max py-10 mt-35 z-10 rounded-2xl overflow-hidden bg-cover bg-center"
           style={{backgroundImage: "url('/11.jpg')"}}
      >
        <div className="absolute inset-0 bg-black/65"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-10 text-white">
          <div className="flex flex-col items-start justify-center">
            <p className="text-5xl text-left font-extrabold text-shadow-lg">Colección de</p>
            <p className="text-9xl text-left text-[#E3BE97] text-shadow-lg font-extrabold leading-none">
              Rodapiés WPS
            </p>
            <p className="max-w-xl text-left mt-6 text-lg">
              Los rodapiés WPS Line están diseñados para ofrecer
              un acabado limpio, moderno y funcional a cualquier espacio.
              Fabricados con materiales de alta calidad, combinan resistencia,
              durabilidad y una estética contemporánea que se adapta
              a distintos estilos de interior.
              Nuestra colección incluye diferentes alturas y acabados que
              permiten integrar el rodapié de forma armónica con paredes y suelos,
              aportando continuidad visual y protección en cada ambiente.
              Además, contamos con soluciones específicas como
              cubrerodapiés, ideales para renovaciones rápidas sin obras
            </p>
          </div>
        </div>
      </div>
      <div className="relative text-left -transalete-y-100  text-white">
        <div className="[perspective:1000px] text-6xl font-extrabold translate-y-2.5 pl-1 backdrop-blur-md">
          Rodapiés{" "}

          <span className="bg-gradient-to-t from-white to-[#E3BE97] bg-clip-text text-transparent">
            WPS
          </span>
        </div>
        <div
          className=" flex flex-col w-max overflow-x-auto  gap-4 rounded-2xl p-4 bg-[#E3BE97]/70 backdrop-blur-md items-center">
          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/2.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Roble Llanos</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/3.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Roble Cali</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/4.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Roble Medellín</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/5.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Roble Santander</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>

          <div
            className="aspect-square flex flex-col gap-4 size-80 bg-white/70 backdrop-blur-md text-black rounded-xl p-2">
            <img src="/6.jpg" alt={"hola"} className="aspect-video h-60 object-cover bg-white rounded-lg"/>
            <div className="w-full flex justify-between items-end pr-1.5">
              <div className="flex flex-col items-start justify-center">
                <p className="text-2xl font-semibold">Roble Valle</p>
                <p className="text-lg font-semibold">29,48€ - m²</p>
              </div>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.71011e-06" y="60" width="60" height="60" rx="31" transform="rotate(-90 2.71011e-06 60)"
                      fill="#151515"/>
                <path
                  d="M24.3333 30.1667C23.8731 30.1667 23.5 30.5398 23.5 31C23.5 31.4602 23.8731 31.8333 24.3333 31.8333L36.0715 31.8333L32.0774 35.8274C31.752 36.1528 31.752 36.6805 32.0774 37.0059C32.4029 37.3314 32.9305 37.3314 33.2559 37.0059L38.0833 32.1785C38.7342 31.5276 38.7342 30.4724 38.0833 29.8215L33.2559 24.9941C32.9305 24.6686 32.4029 24.6686 32.0774 24.9941C31.752 25.3195 31.752 25.8472 32.0774 26.1726L36.0715 30.1667L24.3333 30.1667Z"
                  fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShopList