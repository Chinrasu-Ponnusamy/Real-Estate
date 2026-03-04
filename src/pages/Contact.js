import about from "./images/carousel-1.jpg";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import pro from"./images/property-3.jpg";
import pro1 from"./images/property-1.jpg";
import pro2 from"./images/property-2.jpg";
import pro3 from"./images/property-4.jpg";
import pro4 from"./images/property-5.jpg";
import pro5 from"./images/property-6.jpg";
const Contact = () => {
  return (
     <>
    <div className="container shadow-lg bg-body rounded">
   
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-lg-6 col-12 text-center text-lg-start mb-4 mb-lg-0 px-5">
          <h1 className="fw-bold"> Contact</h1>
          <p className="fs-5"><span className="text-success ">HOME</span> / <span className="text-success ">PAGES</span> / CONTACT</p>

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
             {/* Contact Info Boxes */}
             <div className="text-center pt-3">
            <h1 className="fw-bold pb-3">Contact</h1>
              <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd <br></br>vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
          </div>
      <div className="row mb-4 g-4 mt-5">
        <div className="col-md-4">
          <div className="info-box d-flex align-items-center">
            <i className="bi bi-geo-alt-fill icon"></i>
            <span>123 Street, New York, USA</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="info-box d-flex align-items-center">
            <i className="bi bi-envelope-fill icon"></i>
            <span>info@example.com</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="info-box d-flex align-items-center">
            <i className="bi bi-telephone-fill icon"></i>
            <span>+012 345 6789</span>
          </div>
        </div>
      </div>

     
      <div className="row g-4">
        
       
        <div className="col-lg-6">
          <iframe
            title="New York Map"
            className="w-100 rounded"
            height="450"
            src="https://www.google.com/maps?q=New%20York&output=embed"
            loading="lazy"
          ></iframe>
        </div>

       
        <div className="col-lg-6">
          <form>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control p-3"
                  placeholder="Your Name"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control p-3"
                  placeholder="Your Email"
                />
              </div>

              <div className="col-12">
                <input
                  type="text"
                  className="form-control p-3"
                  placeholder="Subject"
                />
              </div>

              <div className="col-12">
                <textarea
                  className="form-control p-3"
                  rows="6"
                  placeholder="Message"
                ></textarea>
              </div>

              <div className="col-12">
                <button className="btn btn-success w-100 p-3">
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>

      
      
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
                  <img src={pro} alt="gallery" className="img-fluid rounded"/>
                  <img src={pro1} alt="gallery"className="img-fluid rounded"/>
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

export default Contact  ;