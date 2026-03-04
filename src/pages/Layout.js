import { Outlet, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Layout.css";
import logo from "./images/icon-deal.png";

const Layout = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">

          {/* Logo */}
          <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
            <img src={logo} alt="Makaan Logo" width="40" className="me-2"/>Makaan
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center">

              <li className="nav-item">
                <Link className="nav-link active" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>

              {/* Property Dropdown */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Property
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/property-list">Property List</Link></li>
                  <li><Link className="dropdown-item" to="/property-type">Property Type</Link></li>
                  <li><Link className="dropdown-item" to="/property-agent">Property Agent</Link></li>
                </ul>
              </li>

              {/* Pages Dropdown */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Pages
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/testimonial">Testimonial</Link></li>
                  <li><Link className="dropdown-item" to="/404">404 Error</Link></li>
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>

            </ul>

            {/* Right Button */}
            <div className="d-grid d-lg-block">
              <button className="btn btn-success  px-4 w-100 w-lg-auto">
                Add Property
              </button>
            </div>

          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default Layout;