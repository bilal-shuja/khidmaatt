// RecoverProductModal.jsx
import { useState } from "react";
import emailjs from "emailjs-com";
import Modal from "react-bootstrap/Modal";
import { ModalBody } from "react-bootstrap";
import Select from "react-select";
import "./ServiceModalStyle.css";

import { RECOVER_OPTIONS } from "./RecoverOptions";

const RecoverProductModal = ({ recoverModal, setRecoverModal, serviceType }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedIssues, setSelectedIssues] = useState([]);
  const [deliverySelected, setDeliverySelected] = useState(false);
  const [isConfirmStep, setIsConfirmStep] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // ✅ Handle issues selection
  const handleIssueChange = (options) => {
    setSelectedIssues(options.map((o) => o.value));
  };

  // ✅ Email submit
  const handleSubmitData = () => {
    if (!customerName || !customerEmail) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    const templateParams = {
      name: customerName,
      email: customerEmail,
      message: `
        Service Type: ${serviceType?.serviceName || "Recover My Product"}
        Product Type: ${selectedProduct?.product || "N/A"}
        Selected Issues: ${
          selectedIssues.length ? selectedIssues.join(", ") : "N/A"
        }
        Delivery Option: ${deliverySelected ? "Pickup (49 AED)" : "Not selected"}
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
        alert("✅  Order request sent successfully!");
        resetForm();
      })
      .catch((error) => {
        alert("❌ Failed to send email. Please try again.");
        console.error("EmailJS Error:", error);
      });
  };

  // ✅ Reset modal data
  const resetForm = () => {
    setCustomerEmail("");
    setCustomerName("");
    setSelectedProduct(null);
    setSelectedIssues([]);
    setDeliverySelected(false);
    setIsConfirmStep(false);
    setRecoverModal(false);
  };

  return (
    <Modal
      fullscreen
      size="xl"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      show={recoverModal}
      onHide={() => setRecoverModal(false)}
    >
      <Modal.Header closeButton>
        {(selectedProduct || isConfirmStep) && (
          <button
            onClick={() => {
              if (isConfirmStep) setIsConfirmStep(false);
              else if (selectedProduct) setSelectedProduct(null);
            }}
            className="btn btn-link text-dark me-2"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        )}
        <Modal.Title id="contained-modal-title-vcenter" className="ms-auto">
          <i className={`fa-solid ${serviceType?.icon || "fa-database"}`} />
          <span className="fw-normal fs-5">
            {" "}
            {serviceType?.serviceName || "Recover My Product"}
          </span>
        </Modal.Title>
      </Modal.Header>

      <ModalBody>
        {!isConfirmStep ? (
          <div>
            {/* Step 1: Product Type */}
         
{!selectedProduct && (
  <div className="row service-list p-3 text-center">
    {RECOVER_OPTIONS.map((item) => (
      <div
        className="col-6 col-sm-6 col-md-4 col-lg-3"
        key={item.id}
      >
        <div
          onClick={() => setSelectedProduct(item)}
          className={`${
            item.product === selectedProduct?.product
              ? "active-border"
              : ""
          } border-styles rounded m-2 p-3 position-relative d-flex align-items-center justify-content-center`}
          style={{ minHeight: "5em", cursor: "pointer", textAlign: "center" }}
        >
          <p className="fw-bold mb-0" style={{ fontSize: "0.9rem" }}>
            {item.product}
          </p>
        </div>
      </div>
    ))}
  </div>
)}


            {/* Step 2: Issues + Delivery */}
            {selectedProduct && (
              <div className="p-3">
                <h5 className="text-center mb-3">
                  {selectedProduct.product} Issues
                </h5>

                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Please select the issue(s) you are facing
                  </label>
                  <Select
                    isMulti
                    options={selectedProduct.issues.map((issue) => ({
                      value: issue,
                      label: issue,
                    }))}
                    value={selectedProduct.issues
                      .filter((issue) => selectedIssues.includes(issue))
                      .map((issue) => ({ value: issue, label: issue }))}
                    onChange={handleIssueChange}
                    classNamePrefix="react-select"
                  />
                </div>

                {/* Delivery Option */}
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
          // Step 3: Confirm + Submit
          <div className="d-flex justify-content-center pt-5">
            <div
              className="rounded p-4"
              style={{ width: "40%", backgroundColor: "white" }}
            >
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

              <p className="text-center text-muted mb-3">
                Please fill all the fields
              </p>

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

export default RecoverProductModal;
