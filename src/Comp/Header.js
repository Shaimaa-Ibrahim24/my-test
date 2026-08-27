
import { Link } from "react-router-dom"
import { NavLink } from "react-router-dom"

function Header() {
  return (
    <header className="hide-when-mobile">
    <h1>
        <Link to="/">
         Courses 4 Arab
        </Link>
       
        </h1>
    <ul className="flex">
      <li className="main-list">
        <NavLink className="main-link" to="/html">
         
          HTML
        </NavLink>
      
      </li>
      <li className="main-list">
        <NavLink className="main-link" to="/css">
         
          CSS
        </NavLink>
       
      </li>
      <li className="main-list">
        <NavLink className="main-link" to="/javascript">
         
          JavaScript
        </NavLink>
        
      </li>
    </ul>
  </header>
  )
}

export default Header