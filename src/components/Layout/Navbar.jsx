import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
       {/* Topbar Start */}
      <div className="container-fluid topbar-top bg-primary">
        <div className="container">
          <div className="d-flex justify-content-between topbar py-2">
        <div className="d-flex align-items-center flex-shrink-0 topbar-info">
          <a href="#" className="me-4 text-white"><i className="fas fa-map-marker-alt me-2 text-white" /> Industrial Area 6 - Sharjah - United Arab Emirates</a>
          <a href="#" className="me-4 text-white"><i className="fas fa-phone-alt me-2 text-white" />050-595-9992</a>
          <a href="#" className="text-white"><i className="fas fa-envelope me-2 text-white" />info@example.com</a>
        </div>
        <div className="text-end pe-4 me-4 border-end border-dark search-btn">
          <div className="search-form d-none">
            <form method="post" action="index.html">
              <div className="form-group">
                <div className="d-flex">
                  <input type="search" className="form-control border-0 rounded-pill" name="search-input"  placeholder="Search Here" required />
                  <button type="submit" value="Search Now!" className="btn"><i className="fa fa-search text-dark" /></button>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-center topbar-icon">
          <a href="#" className="me-4"><i className="fab fa-facebook-f text-white" /></a>
          <a href="#" className="me-4"><i className="fab fa-twitter text-white" /></a>
          <a href="#" className="me-4"><i className="fab fa-instagram text-white" /></a>
          <a href="#" className><i className="fab fa-linkedin-in text-white" /></a>
        </div>
      </div>
        </div>
      </div>
      {/* Topbar End */}
      {/* Navbar Start */}
      <div className="container-fluid bg-white">
        <div className="container">
          <nav className="navbar navbar-dark navbar-expand-lg py-lg-0">
            <a href="/" className="navbar-brand">
              {/* <h1 className="text-primary mb-0 display-7">
                <span className="text-dark">Services</span>&nbsp;
                <i className="fa-brands fa-squarespace" />
              </h1> */}
              <img
                src="assets/img/khidmaatt logo.png"
                className="img-fluid"
                alt="Second slide"
                style={{ width: "8em" }}
              />
            </a>
            <button
              className="navbar-toggler bg-primary"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="fa fa-bars text-dark" />
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav ms-auto">
                <a href="index.html" className="nav-item nav-link active me-4">
                  Installations
                </a>
                <a href="service.html" className="nav-item nav-link me-4">
                  Repairing
                </a>
                <Link to="/About" className="nav-item nav-link me-4 active">
                  About
                </Link>

                {/* <a href="project.html" className="nav-item nav-link">
                  Projects
                </a> */}
                {/* <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Pages
                  </a>
                  <div className="dropdown-menu m-0 bg-primary">
                    <a href="price.html" className="dropdown-item">
                      Pricing Plan
                    </a>
                    <a href="blog.html" className="dropdown-item">
                      Blog Post
                    </a>
                    <a href="team.html" className="dropdown-item">
                      Team Members
                    </a>
                    <a href="testimonial.html" className="dropdown-item">
                      Testimonial
                    </a>
                    <a href="404.html" className="dropdown-item">
                      404 Page
                    </a>
                  </div>
                </div> */}
                <Link to="/ContactUs" className="nav-item nav-link me-5">
                  Contact
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
      {/* Navbar End */}
    </>
  );
};

export default Navbar;
