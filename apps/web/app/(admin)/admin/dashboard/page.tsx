import { FaCartPlus, FaBox, FaUsers, FaChartLine } from "react-icons/fa";

// Falta:
// -


export default function AdminDashboardPage() {
    return (
        <>
            <header>
                <h1 className="font-bold text-4xl text-[#C9A84C]">Panel de Administración</h1>
                <p>Gestiona tu tienda, revisa estadísticas y mantén todo bajo control.</p>
            </header>

            {/* Información Kpis */}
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
        </>
    );
};