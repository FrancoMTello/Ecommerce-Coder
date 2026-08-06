
import { NavLink } from 'react-router-dom'
import CartWidget from '../cart/cartWidget/CartWidget'


export default function Header() {
  return (
    <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
            <NavLink to="/" className="text-xl font-bold">Fast Market</NavLink>
            <nav className="flex flex-wrap items-center gap-4 font-semibold transition-colors duration-200 hover:text-slate-600">
                <NavLink to="/">Catálogo</NavLink>
                <NavLink to="/categoria/Calzado">Calzado</NavLink>
                <NavLink to="/categoria/Indumentaria">Indumentaria</NavLink>
                <NavLink to="/categoria/Tecnología">Tecnología</NavLink>
                <NavLink to="/categoria/Gaming">Gaming</NavLink>
                <NavLink to="/categoria/Accesorios">Accesorios</NavLink>
                <CartWidget />
                
            </nav>
        </div>
    </header>
  )
}
