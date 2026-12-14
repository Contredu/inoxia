import { FaCartPlus, FaBox, FaUsers, FaChartLine, FaArrowRight, FaCartArrowDown } from "react-icons/fa";

import { TbDeviceDesktopAnalytics } from "react-icons/tb";


// Falta:
// -


export default function AdminDashboardPage() {
    return (
        <>
            <header>
                <h1 className="font-bold text-4xl text-[#C9A84C]">Panel de Administración</h1>
                <p>Gestiona tu tienda, revisa estadísticas y mantén todo bajo control.</p>
            </header>

            {/* Información Kpi's */}
            <div className="flex justify-around items-center my-4">
                <div className="border border-[#C9A84C]/70 rounded-lg flex justify-center items-center gap-4 m-4 p-4 shadow-lg hover:shadow-neutral-500">
                    <FaBox className="text-[#C9A84C]" />
                    <div className="flex-col">
                        <p className="font-bold">Ventas Totales</p>
                        <p className="text-[#C9A84C] font-semibold">€ 20,850.64</p>
                    </div>
                </div>
                <div className="border border-[#C9A84C]/70 rounded-lg flex justify-center items-center gap-4 m-4 p-4">
                    <FaCartPlus className="text-[#C9A84C]" />
                    <div className="flex-col">
                        <p className="font-bold">Pedidos Totales</p>
                        <p className="text-[#C9A84C] font-semibold">1,248</p>
                    </div>
                </div>
                <div className="border border-[#C9A84C]/70 rounded-lg flex justify-center items-center gap-4 m-4 p-4">
                    <FaUsers className="text-[#C9A84C]" />
                    <div className="flex-col">
                        <p className="font-bold">Usuarios Registrados</p>
                        <p className="text-[#C9A84C] font-semibold">8,732</p>
                    </div>
                </div>
                <div className="border border-[#C9A84C]/70 rounded-lg flex justify-center items-center gap-4 m-4 p-4">
                    <FaChartLine className="text-[#C9A84C]" />
                    <div className="flex-col">
                        <p className="font-bold">Productos Vendidos</p>
                        <p className="text-[#C9A84C] font-semibold">3,215</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

                <div className="border border-[#C9A84C]/70 rounded-lg p-2 h-78">
                    <div className="flex justify-between">
                        <p className="flex items-center gap-2"><TbDeviceDesktopAnalytics className="text-[#C9A84C]" />Resumen de ventas</p>
                        <ul className="justify-center items-start flex gap-2 text-gray-300">
                            <button className="hover:underline hover:text-amber-300">Hoy</button>
                            <button className="hover:underline hover:text-amber-300">7 Dias</button>
                            <button className="hover:underline hover:text-amber-300">15 Dias</button>
                            <button className="hover:underline hover:text-amber-300">Personalizado</button>
                        </ul>
                    </div>
                    <div className="text-center mt-2">
                        <h4>Gráfica de ventas en este espacio</h4>
                    </div>
                </div>

                <div className="border border-[#C9A84C]/70 rounded-lg p-2 h-78">
                    <div className="flex items-center justify-between">
                        <p className="flex items-center gap-2"><FaCartArrowDown className="text-[#C9A84C]" />Pedidos Recientes</p>
                        <button className="flex text-[#C9A84C] justify-center items-center gap-2 hover:text-amber-300">Ver todos <FaArrowRight /></button>
                    </div>

                    {/* Pedidos recientes */}
                    <div className="text-center mt-2">
                        <h4>Aquí irá la lista de los últimos 5-10 pedidos recientes</h4>
                    </div>
                </div>
            </div>
        </>
    );
};