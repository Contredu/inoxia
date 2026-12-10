'use client'

import { useState } from "react";
import { FaUser } from "react-icons/fa6";
import { IoIosNotifications } from "react-icons/io";


// Falta:
// -Conectar con la base de datos
// -La interactividad de la barra de busqueda
// -La interactividad de las notificaciones:
//  --Pedidos nuevos
//  --Devoluciones
//  --Aceptar Pagos
//  --Nuevos usuarios
//  --etc
// -Interactividad con el usuario:
//  --Cambio de foto de perfil
//  --Log out
//  --etc

export const AdminHeader = () => {
    const [busqueda, setBusqueda] = useState("")
    const avatar = ""

    return (

        <nav className="flex justify-between items-center p-2 gap-2 max-w-full bg-neutral-900">

            {/* Barra de busqueda */}
            <div className="relative w-2/3">
                <label htmlFor="navbarAdmin"></label>
                <input
                    className="w-full px-4 py-2 pr-10 rounded-lg bg-black border-2 border-[#C9A84C]/50 text-white placeholder-gray-400 focus:outline-none focus:border-[#C9A84C] transition-colors"
                    type="text"
                    id="navbarAdmin"
                    name="navbarAdmin"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Busca en el panel..." />
                {busqueda && (
                    <button
                        type="button"
                        onClick={() => setBusqueda("")}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C9A84C] hover:text-white font-bold"
                    >
                        ✕
                    </button>
                )}
            </div>

            {/* notifications and profile */}
            <div className="flex gap-3 justify-end items-center">
                <button className="flex justify-center items-center border-2 border-[#A09070] rounded-full relative size-15">
                    <IoIosNotifications className="text-[#C9A84C] size-8" />
                    <span className="absolute top-0 right-0 bg-[#C9A84C] text-white rounded-full w-4 h-4 flex justify-center items-center text-xs" id="cartBadge">0</span>
                </button>
                <button className="flex justify-center items-center border-2 border-[#A09070] rounded-full size-15">{avatar !== "" ? (<img src={avatar} alt="imagen de perfil" className="h-full w-full object-cover rounded-full object-[100%_30%]" />
                ) : (
                    <FaUser className="text-[#C9A84C] size-6" />
                )}

                </button>

            </div>
        </nav>
    );
};