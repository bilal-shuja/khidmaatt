import { Wrench, Clock, Truck, Shield, Star, CheckCircle } from "lucide-react";
import Header from "./Header/Header";
const Home = () => {
  return (
    <>
    <Header/>
      <div className="container-fluid ">
        <div className="container">
          <div className="row gy-3">
            <div className="col-lg-4">
              <div className="card service_rating_card p-4">
                <div className="d-flex justify-content-center p-3">
                  <i className="fa fa-people-group text-primary display-6 border border-danger rounded-circle p-2"></i>
                </div>
                <h6 className="card-title text-muted text-center text-wrap">
                  More than 1.5+ million satisfied customers
                </h6>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card service_rating_card p-4">
                <div className="d-flex justify-content-center p-3">
                  <i className="fa-regular fa-star text-primary display-6 border border-danger rounded-circle p-2"></i>
                </div>
                <h6 className="card-title text-muted text-center">
                  4.9 - Service Ratings
                </h6>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card service_rating_card p-4">
                <div className="d-flex justify-content-center p-3">
                  <i className="fa-regular fa-briefcase text-primary display-6 border border-danger rounded-circle p-2"></i>
                </div>
                <h6 className="card-title text-muted text-center">
                  20+ years of experince
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Get In Touch Start */}
      <div className="container-fluid py-3 wow fadeInUp" data-wow-delay=".3s">
        <div className="container ">
          <div className="bg-light px-4 py-5 rounded">
            <div className="text-center">
              <h1 className="display-5 mb-5">Find Your Control Services</h1>
            </div>
            <form className="text-center mb-4" action="#">
              <div className="row g-4">
                <div className="col-xl-10 col-lg-12">
                  <div className="row g-4">
                    <div className="col-md-6 col-xl-3">
                      <select className="form-select p-3 border-0">
                        <option value="Type Of Service" className>
                          Type Of Service
                        </option>
                        <option value="Pest Control-2">Pest Control-2</option>
                        <option value="Pest Control-3">Pest Control-3</option>
                        <option value="Pest Control-4">Pest Control-4</option>
                        <option value="Pest Control-5">Pest Control-5</option>
                      </select>
                    </div>
                    <div className="col-md-6 col-xl-3">
                      <input
                        type="text"
                        className="form-control p-3 border-0"
                        placeholder="Name"
                      />
                    </div>
                    <div className="col-md-6 col-xl-3">
                      <input
                        type="text"
                        className="form-control p-3 border-0"
                        placeholder="Phone"
                      />
                    </div>
                    <div className="col-md-6 col-xl-3">
                      <input
                        type="email"
                        className="form-control p-3 border-0"
                        placeholder="Email"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-xl-2 col-lg-12">
                  <input
                    type="button"
                    className="btn btn-primary w-100 p-3 border-0 text-white"
                    defaultValue="GET STARTED"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Get In Touch End */}

      {/* About Start */}

      <div className="container-fluid">
        <div className="container py-5">
          <div className="row g-5">
            <div
              className="col-lg-6 col-md-12 wow fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="about-img">
                <div className="rotate-right bg-dark" />
                <picture>

                 <img
                  src="assets/img/tech-support.jpg"
                  className="img-fluid"
                  alt="img"
                />
                </picture>
               
                <div className=" experiences" style={{ 
                   backgroundColor:"#f22424"
                   }}>
                    <h1 className="display-3 text-white">30+</h1>
                    <h6 className="fw-bold text-white">Years Of Experiences</h6>
                  </div>
              </div>
            </div>
            <div
              className="col-lg-6 col-md-12 wow fadeInUp"
              data-wow-delay=".6s"
            >
              <div className="about-item overflow-hidden">
                <h5 className="mb-2 px-3 py-1 text-dark rounded-pill d-inline-block border border-2 border-primary">
                  About Khidmaattt
                </h5>
                <h1 className="display-6 mb-2">
                  Khidmaattt is powered by MIGroup of companies, Since the early 1990s
                </h1>
                <p className="fs-5">
                Khidmaatt is powered by MIGroup of companies with over 30 years of experience in repair services. Since the early 1990s, we’ve been proudly serving customers all across The UAE with reliable, efficient, and affordable repair solutions.
                </p>
                <div className="row ">
                  <div className="col-lg-3 col-sm-6">
                    <div className="text-center">
                      <div
                        className="p-4  rounded d-flex"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor:"#f22424"
                        }}
                      >
                        <i className="fas fa-city fa-4x text-white" />
                      </div>
                      <div className="my-2">
                        <h6 className="text-sm">Mobile & IT Repairs</h6>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="text-center">
                      <div
                        className="p-4 rounded d-flex"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                           backgroundColor:"#f22424"

                        }}
                      >
                        <i className="fas fa-school fa-4x text-white" />
                      </div>
                      <div className="my-2">
                        <h6>Refrigerator </h6>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="text-center">
                      <div
                        className="p-4  rounded d-flex"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                           backgroundColor:"#f22424"

                        }}
                      >
                        <i className="fas fa-warehouse fa-4x text-white" />
                      </div>
                      <div className="my-2">
                        <h6>TV & Home Appliance Installation </h6>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="text-center">
                      <div
                        className="p-4  rounded d-flex"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor:"#f22424"

                        }}
                      >
                        <i className="fas fa-hospital fa-4x text-white" />
                      </div>
                      <div className="my-2">
                        <h6>Air conditioners</h6>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary text-white col-12 col-lg-6 border-0 rounded-pill px-4 py-3 mt-5"
                >
                  Find Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div className="container py-5">
          <div className="row g-5">
            <h2 className="display-5 text-center">Why Choose Us ?</h2>

            <span className="p-0 m-0 text-center" style={{ fontSize: "15px" }}>
              Choose <b className="badge bg-danger fs-6">Khidmaatt</b> for
              expert electronic repairs backed by over <b> - 30 years -</b> of
              experience and trusted service across the <b>UAE</b> . Our skilled
              technicians handle a wide range of devices, including smartphones,
              laptops, tablets, and more home appliances using high-quality
              parts and proven repair methods. We offer fast and reliable
              service with a strong focus on customer satisfaction.
            </span>
            <div className="w-50 mx-auto p-0 m-0">
              <hr />
            </div>
          </div>

       <div className="row">
      <div className="col-lg-6">
        <div className="elegant-card">
          <div className="card-gradient-bg"></div>
          <div className="card-content">
            {/* Header Section */}
            <div className="header-section">
              <div className="icon-wrapper">
                <Wrench className="main-icon" />
              </div>
              <h1 className="main-title">
                Reliable & Hassle-Free
                <span className="title-highlight"> Repair Services</span>
                <span className="location-text"> in the UAE</span>
              </h1>
            </div>
            {/* Features Grid */}
            <div className="features-grid">
              <div className="feature-item">
                <Clock className="feature-icon" />
                <span className="feature-text">Walk-in Support</span>
              </div>
              <div className="feature-item">
                <CheckCircle className="feature-icon" />
                <span className="feature-text">On-time Repairs</span>
              </div>
              <div className="feature-item">
                <Truck className="feature-icon" />
                <span className="feature-text">Pickup & Delivery</span>
              </div>
            </div>
            {/* Services Section */}
            <div className="services-section">
              <p className="services-intro">
                Whether it's <span className="service-highlight">screen replacements</span>,
                <span className="service-highlight"> battery changes</span>,
                <span className="service-highlight"> software fixes</span>, or
                <span className="service-highlight"> data recovery</span> — we ensure every job is done right the first
                time.
              </p>
            </div>
            {/* Trust Section */}
            <div className="trust-section">
              <div className="trust-badges">
                <div className="trust-badge">
                  <Shield className="trust-icon" />
                  <span>Honest Pricing</span>
                </div>
                <div className="trust-badge">
                  <Star className="trust-icon" />
                  <span>Professional Care</span>
                </div>
                <div className="trust-badge">
                  <CheckCircle className="trust-icon" />
                  <span>Dependable Results</span>
                </div>
              </div>
              <div className="brand-section">
                <span className="brand-name">Khidmaatt</span>
                <span className="brand-tagline">Your trusted repair partner across the UAE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-6 images-container">
        <div className="images-wrapper">
          <img
            src="assets/img/whyChooseTwo.jpg"
            alt="Professional repair service"
            className="img-fluid rounded rounded-4 front-image"
          />
          <img
            src="assets/img/tvrepair.png"
            alt="TV repair service"
            className="img-fluid rounded rounded-4 back-image"
          />
        </div>
      </div>
    </div>

          {/* <div className="row">
            <div className="col-lg-6">
              <div className="elegant-card">
                <div className="card-gradient-bg"></div>
                <div className="card-content">
                  <div className="header-section">
                    <div className="icon-wrapper">
                      <Wrench className="main-icon" />
                    </div>
                    <h1 className="main-title">
                      Reliable & Hassle-Free
                      <span className="title-highlight"> Repair Services</span>
                      <span className="location-text"> in the UAE</span>
                    </h1>
                  </div>

                  <div className="features-grid">
                    <div className="feature-item">
                      <Clock className="feature-icon fs-6" />
                      <span className="feature-text">Walk-in Support</span>
                    </div>
                    <div className="feature-item">
                      <CheckCircle className="feature-icon" />
                      <span className="feature-text">On-time Repairs</span>
                    </div>
                    <div className="feature-item">
                      <Truck className="feature-icon" />
                      <span className="feature-text">Pickup & Delivery</span>
                    </div>
                  </div>

                  <div className="services-section">
                    <p className="services-intro">
                      Whether it's{" "}
                      <span className="service-highlight">
                        screen replacements
                      </span>
                      ,
                      <span className="service-highlight">
                        {" "}
                        battery changes
                      </span>
                      ,
                      <span className="service-highlight"> software fixes</span>
                      , or
                      <span className="service-highlight">
                        {" "}
                        data recovery
                      </span>{" "}
                      — we ensure every job is done right the first time.
                    </p>
                  </div>

                  <div className="trust-section">
                    <div className="trust-badges">
                      <div className="trust-badge">
                        <Shield className="trust-icon" />
                        <span>Honest Pricing</span>
                      </div>
                      <div className="trust-badge">
                        <Star className="trust-icon" />
                        <span>Professional Care</span>
                      </div>
                      <div className="trust-badge">
                        <CheckCircle className="trust-icon" />
                        <span>Dependable Results</span>
                      </div>
                    </div>
                    <div className="brand-section">
                      <span className="brand-name">Khidmaatt</span>
                      <span className="brand-tagline">
                        Your trusted repair partner across the UAE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 position-relative">
              <img
                src="assets/img/tvrepair.png"
                alt=""
                className="img-fluid rounded rounded-4 position-absolute"
                style={{
                  height: "80%",
                  width: "20em",
                  top: "10em",
                  left: "15em",
                  zIndex: 1,
                  opacity: 0.95,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  transition: "all 0.3s ease",
                }}
              />

              <img
                src="assets/img/whyChooseTwo.jpg"
                alt=""
                className="img-fluid rounded rounded-4"
                style={{
                  height: "70%",
                  width: "19em",
                  top: "0em",
                  left: "0em",
                  zIndex: 2,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                  transition: "all 0.3s ease",
                }}
              />
            </div>
          </div> */}
        </div>
      </div>

      {/* About End */}
      {/* Services Start */}
      <div className="container-fluid services ">
        <div className="container text-center py-2">
          <div className="text-center mb-5 wow fadeInUp" data-wow-delay=".3s">
            <h5 className="mb-2 px-3 py-1 text-dark rounded-pill d-inline-block border border-2 border-primary">
              Our Services
            </h5>
            <h1 className="display-5">Common Control Services</h1>
          </div>
          <div className="row g-5">
            <div
              className="col-xxl-3 col-lg-6 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="bg-light rounded p-5 services-item">
                <div
                  className="d-flex"
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <div className="mb-4 rounded-circle services-inner-icon">
                    <i className="fa fa-tablet fa-3x text-primary" />
                  </div>
                </div>
                <h4> A/C</h4>
                <p className="fs-5">
                  Lorem ipsum dolor sit amet consectetur adipisc elit sed.
                </p>
                <button
                  type="button"
                  className="btn btn-primary text-white border-0 rounded-pill px-4 py-3"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div
              className="col-xxl-3 col-lg-6 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay=".5s"
            >
              <div className="bg-light rounded p-5 services-item">
                <div
                  className="d-flex"
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <div className="mb-4 rounded-circle services-inner-icon">
                    <i className="fa fa-tablet fa-3x text-primary" />
                  </div>
                </div>
                <h4 className="text-center">Laptops / Tablets</h4>
                <p className="text-center fs-5">
                  Lorem ipsum dolor sit amet consectetur adipisc elit sed.
                </p>
                <button
                  type="button"
                  className="btn btn-primary text-white border-0 rounded-pill px-4 py-3"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div
              className="col-xxl-3 col-lg-6 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay=".7s"
            >
              <div className="bg-light rounded p-5 services-item">
                <div
                  className="d-flex"
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <div className="mb-4 rounded-circle services-inner-icon">
                    <i className="fa fa-tablet fa-3x text-primary" />
                  </div>
                </div>
                <h4 className="text-center">Fridges</h4>
                <p className="text-center fs-5">
                  Lorem ipsum dolor sit amet consectetur adipisc elit sed.
                </p>
                <button
                  type="button"
                  className="btn btn-primary text-white border-0 rounded-pill px-4 py-3"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div
              className="col-xxl-3 col-lg-6 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay=".9s"
            >
              <div className="bg-light rounded p-5 services-item">
                <div
                  className="d-flex"
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <div className="mb-4 rounded-circle services-inner-icon">
                    <i className="fa fa-tablet fa-3x text-primary" />
                  </div>
                </div>
                <h4 className="text-center">TV's</h4>
                <p className="text-center fs-5">
                  Lorem ipsum dolor sit amet consectetur adipisc elit sed.
                </p>
                <button
                  type="button"
                  className="btn btn-primary text-white border-0 rounded-pill px-4 py-3"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary text-white border-0 rounded-pill px-4 py-3 mt-4 wow fadeInUp"
            data-wow-delay=".3s"
          >
            More Services
          </button>
        </div>
      </div>
      {/* Services End */}

    
      <div className="container-fluid fadeInUp w-100" data-wow-delay=".3s">
        <div className="row">
          <div className="card col-lg-12 shadow-sm p-3">
            <h2 className="text-center">
              Locate Us <i className="fa fa-location"></i>
            </h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10500.303415868411!2d55.391942596804796!3d25.319510719752145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f59b11ef23ea7%3A0xd107458ed61080b7!2sDIGITAL%20IDEA%20TR.LLC!5e1!3m2!1sen!2s!4v1752421374201!5m2!1sen!2s"
              width="100%"
              height={450}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="location"
            />
          </div>
        </div>
      </div>

    </>
  );
};

export default Home;
