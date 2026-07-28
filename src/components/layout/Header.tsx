
import { NavLink } from 'react-router-dom'


export default function Header() {
  return (
    <div>
        <div>
            <p>Tienda Rapida</p>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/perfil">Perfil</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/registro">Registro</NavLink>
                
            </nav>
        </div>
    </div>
  )
}
