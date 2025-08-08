import React from 'react'

const Footer = () => {
  return (
    <>
        {/* Footer Start */}
      <div
        className="container-fluid footer py-5 wow fadeIn"
        data-wow-delay=".3s"
      >
        <div className="container py-5">
          <div className="row g-4 footer-inner">
            <div className="col-lg-3 col-md-6">
              <div className="footer-item">
                <h4 className="text-white fw-bold mb-4">Khidmaatt.</h4>
                <p>
                  Khidmaatt is powered by MIGroup of companies with over 30
                  years of experience in repair services. Since the early 1990s,
                  we’ve been proudly serving customers all across The UAE with
                  reliable, efficient, and affordable repair solutions.
                </p>
                <p className="mb-0">
                  <a className href="#">
                    Khidmaatt{" "}
                  </a>{" "}
                  © All Right Reserved.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-item">
                <h4 className="text-white fw-bold mb-4">Usefull Link</h4>
                <div className="d-flex flex-column align-items-start">
                    <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Installations
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Repairing
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    About Us
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Contact Us
                  </a>
                
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-item">
                <h4 className="text-white fw-bold mb-4">Services Link</h4>
                <div className="d-flex flex-column align-items-start">
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Apartment Cleaning
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Office Cleaning
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Car Washing
                  </a>
                  <a className="btn btn-link ps-0" href>
                    <i className="fa fa-check me-2" />
                    Green Cleaning
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-item">
                <h4 className="text-white fw-bold mb-4">Contact Us</h4>
                <a
                  href
                  className="btn btn-link w-100 text-start ps-0 pb-3 border-bottom rounded-0"
                >
                  <i className="fa fa-map-marker-alt me-3" />
                  Industrial Area 6 - Industrial Area - Sharjah - United Arab
                  Emirates
                </a>
                <a
                  href
                  className="btn btn-link w-100 text-start ps-0 py-3 border-bottom rounded-0"
                >
                  <i className="fa fa-phone-alt me-3" />
                  050-595-9992
                </a>
                <a
                  href
                  className="btn btn-link w-100 text-start ps-0 py-3 border-bottom rounded-0"
                >
                  <i className="fa fa-envelope me-3" />
                  info@example.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}
      {/* Copyright Start */}
      <div className="container-fluid copyright bg-white py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-4 text-center text-md-start mb-3 mb-md-0">
              <a href="#d" className="text-primary mb-0 display-6">
                {/* <span className="text-white">Services</span>&nbsp;
                <i className="fa-brands fa-squarespace" /> */}
                <img
                  src="assets/img/khidmaatt logo.png"
                  className="img-fluid"
                  alt="Second slide"
                  style={{ width: "5em" }}
                />
              </a>
            </div>
            <div className="col-md-4 copyright-btn text-center text-md-start mb-3 mb-md-0 flex-shrink-0">
              <a
                className="btn btn-primary text-white rounded-circle me-3 copyright-icon"
                href
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="btn btn-primary text-white rounded-circle me-3 copyright-icon"
                href
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="btn btn-primary text-white rounded-circle me-3 copyright-icon"
                href
              >
                <i className="fab fa-youtube" />
              </a>
              <a
                className="btn btn-primary text-white rounded-circle me-3 copyright-icon"
                href
              >
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
            <div className="col-md-4 my-auto text-center text-md-end text-black">
              {/*/*** This template is free as long as you keep the below author’s credit link/attribution link/backlink. *** /*/}
              {/*/*** If you'd like to use the template without the below author’s credit link/attribution link/backlink, *** /*/}
              {/*/*** you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". *** /*/}
              Designed By{" "}
              <a className="border-bottom text-danger" href="x#">
                Alphanite Softs
              </a>
              <br />
              {/* Distributed By <a className="border-bottom" href="https://themewagon.com">ThemeWagon</a> */}
            </div>
          </div>
        </div>
      </div>
      {/* Copyright End */}
    </>
  )
}

export default Footer