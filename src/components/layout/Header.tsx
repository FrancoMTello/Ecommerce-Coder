
import { NavLink } from 'react-router-dom'
import CartWidget from '../cartWidget/CartWidget'


export default function Header() {
  return (
    <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
            <NavLink to="/" className="text-xl font-bold">Tienda Rapida</NavLink>
            <nav className="flex flex-wrap items-center gap-4">
                <NavLink to="/">Catalogo</NavLink>
                <NavLink to="/categoria/Calzado">Calzado</NavLink>
                <NavLink to="/categoria/Ropa">Ropa</NavLink>
                <NavLink to="/carrito">Carrito</NavLink>
                <NavLink to="/checkout">Checkout</NavLink>
                <NavLink to="/perfil">Perfil</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/registro">Registro</NavLink>
                <CartWidget />
                
            </nav>
        </div>
    </header>
  )
}
