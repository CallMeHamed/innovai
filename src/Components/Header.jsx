import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../Images/logo.png';
import TEXT from '../Texts/Text.jsx';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">

        <a className="navbar-brand" href="/">
          <img 
            src={logo} 
            alt="InnovAI Logo" 
            width="90" 
            height="90"
            className="d-inline-block align-middle me-2"
          />
        </a>

        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav ms-auto me-2" dir='rtl' >

            <li className="nav-item ms-2">
              <a className="nav-link text-light" href="/">{TEXT.header.home}</a>
            </li>

            <li className="nav-item ms-2">
              <a className="nav-link text-light" href="/services">{TEXT.header.olympiad}</a>
            </li>

            <li className="nav-item ms-2">
              <a className="nav-link text-light" href="/projects">{TEXT.header.otherComps}</a>
            </li>

            <li className="nav-item ms-2">
              <a className="nav-link text-light" href="/about">{TEXT.header.stemRooms}</a>
            </li>

            <li className="nav-item ms-2">
              <a className="nav-link text-light" href="/contact">{TEXT.header.stemWeek}</a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;