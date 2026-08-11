import 'bootstrap/dist/css/bootstrap.min.css'
import { NavLink, Link } from 'react-router-dom'
import logo from '../Images/logo.png'
import TEXT from '../Texts/Text.jsx'

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ backgroundColor: '#7b7a7a2b' }}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            src={logo}
            alt="InnovAI Logo"
            width="90"
            height="90"
            className="d-inline-block align-middle me-2"
          />
        </Link>

        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav ms-auto me-2" dir="rtl">
            <li className="nav-item ms-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'text-white fw-semibold' : 'text-light'}`
                }
                to="/"
                end
              >
                {TEXT.header.home}
              </NavLink>
            </li>

            <li className="nav-item ms-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'text-white fw-semibold' : 'text-light'}`
                }
                to="/olympiad"
              >
                {TEXT.header.olympiad}
              </NavLink>
            </li>

            <li className="nav-item ms-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'text-white fw-semibold' : 'text-light'}`
                }
                to="/other-comps"
              >
                {TEXT.header.otherComps}
              </NavLink>
            </li>

            <li className="nav-item ms-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'text-white fw-semibold' : 'text-light'}`
                }
                to="/stem-rooms"
              >
                {TEXT.header.stemRooms}
              </NavLink>
            </li>

            <li className="nav-item ms-2">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'text-white fw-semibold' : 'text-light'}`
                }
                to="/stem-week"
              >
                {TEXT.header.stemWeek}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header
