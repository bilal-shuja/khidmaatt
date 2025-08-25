import { useState } from "react";
import ProductServicesModal from "./Modal/ProductServicesModal";
import InstallProductModal from "./Modal/InstallProductModal";
import RecoverProductModal from "./Modal/RecoverProductModal";
import BuyAccessoriesModal from "./Modal/BuyAccessoriesModal";

const Header = () => {
  const [productServiceModal, setProductServiceModal] = useState(false);
  const [serviceType, setServiceType] = useState("");
  const [installModal, setInstallModal] = useState(false);
 const [recoverModal, setRecoverModal] = useState(false);
 const [buyAccessoriesModal, setBuyAccessoriesModal] = useState(false);
  return (
    <>
      {/* Carousel Start */}
      <div className="container-fluid carousel px-0 repair-product-container mb-5" >
        <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
          <div className="position-absolute repair-category-card end-0 translate-middle">
            <div
              className="card repair-my-product p-2 mb-5"
              style={{ minWidth: "23em" }}
            >
              <div className="card-body">
                <h4 className="text-center fw-lighter mb-4">
                  Services you need?
                </h4>

                <div
                  class="d-flex justify-content-between"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setProductServiceModal(true);
                    setServiceType({
                      serviceName: "Repair My Product",
                      icon: "fa-screwdriver-wrench",
                    });
                  }}
                >
                  <div className=" text-black">
                    <i className="fa-solid fa-screwdriver-wrench align-self-center fs-3 me-4" />
                    <span className="align-self-center fw-normal fs-5">
                      {" "}
                      Repair My Product
                    </span>
                  </div>
                  <hr />
                  <i className="text-primary fa-solid fa-arrow-right align-self-center" />
                </div>

                <hr />

                <div
                  class="d-flex justify-content-between"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setProductServiceModal(true);
                    setServiceType({
                      serviceName: " Sell My Device",
                      icon: "fa-sack-dollar",
                    });
                  }}
                >
                  <div className=" text-black">
                    <i className="fa-solid fa-sack-dollar align-self-center fs-3 me-4" />
                    <span className="align-self-center fw-normal fs-5">
                      {" "}
                      Sell My Device
                    </span>
                  </div>
                  <hr />
                  <i className="text-primary fa-solid fa-arrow-right align-self-center" />
                </div>

                <hr />

           <div
  className="d-flex justify-content-between"
  style={{ cursor: "pointer" }}
  onClick={() => {
     setInstallModal(true); // open the modal
    setServiceType({
      serviceName: "Install My Product", 
      icon: "fa-plug",
    });
  }}
>
  <div className="text-black">
    <i className="fa-solid fa-plug align-self-center fs-3 me-4" />
    <span className="align-self-center fw-normal fs-5">
      Install My Product
    </span>
  </div>
  <hr />
  <i className="text-primary fa-solid fa-arrow-right align-self-center" />
</div>
 <hr />

                <div
                  className="d-flex justify-content-between"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setBuyAccessoriesModal(true);
                    setServiceType({
                      serviceName: "Buy Accessories",
                      icon: "fa-cart-shopping",
                    });
                  }}
                >
                  <div className=" text-black">
                    <i className="fa-solid fa-cart-shopping align-self-center fs-3 me-4" />
                    <span className="align-self-center fw-normal fs-5">
                      {" "}
                      Buy Accessories
                    </span>
                  </div>
                  <hr />
                  <i className="text-primary fa-solid fa-arrow-right align-self-center" />
                </div>

                <hr />

                <div
                  className="d-flex justify-content-between"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setRecoverModal(true);
                    setServiceType({
                      serviceName: "Recover My Data",
                      icon: "fa-microchip",
                    });
                  }}
                >
                  <div className=" text-black">
                    <i className="fa-solid fa-microchip align-self-center fs-3 me-4" />
                    <span className="align-self-center fw-normal fs-5">
                      {" "}
                      Recover My Data
                    </span>
                  </div>
                  <hr />
                  <i className="text-primary fa-solid fa-arrow-right align-self-center" />
                </div>
              </div>
            </div>
          </div>

          <ol className="carousel-indicators">
            <li
              data-bs-target="#carouselId"
              data-bs-slide-to={0}
              className="active"
              aria-current="true"
              aria-label="First slide"
            />
            <li
              data-bs-target="#carouselId"
              data-bs-slide-to={1}
              aria-label="Second slide"
            />
          </ol>
          <div className="carousel-inner" role="listbox">
            <div className="carousel-item active">
              <img
                src="assets/img/ductinstall.png"
                className="img-fluid vh-100"
                alt="First slide"
              />
              <div className="carousel-caption">
                <div className="container carousel-content">
                  <h4 className="text-white mb-4 animated slideInDown">
                    Khidmaatt
                  </h4>
                  <h3 className="text-white display-6 mb-4 animated slideInDown">
                    Fixing It Right, On Time, <br /> Every-Time!
                  </h3>
                  {/* <a href className="me-2">
                    <button
                      type="button"
                      className="px-5 py-3 btn btn-primary border-2 rounded-pill animated slideInDown"
                    >
                      Read More
                    </button>
                  </a> */}
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="assets/img/fridgerepair.png"
                className="img-fluid vh-100"
                alt="Second slide"
              />
              <div className="carousel-caption">
                <div className="container carousel-content">
                  <h4 className="text-white mb-4 animated slideInDown">
                    Control Services
                  </h4>
                  <h1 className="text-white display-6 mb-4 animated slideInDown">
                    Enjoy Elite Services <br />
                    at doorsteps
                  </h1>
                  {/* <a href className="me-2">
                    <button
                      type="button"
                      className="px-5 py-3 btn btn-primary border-2 rounded-pill animated slideInDown"
                    >
                      Read More
                    </button>
                  </a> */}
                </div>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev btn btn-primary border border-2 border-start-0 border-primary"
            type="button"
            data-bs-target="#carouselId"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next btn btn-primary border border-2 border-end-0 border-primary"
            type="button"
            data-bs-target="#carouselId"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      
      {/* Carousel End */}
      {productServiceModal && (
        <ProductServicesModal
          productServiceModal={productServiceModal}
          setProductServiceModal={setProductServiceModal}
          serviceType={serviceType}
        />
      )}

{installModal && (
  <InstallProductModal
    installModal={installModal}
    setInstallModal={setInstallModal}
      serviceType={serviceType}
  />
)}

{recoverModal&& (
  <RecoverProductModal
  recoverModal= {recoverModal}
  setRecoverModal = {setRecoverModal}
    serviceType={serviceType}
  />
)}

{buyAccessoriesModal && (
  <BuyAccessoriesModal
    buyAccessoriesModal={buyAccessoriesModal}
    setBuyAccessoriesModal={setBuyAccessoriesModal}
    serviceType={serviceType}
  />
)}


    </>
  );
};

export default Header;
