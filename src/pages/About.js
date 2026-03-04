
import about from "./images/carousel-1.jpg";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import pro from"./images/property-3.jpg";
import pro1 from"./images/property-1.jpg";
import pro2 from"./images/property-2.jpg";
import pro3 from"./images/property-4.jpg";
import pro4 from"./images/property-5.jpg";
import pro5 from"./images/property-6.jpg";
import call from"./images/call-to-action.jpg";
import team1 from"./images/team-1.jpg";
import team2 from"./images/team-2.jpg";
import team3 from"./images/team-3.jpg";
import team4 from"./images/team-4.jpg";

const About= () => {
  return(
    <>
    <div className="container shadow-lg bg-body rounded">
    {/* Hero Section */}
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-lg-6 col-12 text-center text-lg-start mb-4 mb-lg-0 px-5">
          <h1 className="fw-bold">About Us</h1>
          <p className="fs-5"><span className="text-success ">HOME</span> / <span className="text-success ">PAGES</span> / ABOUT</p>

        </div>

        {/* Right Images */}
        <div className="col-lg-6 col-12 text-center">
          <img src={about} alt="Home 1"className="img-fluid rounded mb-3"/>
        </div>

      </div>
      {/* Search Section */}
      <div className="row g-3 bg-success p-4 rounded mt-4">

        <div className="col-lg-3 col-md-6 col-12">
          <input
            type="text"
            className="form-control"
            placeholder="Search Keyword"
          />
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <select className="form-select" defaultValue="">
            <option value="" disabled>Property Type</option>
            <option value="1">Property Type-1</option>
            <option value="2">Property Type-2</option>
            <option value="3">Property Type-3</option>
          </select>
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <select className="form-select" defaultValue="">
            <option value="" disabled>Location</option>
            <option value="1">Location-1</option>
            <option value="2">Location-2</option>
            <option value="3">Location-3</option>
          </select>
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <button className="btn btn-primary w-100">
            Search
          </button>
        </div>

      </div>
      <>
      <div className="row g-0 bg-body-secondary position-relative">
            <div className="col-md-6 mb-md-0 p-md-4">
              <img src={pro} className="w-100" alt="..."/>
            </div>
              <div className="col-md-6 p-4 ps-md-0">
                    < h1 className="mt-0 pb-3">#1 Place To Find The Perfect Property</h1>
                <p>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>
                <ul>
                  <li className="pb-2">Tempor erat elitr rebum at clita</li>
                  <li  className="pb-2">Aliqu diam amet diam et eos</li>
                  <li  className="pb-2">Clita duo justo magna dolore erat amet</li>
                </ul>
                <a href="#" className="stretched-link btn btn-primary px-4  ">Go somewhere</a>
              </div>
       </div>
      </>
      {/* Contact  */}
      <>
      <div className="row g-0 bg-body-secondary position-relative mt-5">
            <div className="col-md-6 mb-md-0 p-md-4">
              <img src={call} className="w-100" alt="..."/>
            </div>
              <div className="col-md-6 p-4 ps-md-0 pt-5">
                    < h1 className="mt-0 pb-3 pt-5">Contact With Our Certified <br></br> Agent</h1>
                <p>Eirmod sed ipsum dolor sit rebum magna erat. Tempor lorem kasd vero ipsum sit sit diam justo sed vero dolor duo.</p>
                <div className="d-flex justify-content-center mt-5 gap-5">
                <button className="Browse-1 btn btn-success"><i className="fa-solid fa-phone"  style={{ color: "rgb(38, 179, 38)" }}></i>Make A Call </button>
                <button className="Browse-1 btn btn-secondary"><i className="fa-solid fa-calendar-days"style={{ color: "rgb(38, 179, 38)" }}></i> Get Appoinment</button>
              </div>
                
              </div>
       </div>
      </>
      {/* Property Agents */}
      <>
          <div className="text-center pt-3">
            <h1 className="fw-bold pb-3">Property Agents</h1>
              <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd <br></br>vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
          </div>
          <div>
            <div className="d-flex justify-content-center align-items-center Agents-1 ">
            <div className="card Agents">
                <img src={team1} className="card-img-top" alt="..."/>
                <div className="facebook">
                <i class="fa-brands fa-facebook"style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-instagram" style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-linkedin" style={{ color: "rgb(38, 179, 38)" }}></i>
                </div>
              <div className="card-body text-center">
                 <h5 className="card-title">Full Name</h5>
                  <p className="card-text">Designation</p>
                </div>
            </div>
            <div className="card Agents">
                <img src={team2} className="card-img-top" alt="..."/>
                <div className="facebook">
                <i class="fa-brands fa-facebook"style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-instagram" style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-linkedin" style={{ color: "rgb(38, 179, 38)" }}></i>
                </div>
              <div className="card-body text-center">
                 <h5 className="card-title">Full Name</h5>
                  <p className="card-text">Designation</p>
                </div>
            </div>
            <div className="card Agents">
                <img src={team3} className="card-img-top" alt="..."/>
                <div className="facebook">
                <i class="fa-brands fa-facebook"style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-instagram" style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-linkedin" style={{ color: "rgb(38, 179, 38)" }}></i>
                </div>
              <div className="card-body text-center">
                 <h5 className="card-title">Full Name</h5>
                  <p className="card-text">Designation</p>
                </div>
            </div>
            <div className="card Agents">
                <img src={team4} className="card-img-top" alt="..."/>
                <div className="facebook">
                <i class="fa-brands fa-facebook"style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-instagram" style={{ color: "rgb(38, 179, 38)" }}></i>
                <i class="fa-brands fa-linkedin" style={{ color: "rgb(38, 179, 38)" }}></i>
                </div>
              <div className="card-body text-center">
                 <h5 className="card-title">Full Name</h5>
                  <p className="card-text">Designation</p>
                </div>
            </div>
            </div>
          </div>
      </>
      
    {/* footer */}
    <footer className="footer text-light pt-5 mt-5">
      <div className="container">
        <div className="row g-5">

          {/* Get In Touch */}
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-4 fw-bold">Get In Touch</h4>
            <p><i className="bi bi-geo-alt-fill me-2"></i>123 Street, New York, USA</p>
            <p><i className="bi bi-telephone-fill me-2"></i>+012 345 67890</p>
            <p><i className="bi bi-envelope-fill me-2"></i>info@example.com</p>

            <div className="d-flex gap-2 mt-3">
              <a href="#" className="btn btn-outline-light btn-social">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-social">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-social">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-social">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-4 fw-bold">Quick Links</h4>
            <a className="footer-link" href="#">About Us</a>
            <a className="footer-link" href="#">Contact Us</a>
            <a className="footer-link" href="#">Our Services</a>
            <a className="footer-link" href="#">Privacy Policy</a>
            <a className="footer-link" href="#">Terms & Condition</a>
          </div>

          {/* Photo Gallery */}
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-4 fw-bold">Photo Gallery</h4>
            <div className="row g-2">
  
                <div className="col-4">
                  <img
                    src={pro}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                  <img
                    src={pro1}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                </div>
                <div className="col-4">
                  <img
                    src={pro2}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                  <img
                    src={pro3}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                </div>
                <div className="col-4">
                  <img
                    src={pro4}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                  <img
                    src={pro5}
                    alt="gallery"
                    className="img-fluid rounded"
                  />
                </div>
        
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-4 fw-bold">Newsletter</h4>
            <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>

            <div className="position-relative">
              <input
                type="email"
                className="form-control bg-transparent text-light"
                placeholder="Your email"
              />
              <button className="btn btn-success position-absolute top-0 end-0  ">
                SignUp
              </button>
            </div>
          </div>

        </div>

        <hr className="my-4 text-secondary" />

        {/* Bottom Section */}
        <div className="d-flex justify-content-between flex-wrap pb-3">
          <p className="mb-0">
            © <span className="fw-bold">Your Site Name</span>, All Right Reserved.
            Designed By <span className="text-info">HTML Codex</span>
          </p>

          <div>
            <a href="#" className="text-light me-3">Home</a>
            <a href="#" className="text-light me-3">Cookies</a>
            <a href="#" className="text-light me-3">Help</a>
            <a href="#" className="text-light">FAQs</a>
          </div>
        </div>

      </div>
    </footer>
  
    </div>
  </>
  )
};

export default About;