import {BuildingOffice2Icon, DevicePhoneMobileIcon, EnvelopeIcon, PhoneIcon} from "@heroicons/react/24/outline";
import clsx from "clsx";

const Contact = () => {




  return (
      <div className="flex flex-col lg:flex-row items-center p-10 m-20 z-20 rounded-3xl shadow-2xl bg-white/70">
        <div className="flex flex-col w-9/10 gap-8 p-8 lg:w-1/2 lg:h-4/5 rounded-tl-[20px] rounded-tr-[20px] lg:rounded-tr-none lg:rounded-bl-[20px] lg:rounded-tl-[20px] shadow-2xl bg-[#1B1B00]">
          <p className="text-white font-semibold text-3xl text-left px-4">Hablemos de tu Proyecto</p>
          <div className="w-full flex-col flex gap-1.5 px-4">
            <label className="text-sm/6 font-medium text-left text-white">Nombre y apellidos</label>
            <input
              type="tel"
              className={clsx(
                'mt-3 block w-full rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
                'focus:outline-2 focus:-outline-offset-2 focus:outline-white/25'
              )}
              inputMode={"tel"}
            />
          </div>
          <div className="w-full flex-col flex gap-1.5 px-4">
            <label className="text-sm/6 font-medium text-left text-white">Correo Electrónico</label>
            <input
              type="tel"
              className={clsx(
                'mt-3 block w-full rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
                'focus:outline-2 focus:-outline-offset-2 focus:outline-white/25'
              )}
              inputMode={"tel"}
            />
          </div>
          <div className="w-full flex-col flex gap-1.5 px-4">
            <label className="text-sm/6 font-medium text-left text-white">Número de Teléfono</label>
            <input
              type="tel"
              className={clsx(
                'mt-3 block w-full rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
                'focus:outline-2 focus:-outline-offset-2 focus:outline-white/25'
              )}
              inputMode={"tel"}
            />
          </div>
          <button className="px-4 mx-4 py-2 rounded-lg w-max text-black bg-white">
            Enviar información
          </button>
        </div>
        <div className="flex flex-col gap-8 p-8 w-full lg:w-1/2 h-full rounded-[20px] shadow-2xl! bg-[#990100]">
          <img src={"/1.png"} alt="" className="rounded-2xl aspect-video border-2 border-white shadow-2xl" />
          <div className="w-full flex items-start justify-between">
            <div className="flex flex-col gap-4">
              <span className="flex gap-2 items-start">
                <DevicePhoneMobileIcon className="size-6 text-white" />
                <p className="text-white text-base font-semibold text-left">
                  +34 649 225 377
                </p>
              </span>
              <span className="flex gap-2 items-start">
                <PhoneIcon className="size-6 text-white" />
                <p className="text-white text-base font-semibold text-left">
                  +34 928 88 22 21
                </p>
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <span className="flex gap-2 items-start">
                <EnvelopeIcon className="size-6 text-white" />
                <p className="text-white text-base font-semibold text-left">
                  hello@example.com
                </p>
              </span>
              <span className="flex gap-2 items-start">
                <BuildingOffice2Icon className="size-7 text-white" />
                <p className="text-white text-base font-semibold text-left">
                  Calle Albert Einstein, 42
                  Polígono Industrial Los Tarahales
                  <br />
                  35013 – Las Palmas de Gran Canaria
                </p>
              </span>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Contact