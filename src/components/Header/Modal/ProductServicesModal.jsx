import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import repairMyProductServices from "../Repairmyproduct/MobileRepair/RepairMyProduct";
import mobileRepairBrands from "../Repairmyproduct/MobileRepair/MobileRepairBrands";
import { iphone_model, samsung_mobile,huawei_mobile,} from "../Repairmyproduct/MobileRepair/MobileModals";

import {tabletRepair , ipadModels, samsungTab, huaweitab, lenovoTabs ,microsoftSurface} from '../Repairmyproduct/TabletRepair/TableRepairProducts'
import { ModalBody } from "react-bootstrap";
import "./ServiceModalStyle.css";
import Select from "react-select";

import repairOptions from "../Repairmyproduct/MobileRepair/RepairOptions";

const ProductServicesModal = ({
  productServiceModal,
  setProductServiceModal,
  serviceType,
}) => {
  const [repairProductType, setRepairProductType] = useState(null);
  const [repairMobileBrands, setRepairMobileBrands] = useState(null);

  const [selectMobileBrand, setSelectMobileBrand] = useState(null);
  const [loading, setLoading] = useState(null);
  const [mobileBrandModels, setMobileBrandModels] = useState(null);

  const [mobileModel, setMobileModel] = useState(null);

  const [selectedMobileForRepairs, setSelectedMobileForRepairs] = useState([]);
  const [deliverySelected, setDeliverySelected] = useState(false);


  const [tabletRepairBrand , setTabletRepairBrand] = useState(null)
  const [tabletRepairModel, setTabletRepairModel] = useState(null)

  const handleSelectMobileBrand = (brandName) => {
    setSelectMobileBrand(brandName);
    setLoading(true);
    setMobileBrandModels([]);

    setTimeout(() => {
      if (brandName === "Apple iPhone Repair")
        setMobileBrandModels(iphone_model);
      else if (brandName === "Samsung Galaxy Repair")
        setMobileBrandModels(samsung_mobile);
      else if (brandName === "Huawei") setMobileBrandModels(huawei_mobile);
      else setMobileBrandModels([]); // for "Other"
      setLoading(false);
    }, 1000); // simulate loading
  };

    const handleSelectTabletBrand = (brandName) => {
    setTabletRepairBrand(brandName);
    setLoading(true);
    setTabletRepairModel([]);

    setTimeout(() => {
      if (brandName === "Apple iPad Repair")
        setTabletRepairModel(ipadModels);
      else if (brandName === "Samsung Tablet Repair")
        setTabletRepairModel(samsungTab);
      else if (brandName === "Lenovo Tablet Repair") setTabletRepairModel(lenovoTabs);
      else if(brandName === "Huawei Tablet Repair") setTabletRepairModel(huaweitab);
      else if(brandName === "Microsoft Surface Pro Repair") setTabletRepairModel(microsoftSurface);

      else setTabletRepairModel([]); // for "Other"
      setLoading(false);
    }, 1000); // simulate loading
  };

  const handleRepairChange = (selectedOptions) => {
    setSelectedMobileForRepairs(selectedOptions.map((option) => option.value));
  };


  return (
    <>
      <Modal
        fullscreen
        size="xl"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        show={productServiceModal}
        onHide={() => setProductServiceModal(false)}
      >
        <Modal.Header closeButton>
          {/* Back arrow only when not on the first section */}
          {(repairProductType || repairMobileBrands || selectMobileBrand) && (
            <button
              onClick={() => {
                if (selectMobileBrand) {
                  setSelectMobileBrand(null);
                } else if (repairMobileBrands) {
                  setRepairMobileBrands(null);
                } else if (repairProductType) {
                  setRepairProductType(null);
                } else {
                }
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
          <div className="input-group w-75 mx-auto">
            <input
              type="text"
              className="form-control p-3 bg-light border border-white "
              placeholder="Search For Your Device"
              aria-label="Username"
              aria-describedby="basic-addon1"
            />
            <span
              className="input-group-text border border-white"
              id="basic-addon1"
            >
              <i className="fa-solid fa-magnifying-glass" />
            </span>
          </div>
          {!repairProductType && (
            <div className="row service-list p-3">
              {serviceType.serviceName === "Repair My Product" &&
                repairMyProductServices.map((items, index) => (
                  <div className="col-6 col-sm-6 col-md-4 col-lg-3" key={index}>
                    <div
                      onClick={() => setRepairProductType(items.service)}
                      className={`${
                        items.service === repairProductType
                          ? "active-border"
                          : ""
                      } border-styles rounded m-1 p-1 position-relative`}
                      style={{ minHeight: "5em" }}
                    >
                      <div className="text-center">
                        <img
                          src={items.img}
                          className="img-fluid"
                          alt={items.service}
                          style={{ minHeight: "6em", objectFit: "contain" }}
                        />
                        <p
                          className="text-center"
                          style={{ fontSize: "0.85rem" }}
                        >
                          {items.service}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {repairProductType === "Mobile Repair" && !selectMobileBrand && (
            <div className="row p-3 mt-5">
              {mobileRepairBrands.map((brand) => (
                <div className="col-6 col-md-4 col-lg-3 mb-3" key={brand.id}>
                  <button
                    onClick={() => handleSelectMobileBrand(brand.name)}
                    className="btn btn-outline-secondary d-block mx-auto w-100 p-5"
                  >
                    <span className="fw-bold mobile_brand_name">
                      {brand.name}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {selectMobileBrand && !mobileModel && (
            <div className="p-3">
              <h6 className="text-center mb-3">{selectMobileBrand}</h6>

              {loading ? (
                <div className="text-center my-4">
                  <div className="spinner-border text-primary" role="status" />
                  <p className="mt-2">Loading models...</p>
                </div>
              ) : (
                <div className="row">
                  {mobileBrandModels.map((item) => {
                    const modelName =
                      item.iphone_model || item.samsung_mobile || item.huawei;
                    return (
                      <div
                        className="col-6 col-md-4 col-lg-3 mb-3"
                        key={item.id}
                        onClick={() => setMobileModel(modelName)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="border p-2 rounded text-center small bg-light">
                          {modelName}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {mobileModel && (
            <div className="p-3">
              <h5 className="text-center mb-3">{mobileModel} Repair</h5>

          
              <div className="mb-3">
                <label className="form-label fw-bold">
                  Please select the service you need
                </label>
                <Select
                  isMulti
                  options={repairOptions}
                  value={repairOptions.filter((option) =>
                    selectedMobileForRepairs.includes(option.value)
                  )}
                  onChange={handleRepairChange}
                  classNamePrefix="react-select"
                />
              </div>

              {/* Step 3: Box with delivery icon & text */}
              <div
                className={`border p-3 text-center rounded mb-3 ${
                  deliverySelected ? "bg-success text-white" : "bg-light"
                }`}
                style={{ cursor: "pointer" }}
                onClick={() => setDeliverySelected(true)}
              >
                <div>
                  📦 <strong>PLEASE COLLECT IT FROM MY HOME/OFFICE</strong>
                </div>
                <div>(49.00 AED)</div>
              </div>

              {/* Step 4: Terms & Conditions */}
              {deliverySelected && (
                <div className="border p-3 rounded bg-warning-subtle">
                  <h6>Terms & Conditions</h6>
                  <ul className="small">
                    <li>
                      Pick-up & Delivery Service is chargeable at AED 49 as a
                      logistic fee and is not refundable if the customer does
                      not wish to opt for the repair service.
                    </li>
                    <li>
                      If the customer chooses to continue the repair the
                      logistic fee will be waived OFF.
                    </li>
                    <li>
                      Technician will diagnose the device and share a detailed
                      report for customers approval to proceed with repair.
                    </li>
                    <li>
                      Repair or replaced parts will be charged additionally with
                      up to 90 days of warranty.
                    </li>
                    <li>
                      This offer is valid only for limited time and can be
                      discontinued without any prior notice.
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}


            <div className="row service-list p-3">
              {repairProductType === "Tablet Repair" && !tabletRepairModel &&
                tabletRepair.map((items, index) => (
                     <div className="col-6 col-md-4 col-lg-3 mb-3" key={items.id}>
                  <button
                    onClick={() => handleSelectTabletBrand(items.tablet_repair)}
                    className="btn btn-outline-secondary d-block mx-auto w-100 p-5"
                  >
                    <span className="fw-bold mobile_brand_name">
                      {items.tablet_repair}
                    </span>
                  </button>
                </div>
                ))}
            </div>

           {repairProductType === "Tablet Repair" && tabletRepairModel && (
            <div className="p-3">
              <h6 className="text-center mb-3">{tabletRepairBrand}</h6>

              {loading ? (
                <div className="text-center my-4">
                  <div className="spinner-border text-primary" role="status" />
                  <p className="mt-2">Loading models...</p>
                </div>
              ) : (
                <div className="row">
                  {
                  tabletRepairModel && 
                  tabletRepairModel.map((item) => {
                    const modelName =
                      item.ipad_models || item.samtab_models || item.lenovotab_models || item.huaweitab_models  || item.microsoft_models;
                    return (
                      <div
                        className="col-6 col-md-4 col-lg-3 mb-3"
                        key={item.id}
                        // onClick={() => setMobileModel(modelName)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="border p-2 rounded text-center small bg-light">
                          {modelName}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}



        </ModalBody>
      </Modal>
    </>
  );
};

export default ProductServicesModal;
