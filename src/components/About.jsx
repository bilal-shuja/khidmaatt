import React from 'react'

const About = () => {
  return (
    <>
  <div className="container-fluid page-header py-5">
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4 animated slideInDown">About</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0 animated slideInDown">
          <li className="breadcrumb-item"><a href="#">Home</a></li>
          <li className="breadcrumb-item"><a href="#">Pages</a></li>
          <li className="breadcrumb-item text-white" aria-current="page">About</li>
        </ol>
      </nav>
    </div>
  </div>
  {/* <div className="container-fluid py-5">
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-lg-6 col-md-12 wow fadeInUp" data-wow-delay=".3s">
          <div className="about-img">
            <div className="rotate-left bg-dark" />
            <div className="rotate-right bg-dark" />
            <img src="img/about-img.jpg" className="img-fluid h-100" alt="img" />
            <div className="bg-white experiences">
              <h1 className="display-3">20</h1>
              <h6 className="fw-bold">Years Of Experiences</h6>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12 wow fadeInUp" data-wow-delay=".6s">
          <div className="about-item overflow-hidden">
            <h5 className="mb-2 px-3 py-1 text-dark rounded-pill d-inline-block border border-2 border-primary">About PestKit</h5>
            <h1 className="display-5 mb-2">World Best Pest Control Services Since 2008</h1>
            <p className="fs-5" style={{textAlign: 'justify'}}>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiu smod tempor incididunt ut labore dolore magna aliqua.Quis ipsum suspen disse ultrices gravida Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>
            <div className="row">
              <div className="col-3">
                <div className="text-center">
                  <div className="p-4 bg-dark rounded d-flex" style={{alignItems: 'center', justifyContent: 'center'}}>
                    <i className="fas fa-city fa-4x text-primary" />
                  </div>
                  <div className="my-2">
                    <h5>Building</h5>
                    <h5>Cleaning</h5>
                  </div>
                </div>
              </div>
              <div className="col-3">
                <div className="text-center">
                  <div className="p-4 bg-dark rounded d-flex" style={{alignItems: 'center', justifyContent: 'center'}}>
                    <i className="fas fa-school fa-4x text-primary" />
                  </div>
                  <div className="my-2">
                    <h5>Education</h5>
                    <h5>center</h5>
                  </div>
                </div>
              </div>
              <div className="col-3">
                <div className="text-center">
                  <div className="p-4 bg-dark rounded d-flex" style={{alignItems: 'center', justifyContent: 'center'}}>
                    <i className="fas fa-warehouse fa-4x text-primary" />
                  </div>
                  <div className="my-2">
                    <h5>Warehouse</h5>
                    <h5>Cleaning</h5>
                  </div>
                </div>
              </div>
              <div className="col-3">
                <div className="text-center">
                  <div className="p-4 bg-dark rounded d-flex" style={{alignItems: 'center', justifyContent: 'center'}}>
                    <i className="fas fa-hospital fa-4x text-primary" />
                  </div>
                  <div className="my-2">
                    <h5>Hospital</h5>
                    <h5>Cleaning</h5>
                  </div>
                </div>
              </div>
            </div>
            <button type="button" className="btn btn-primary border-0 rounded-pill px-4 py-3 mt-5">Find Services</button>
          </div>
        </div>
      </div>
    </div>
  </div> */}

     <section className="about-us-section">
      <div className="container">
        {/* Header Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <div className="about-header">
              <span className="about-badge">About Khidmaatt</span>
              <h2 className="about-title">
                Trusted Repair Services Since <span className="highlight-text">1990s</span>
              </h2>
              <div className="title-underline"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="row">
          {/* Left Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="about-content">
              <div className="experience-badge">
                <span className="experience-number">30+</span>
                <span className="experience-text">Years of Excellence</span>
              </div>

              <p className="about-description">
                Khidmaatt is powered by MIGroup of companies with over 30 years of experience in repair services. Since
                the early 1990s, we've been proudly serving customers all across The UAE with reliable, efficient, and
                affordable repair solutions.
              </p>

              <p className="about-description">
                Our team of skilled and experienced technicians can handle a wide range of electronic devices, including
                A/C, laptops, tablets, fridges, TVs and many more. We understand how important your devices are, so we
                focus on fast turnaround times without compromising on quality.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6">
            <div className="about-features">
              <div className="">
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="fas fa-tools"></i>
                  </div>
                  <h4>Expert Technicians</h4>
                  <p>Skilled professionals with decades of experience</p>
                </div>

                <div className="feature-item mt-2">
                  <div className="feature-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <h4>Fast Turnaround</h4>
                  <p>Quick repairs without compromising quality</p>
                </div>

                <div className="feature-item mt-2">
                  <div className="feature-icon">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <h4>Trusted Service</h4>
                  <p>Built reputation for reliability across UAE</p>
                </div>

                <div className="feature-item mt-2">
                  <div className="feature-icon">
                    <i className="fas fa-star"></i>
                  </div>
                  <h4>Quality Assured</h4>
                  <p>Professional approach to every repair job</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="about-bottom">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <p className="bottom-text">
                    Over the years, Khidmaatt has built a strong reputation for trustworthy service, on-time delivery,
                    and customer satisfaction. Whether it's a quick fix or a more complex repair, we approach every job
                    with care and professionalism. With a commitment to excellence and decades of proven experience, we
                    continue to be a trusted name in repairs and maintenance across UAE.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <div className="cta-section">
                    <button className="cta-button">
                      Get Service Now
                      <i className="fas fa-arrow-right ms-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  )
}

export default About