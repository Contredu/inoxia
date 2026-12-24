import { FaCartPlus, FaBox, FaUsers, FaChartLine, FaArrowRight, FaCartArrowDown, FaCog } from "react-icons/fa";
import { SiVelocity } from "react-icons/si";
import { TbDeviceDesktopAnalytics, TbReportAnalyticsFilled, TbUserFilled } from "react-icons/tb";


// Falta:
// -Hacer responsive de toda la vista 



export default function AdminDashboardPage() {
    return (
        <>
            <header>
                <h1 className="font-bold text-4xl text-[#C9A84C]">Panel de Administración</h1>
                <p>Gestiona tu tienda, revisa estadísticas y mantén todo bajo control.</p>
            </header>

            {/* Información Kpi's */}
            <div className="flex flex-wrap justify-center md:justify-between items-center my-4">
                <div className="border border-[#C9A84C]/70 rounded-lg flex justify-center items-center gap-4 m-4 p-4">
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


            {/* Cuadros resumen de Ventas y 10 pedidos recientes */}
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

            {/* Usuarios activos, Productos mas vendidos, y acciones rápidas */}
            <div className="flex gap-2">

                {/* Usuarios activos */}
                <div className="w-50 border border-[#C9A84C]/70 rounded-lg my-4 p-2 gap-2 font-semibold">
                    <p className="flex items-center gap-2"><TbUserFilled className="text-[#C9A84C]" />Usuarios Activos</p>
                    <p className="flex justify-center my-8 font-semibold text-2xl">2,599</p>
                </div>

                {/* Productos mas vendidos */}
                <div className="w-2/3 border border-[#C9A84C]/70 rounded-lg my-4 p-2 gap-4 font-semibold">
                    <div className="flex items-center justify-between">
                        <p className="flex items-center gap-2"><TbReportAnalyticsFilled className="text-[#C9A84C]" />Productos más vendidos</p>
                        <button className="flex text-[#C9A84C] justify-center items-center gap-2 hover:text-amber-300">Ver todos <FaArrowRight /></button>
                    </div>
                    <div className="flex gap-2 my-4">
                        <div className="flex gap-2 items-center">
                            <img src="/o_1.webp" alt="nombre del producto" className="size-15 border border-[#C9A84C]/70 rounded-lg object-cover my-2" />
                            <div>
                                <p className="text-[#C9A84C]">Colgante Redondo</p>
                                <p className="text-sm">10€</p>
                                <p className="font-light text-sm text-gray-400" >987 Ventas</p></div>
                        </div>
                        <div className="flex gap-2 items-center">
                            <img src="/o_1.webp" alt="nombre del producto" className="size-15 border border-[#C9A84C]/70 rounded-lg object-cover my-2" />
                            <div>
                                <p className="text-[#C9A84C]">Colgante Redondo</p>
                                <p className="text-sm">10€</p>
                                <p className="font-light text-sm text-gray-400" >987 Ventas</p></div>
                        </div><div className="flex gap-2 items-center">
                            <img src="/o_1.webp" alt="nombre del producto" className="size-15 border border-[#C9A84C]/70 rounded-lg object-cover my-2" />
                            <div>
                                <p className="text-[#C9A84C]">Colgante Redondo</p>
                                <p className="text-sm">10€</p>
                                <p className="font-light text-sm text-gray-400" >987 Ventas</p></div>
                        </div>
                    </div>
                </div>

                {/* Acciones rápidas */}
                <div className="w-96 border border-[#C9A84C]/70 rounded-lg my-4 p-2 gap-2 font-semibold">
                    <p className="flex items-center gap-2"><SiVelocity className="text-[#C9A84C]" />Acciones rápidas</p>
                    <section className="grid grid-cols-1 sm:grid-cols-2 justify-center gap-2 font-normal text-[#C9A84C]">
                        <div className="border border-[#C9A84C]/70 rounded-lg p-1 my-2 hover:bg-[#C9A84C] hover:shadow-[#C9A84C] hover:font-semibold hover:text-black hover:scale-105 transition-all duration-500 cursor-pointer" >
                            <button><a className="flex items-center gap-2" href="/admin/products" target="_blank"><FaBox />Añadir Producto</a></button>
                        </div>
                        <div className="border border-[#C9A84C]/70 rounded-lg p-1 my-2 hover:bg-[#C9A84C] hover:font-semibold hover:text-black hover:scale-105 transition-all duration-500 cursor-pointer" >
                            <button><a className="flex items-center gap-2" href="/admin/users" target="_blank"><FaUsers />Ver Usuario</a></button>
                        </div>
                        <div className="border border-[#C9A84C]/70 rounded-lg p-1 my-2 hover:bg-[#C9A84C] hover:font-semibold hover:text-black hover:scale-105 transition-all duration-500 cursor-pointer" >
                            <button><a className="flex items-center gap-2" href="/admin/orders" target="_blank"><FaCartPlus />Gestionar Pedidos</a></button>
                        </div>
                        <div className="border border-[#C9A84C]/70 rounded-lg p-1 my-2 hover:bg-[#C9A84C] hover:font-semibold hover:text-black hover:scale-105 transition-all duration-500 cursor-pointer" >
                            <button><a className="flex items-center gap-2" href="/admin/settings" target="_blank"><FaCog />Configurar Tienda</a></button>
                        </div>
                    </section>
                </div>
            </div >
        </>
    );
};