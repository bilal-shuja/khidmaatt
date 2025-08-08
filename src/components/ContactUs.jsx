import { useState } from "react"

const ContactUs = () => {
     const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Thank you for your message! We'll get back to you soon.")
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      })
    }, 2000)
  }
  return (
    <>
       <section className="contact-us-section">
      <div className="container">
        {/* Header Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <div className="contact-header">
              <span className="contact-badge">Get In Touch</span>
              <h2 className="contact-title">
                Contact <span className="highlight-text">Khidmaatt</span>
              </h2>
              <div className="title-underline"></div>
              <p className="contact-subtitle">
                Ready to fix your devices? Get in touch with our expert team for fast, reliable repair services.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="row mb-5">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h4>Call Us</h4>
              <p>Ready to help you 24/7</p>
              <a href="tel:050-505-0902" className="contact-link">
                050-505-0902
              </a>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h4>Email Us</h4>
              <p>Send us your queries anytime</p>
              <a href="mailto:info@khidmaatt.com" className="contact-link">
                info@khidmaatt.com
              </a>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 mb-4">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h4>Visit Us</h4>
              <p>Come to our service center</p>
              <span className="contact-link">Industrial Area 9, Sharjah, UAE</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="row">
          {/* Contact Form */}
          <div className="col-lg-8 mb-4 mb-lg-0">
            <div className="contact-form-wrapper">
              <div className="form-header">
                <h3>Send Us a Message</h3>
                <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-control"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="service">Service Needed</label>
                      <select
                        id="service"
                        name="service"
                        className="form-control"
                        value={formData.service}
                        onChange={handleInputChange}
                      >
                        <option value="">Select a service</option>
                        <option value="ac-repair">A/C Repair</option>
                        <option value="laptop-repair">Laptop Repair</option>
                        <option value="tablet-repair">Tablet Repair</option>
                        <option value="fridge-repair">Fridge Repair</option>
                        <option value="tv-repair">TV Repair</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Describe your repair needs or ask any questions..."
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <i className="fas fa-paper-plane ms-2"></i>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="col-lg-4">
            <div className="contact-sidebar">
              {/* Business Hours */}
              <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <h4>Business Hours</h4>
                </div>
                <div className="hours-list">
                  <div className="hour-item">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="hour-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hour-item">
                    <span>Sunday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Emergency Service */}
              <div className="info-card emergency-card">
                <div className="info-header">
                  <div className="info-icon">
                    <i className="fas fa-exclamation-triangle"></i>
                  </div>
                  <h4>Emergency Service</h4>
                </div>
                <p>Need urgent repairs? We offer 24/7 emergency service for critical devices.</p>
                <a href="tel:050-505-0902" className="emergency-btn">
                  Call Emergency Line
                  <i className="fas fa-phone ms-2"></i>
                </a>
              </div>

              {/* Social Media */}

              {/* <div className="info-card">
                <div className="info-header">
                  <div className="info-icon">
                    <i className="fas fa-share-alt"></i>
                  </div>
                  <h4>Follow Us</h4>
                </div>
                <div className="social-links">
                  <a href="#" className="social-link facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-link instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-link linkedin">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="map-section">
              <div className="map-header">
                <h3>Find Our Location</h3>
                <p>Visit our service center in Industrial Area 9, Sharjah</p>
              </div>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2!2d55.4!3d25.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE4JzAwLjAiTiA1NcKwMjQnMDAuMCJF!5e0!3m2!1sen!2sae!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default ContactUs