// components/layout/Footer.tsx

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:justify-between">

        {/* Marca */}
        <section>
          <h2 className="text-2xl font-bold">Ecommerce</h2>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Encontrá productos de tecnología, indumentaria y accesorios
            con la mejor calidad y precio.
          </p>
        </section>

        {/* Navegación */}
        <section>
          <h3 className="mb-3 font-semibold">Navegación</h3>

          <nav className="flex flex-col gap-2 text-sm">
            <Link to="/" className="hover:text-white">
              Inicio
            </Link>

            <Link to="/categoria/tecnología" className="hover:text-white">
              Tecnología
            </Link>

            <Link to="/categoria/indumentaria" className="hover:text-white">
              Indumentaria
            </Link>

            <Link to="/categoria/accesorios" className="hover:text-white">
              Accesorios
            </Link>
          </nav>
        </section>

        {/* Contacto */}
        <section>
          <h3 className="mb-3 font-semibold">Contacto</h3>

          <div className="flex flex-col gap-2 text-sm text-slate-400">
            <p>📧 francomartintello@gmail.com</p>
            <p>📞 +54 9 261 123-4567</p>
            <p>Mendoza, Argentina</p>
          </div>
        </section>

      </div>

      <div className="border-t border-slate-700 py-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Ecommerce. Todos los derechos reservados.
      </div>
    </footer>
  );
}