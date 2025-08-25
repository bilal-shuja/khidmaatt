import { useState } from "react";
import emailjs from "emailjs-com";
import Modal from "react-bootstrap/Modal";
import { ModalBody } from "react-bootstrap";
import Select from "react-select";
import { INSTALL_MY_PRODUCT_SERVICES } from "./InstallMyProductServices"; 

import "./ServiceModalStyle.css";

const InstallProductModal = ({ installModal, setInstallModal, serviceType }) => {
  const [installProductType, setInstallProductType] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [deliverySelected, setDeliverySelected] = useState(false);
  const [isConfirmStep, setIsConfirmStep] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // Multi-select handler
  const handleServiceChange = (options) => {
    setSelectedServices(options ? options.map(o => o.value) : []);
  };

  // Submit via EmailJS
  const handleSubmitData = () => {
    if (!customerName || !customerEmail) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    const templateParams = {
      name: customerName,
      email: customerEmail,
      message: `
        Service Type: ${serviceType?.serviceName || "N/A"}
        Product Type: ${installProductType || "N/A"}
        Selected Services: ${selectedServices.length ? selectedServices.join(", ") : "N/A"}
        Delivery Option: ${deliverySelected ? "Pickup (49 AED)" : "Not selected"}
      `,
    };

    emailjs.send("service_defdmkj", "template_vypbm7c", templateParams, "WxizYJZdBFFH0XONZ")
      .then(() => {
        alert("✅ Email sent successfully!");
        setCustomerEmail("");
        setCustomerName("");
        setInstallProductType(null);
        setSelectedModel(null);
        setSelectedServices([]);
        setDeliverySelected(false);
        setIsConfirmStep(false);
        setInstallModal(false);
      })
      .catch((error) => {
        alert("Failed to send email. Please try again.");
        console.error(error);
      });
  };

  // Get all types (models) for selected product
  const productTypes = installProductType
    ? INSTALL_MY_PRODUCT_SERVICES.find(item => item.category === installProductType)
        ?.issues?.flatMap(issue =>
          issue.types.map((type, index) => ({ id: index + 1, name: type }))
        ) || []
    : [];

  return (
    <Modal
      fullscreen
      size="xl"
      centered
      show={installModal}
      onHide={() => setInstallModal(false)}
    >
      <Modal.Header closeButton>
        {(installProductType || selectedModel || isConfirmStep) && (
          <button
            onClick={() => {
              if (isConfirmStep) setIsConfirmStep(false);
              else if (selectedModel) setSelectedModel(null);
              else if (installProductType) setInstallProductType(null);
            }}
            className="btn btn-link text-dark me-2"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        )}
        <Modal.Title id="contained-modal-title-vcenter" className="ms-auto">
          <i className={`fa-solid ${serviceType.icon}`} />{" "}
          <span className="fw-normal fs-5">{serviceType.serviceName}</span>
        </Modal.Title>
      </Modal.Header>

      <ModalBody>
        {!isConfirmStep ? (
          <div>
            {/* Step 1: Product Type */}
            {!installProductType && (
              <div className="row service-list p-3">
                {INSTALL_MY_PRODUCT_SERVICES.map((item, index) => (
                  <div className="col-6 col-md-4 col-lg-3 mb-3" key={index}>
                    <div
                      className="border-styles rounded m-1 p-2 text-center d-flex justify-content-center align-items-center fw-bold"
                      style={{ cursor: "pointer", minHeight: "5em" }}
                      onClick={() => setInstallProductType(item.category)}
                    >
                      {item.category}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 2: Models/Types */}
            {installProductType && !selectedModel && (
              <div className="p-3">
                <h6 className="text-center mb-3">{installProductType}</h6>
                <div className="row">
                  {productTypes.map((type) => (
                    <div className="col-6 col-md-4 col-lg-3 mb-3" key={type.id}>
                      <div
                        className="border-styles rounded m-1 p-2 text-center d-flex justify-content-center align-items-center fw-bold"
                        style={{ cursor: "pointer", minHeight: "5em" }}
                        onClick={() => setSelectedModel(type.name)}
                      >
                        {type.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Services + Delivery */}
            {selectedModel && (
              <div className="p-3">
                <h5 className="text-center mb-3">{selectedModel} Installation</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Select services</label>
                  <Select
                    isMulti
                    options={productTypes.map(pt => ({ value: pt.name, label: pt.name }))}
                    value={productTypes
                      .filter(pt => selectedServices.includes(pt.name))
                      .map(pt => ({ value: pt.name, label: pt.name }))}
                    onChange={handleServiceChange}
                    classNamePrefix="react-select"
                  />
                 
                </div>

                <div
                  className={`border p-3 text-center rounded mb-3 ${
                    deliverySelected ? "bg-success text-white" : "bg-light"
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setDeliverySelected(!deliverySelected)}
                >
                  📦 <strong>PLEASE COLLECT IT FROM MY HOME/OFFICE</strong>
                  <div>(49.00 AED)</div>
                </div>

                {deliverySelected && (
                  <div className="border p-3 rounded bg-warning-subtle">
                    <h6>Terms & Conditions</h6>
                    <ul className="small">
                      <li>Pick-up & Delivery Service is chargeable at AED 49 and is not refundable if the customer does not wish to repair.</li>
                      <li>If customer continues repair, logistic fee will be waived.</li>
                      <li>Technician will diagnose device and share report before proceeding.</li>
                      <li>Repair/replaced parts will be charged separately with 90 days warranty.</li>
                    </ul>
                  </div>
                )}

                <div className="d-flex justify-content-center pt-3">
                  <button
                    className="btn btn-primary text-uppercase fw-bold"
                    style={{ width: "200px", fontSize: "17px" }}
                    onClick={() => setIsConfirmStep(true)}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Step 4: Confirmation
          <div className="d-flex justify-content-center pt-5">
            <div className="rounded p-4" style={{ width: "40%", backgroundColor: "white" }}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control form-control-sm"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>

              <p className="text-center text-muted mb-3">Please fill all fields</p>

              <div className="d-flex justify-content-center">
                <button
                  className="btn btn-primary fw-bold text-uppercase"
                  style={{ width: "200px", fontSize: "17px" }}
                  onClick={handleSubmitData}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalBody>
    </Modal>
  );
};

export default InstallProductModal;
