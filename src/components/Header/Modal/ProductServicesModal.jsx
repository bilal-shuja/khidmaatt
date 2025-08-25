import { useState } from "react";
import emailjs from "emailjs-com";
import Modal from "react-bootstrap/Modal";
import { ModalBody } from "react-bootstrap";
import Select from "react-select";
import "./ServiceModalStyle.css";

import repairMyProductServices from "../Repairmyproduct/MobileRepair/RepairMyProduct"; 
import repairOptions from "../Repairmyproduct/MobileRepair/RepairOptions"; 
import { DEVICE_CONFIG } from "./DeviceConfig"; 

const ProductServicesModal = ({
  productServiceModal,
  setProductServiceModal,
  serviceType,
}) => {
  const [repairProductType, setRepairProductType] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [deliverySelected, setDeliverySelected] = useState(false);
  const [isConfirmStep, setIsConfirmStep] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // Handle multi-select services
  const handleRepairChange = (options) => {
    setSelectedServices(options.map((o) => o.value));
  };

  // Submit  EmailJS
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
        Product Type: ${repairProductType || "N/A"}
        Brand: ${selectedBrand || "N/A"}
        Model: ${selectedModel || "N/A"}
        Selected Services: ${selectedServices.length ? selectedServices.join(", ") : "N/A"}
        Delivery Option: ${deliverySelected ? "Pickup (49 AED)" : "Not selected"}
      `,
    };

    emailjs
      .send("service_defdmkj", "template_vypbm7c", templateParams, "WxizYJZdBFFH0XONZ")
      .then(() => {
        alert("✅ Order request sent successfully!");
        setCustomerEmail("");
        setCustomerName("");
        setRepairProductType(null);
        setSelectedBrand(null);
        setSelectedModel(null);
        setSelectedServices([]);
        setDeliverySelected(false);
        setIsConfirmStep(false);
        setProductServiceModal(false);
      })
      .catch((error) => {
        alert(" Failed to send email. Please try again.");
        console.error("EmailJS Error:", error);
      });
  };

  // Get models for selected brand dynamically
  const brandModels = repairProductType && selectedBrand
    ? DEVICE_CONFIG[repairProductType]?.models[selectedBrand] || []
    : [];

  return (
    <Modal
      fullscreen
      size="xl"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      show={productServiceModal}
      onHide={() => setProductServiceModal(false)}
    >
      <Modal.Header closeButton>
        {(repairProductType || selectedBrand || isConfirmStep) && (
          <button
            onClick={() => {
              if (isConfirmStep) setIsConfirmStep(false);
              else if (selectedModel) setSelectedModel(null);
              else if (selectedBrand) setSelectedBrand(null);
              else if (repairProductType) setRepairProductType(null);
            }}
            className="btn btn-link text-dark me-2"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        )}
        <Modal.Title id="contained-modal-title-vcenter" className="ms-auto">
          <i className={`fa-solid ${serviceType.icon}`} />
          <span className="fw-normal fs-5"> {serviceType.serviceName}</span>
        </Modal.Title>
      </Modal.Header>

      <ModalBody>
        {!isConfirmStep ? (
          <div>
            {/* Step 1: Product type */}
            {!repairProductType && (
              <div className="row service-list p-3">
                {serviceType.serviceName === "Repair My Product" &&
                  repairMyProductServices.map((item, index) => (
                    <div className="col-6 col-sm-6 col-md-4 col-lg-3" key={index}>
                      <div
                        onClick={() => setRepairProductType(item.service)}
                        className={`${
                          item.service === repairProductType ? "active-border" : ""
                        } border-styles rounded m-1 p-1 position-relative`}
                        style={{ minHeight: "5em", cursor: "pointer" }}
                      >
                        <div className="text-center">
                          <img
                            src={item.img}
                            className="img-fluid"
                            alt={item.service}
                            style={{ minHeight: "6em", objectFit: "contain" }}
                          />
                          <p className="text-center" style={{ fontSize: "0.85rem" }}>
                            {item.service}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
            {/* Step 2: Brand */}
            {repairProductType && !selectedBrand && (
              <div className="row p-3 mt-5">
                {DEVICE_CONFIG[repairProductType]?.brands?.map((brand) => (
                  <div className="col-6 col-md-4 col-lg-3 mb-3" key={brand.id}>
                    <button
                      onClick={() => setSelectedBrand(brand.name)}
                      className="btn btn-outline-secondary d-block mx-auto w-100 p-5"
                    >
                      <span className="fw-bold">{brand.name}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Models */}
          {repairProductType && selectedBrand && !selectedModel && (
  <div className="p-3">
    <h6 className="text-center mb-3">{selectedBrand}</h6>
    <div className="row">
      {brandModels.map((model) => (
        <div className="col-6 col-md-4 col-lg-3 mb-3" key={model.id}>
          <div
            onClick={() => setSelectedModel(model.name)}
            className={`${
              model.name === selectedModel ? "active-border" : ""
            } border-styles rounded m-1 p-2 d-flex justify-content-center align-items-center`}
            style={{ minHeight: "5em", cursor: "pointer" }}
          >
            <p className="text-center mb-0 fw-bold">{model.name}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)}


            {/* Step 4: Services + delivery */}
            {selectedModel && (
              <div className="p-3">
                <h5 className="text-center mb-3">{selectedModel} Repair</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Please select the service you need</label>
                  <Select
                    isMulti
                    options={repairOptions}
                    value={repairOptions.filter((opt) =>
                      selectedServices.includes(opt.value)
                    )}
                    onChange={handleRepairChange}
                    classNamePrefix="react-select"
                  />
                </div>

                <div
                  className={`border p-3 text-center rounded mb-3 ${deliverySelected ? "bg-success text-white" : "bg-light"}`}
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
                    className="btn btn-primary text-center fw-bold text-uppercase text-white"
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
          // Step 5: Confirmation & Submit
          <div className="d-flex justify-content-center pt-5">
            <div className="rounded p-4" style={{ width: "40%", backgroundColor: "white" }}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control form-control-sm"
                  placeholder="Email Address"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>

              <p className="text-center text-muted mb-3">Please fill all the fields</p>

              <div className="d-flex justify-content-center">
                <button
                  className="btn btn-primary fw-bold text-uppercase text-white"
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

export default ProductServicesModal;
