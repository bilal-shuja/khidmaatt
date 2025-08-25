// BuyAccessoriesModal.jsx
import { useState } from "react";
import emailjs from "emailjs-com";
import Modal from "react-bootstrap/Modal";
import { ModalBody } from "react-bootstrap";
import Select from "react-select"; // ✅ import Select
import "./ServiceModalStyle.css";

import { BUY_ACCESSORIES } from "./BuyAccessories";

const BuyAccessoriesModal = ({ buyAccessoriesModal, setBuyAccessoriesModal, serviceType }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState([]); // ✅ multi-select
  const [isConfirmStep, setIsConfirmStep] = useState(false);
  const [deliverySelected, setDeliverySelected] = useState(false); // optional

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // ✅ handle multi-select
  const handleOptionChange = (options) => {
    setSelectedOptions(options.map((o) => o.value));
  };

  // ✅ Submit data
  const handleSubmitData = () => {
    if (!customerName || !customerEmail) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    const templateParams = {
      name: customerName,
      email: customerEmail,
      message: `
        Service Type: ${serviceType?.serviceName || "Buy Accessories"}
        Category: ${selectedCategory}
        Type: ${selectedType?.name}
        Model: ${selectedModel?.name}
        Options: ${selectedOptions.join(", ") || "N/A"}
        Delivery: ${deliverySelected ? "Home/Office" : "Not selected"}
      `,
    };

    emailjs
      .send(
        "service_defdmkj",
        "template_vypbm7c",
        templateParams,
        "WxizYJZdBFFH0XONZ"
      )
      .then(() => {
        alert("✅ Order request sent successfully!");
        resetForm();
      })
      .catch((error) => {
        alert(" Failed to send order request. Please try again.");
        console.error("EmailJS Error:", error);
      });
  };

  // ✅ Reset form
  const resetForm = () => {
    setCustomerEmail("");
    setCustomerName("");
    setSelectedCategory(null);
    setSelectedType(null);
    setSelectedModel(null);
    setSelectedOptions([]);
    setDeliverySelected(false);
    setIsConfirmStep(false);
    setBuyAccessoriesModal(false);
  };

  return (
    <Modal
      fullscreen
      size="xl"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      show={buyAccessoriesModal}
      onHide={() => setBuyAccessoriesModal(false)}
    >
      <Modal.Header closeButton>
        {(selectedCategory || selectedType || selectedModel || isConfirmStep) && (
          <button
            onClick={() => {
              if (isConfirmStep) setIsConfirmStep(false);
              else if (selectedModel) setSelectedModel(null);
              else if (selectedType) setSelectedType(null);
              else if (selectedCategory) setSelectedCategory(null);
            }}
            className="btn btn-link text-dark me-2"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        )}
        <Modal.Title id="contained-modal-title-vcenter" className="ms-auto">
          <i className={`fa-solid ${serviceType?.icon || "fa-cart-shopping"}`} />
          <span className="fw-normal fs-5">
            {" "}
            {serviceType?.serviceName || "Buy Accessories"}
          </span>
        </Modal.Title>
      </Modal.Header>

      <ModalBody>
        {!isConfirmStep ? (
          <div>
            {/* Step 1: Choose Category */}
            {!selectedCategory && (
              <div className="row service-list p-3 text-center">
                {Object.keys(BUY_ACCESSORIES).map((category, idx) => (
                  <div className="col-6 col-sm-6 col-md-4 col-lg-3" key={idx}>
                    <div
                      onClick={() => setSelectedCategory(category)}
                      className="border-styles rounded m-2 p-3 d-flex align-items-center justify-content-center"
                      style={{ minHeight: "5em", cursor: "pointer", textAlign: "center" }}
                    >
                      <p className="fw-bold mb-0">{category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 2: Choose Type */}
            {selectedCategory && !selectedType && (
              <div className="row service-list p-3 text-center">
                {BUY_ACCESSORIES[selectedCategory].types.map((type) => (
                  <div className="col-6 col-sm-6 col-md-4 col-lg-3" key={type.id}>
                    <div
                      onClick={() => setSelectedType(type)}
                      className="border-styles rounded m-2 p-3 d-flex align-items-center justify-content-center"
                      style={{ minHeight: "5em", cursor: "pointer", textAlign: "center" }}
                    >
                      <p className="fw-bold mb-0">{type.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Choose Model */}
            {selectedType && !selectedModel && (
              <div className="row service-list p-3 text-center">
                {selectedType.models.map((model) => (
                  <div className="col-6 col-sm-6 col-md-4 col-lg-3" key={model.id}>
                    <div
                      onClick={() => setSelectedModel(model)}
                      className="border-styles rounded m-2 p-3 d-flex align-items-center justify-content-center"
                      style={{ minHeight: "5em", cursor: "pointer", textAlign: "center" }}
                    >
                      <p className="fw-bold mb-0">{model.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 4: Options / Delivery */}
            {selectedModel && (
              <div className="p-3">
                 <h5 className="text-center mb-3">
                  {selectedModel.options} 
                </h5>
                <label className="form-label fw-bold">Select Options / Features</label>
                <Select
                  isMulti
                  options={selectedModel.options?.map((opt) => ({ value: opt, label: opt })) || []}
                  value={selectedOptions.map((o) => ({ value: o, label: o }))}
                  onChange={handleOptionChange}
                  classNamePrefix="react-select"
                />

                {/* Delivery Option */}
                <div
                  className={`border p-3 text-center rounded my-3 ${deliverySelected ? "bg-success text-white" : "bg-light"}`}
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
                      <li>
                        Pick-up & Delivery Service is chargeable at AED 49 and is
                        not refundable if the customer does not wish to recover.
                      </li>
                      <li>
                        If customer continues recovery, logistic fee will be
                        waived.
                      </li>
                      <li>
                        Technician will diagnose device and share report before
                        proceeding.
                      </li>
                      <li>
                        Recovery/replaced parts will be charged separately with
                        90 days warranty.
                      </li>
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
          // Step 5: Confirm + Submit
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

export default BuyAccessoriesModal;
