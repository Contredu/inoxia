
import { FaHome, FaCartPlus, FaBox, FaUsers, FaChartLine, FaTags, FaCog, FaShieldAlt, FaLifeRing } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";



export const AdminSidebar = () => {
    return (
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-neutral-900 p-6 lg:block">
            <div>
                <img src={"../inoxia_metalico.webp"} />
            </div>

            <section className="mt-4">
                <ul>
                    <a href="/admin"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaHome />Dasboard</li></a>
                    <a href="/admin/orders"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaCartPlus />Pedidos</li></a>
                    <a href="/admin/products"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaBox />Productos</li></a>
                    <a href="/admin/users"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaUsers />Usuarios</li></a>
                    <a href="/admin/analytics"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaChartLine />Estadísticas</li></a>
                    <a href="/admin/coupons"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaTags />Cupones y Promociones</li></a>
                    <a href="/admin/settings"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaCog />Configuración</li></a>
                    <a href="/admin/security"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaShieldAlt />Seguridad</li></a>
                    <a href="/admin/support"><li className="flex items-center gap-4 py-2 hover:bg-[#C9A84C]/70 pl-6 hover:text-black"><FaLifeRing />Soporte</li></a>
                </ul>
            </section>
            {/* boton de cerrar sesión */}
            <div className="m-4 p-2 rounded-lg bg-[#C9A84C]/70 hover:text-black hover:bg-[#C9A84C] hover:scale-105 all-transition duration-300">
                <button className="flex w-full items-center justify-center gap-2" type="submit">Cerrar sesión<IoLogOut /></button>

            </div>
        </aside>
    );
};