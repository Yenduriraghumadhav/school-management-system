import React, { useState } from "react";
import "./dashbord.css";


const Dashbord = () => {
  const [conditionstate , setconditionstate] = useState(null)
  return (
    <>
      <div>
        <div className="container mt-4">
          <div
            id="carouselExampleControls"
            className="carousel slide mb-5"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  style={{ borderRadius: "10px" }}
                  className="d-block w-100"
                  src="http://montessoriindus.in/assets/img/slider/slider-1.jpg"
                  alt="First slide"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h3 style={{ color: "black" }}>
                    Welcome to Saraswathi School
                  </h3>
                  <p style={{ color: "black" }}>
                    Empowering young minds with knowledge and values.
                  </p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  style={{ borderRadius: "10px" }}
                  className="d-block w-100"
                  src="https://montessoriindus.in/assets/img/slider/slider-2.jpg"
                  alt="Second slide"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h3>Modern Classrooms</h3>
                  <p>Experience interactive and digital learning.</p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  style={{ borderRadius: "10px" }}
                  className=" imgescorosal  d-block w-100"
                  src="https://d3bat55ebwjhsf.cloudfront.net/schools/infra/images/dghbgfjy856j.jpeg"
                  alt="Second slide"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h3 style={{ color: "black" }}>Modern Classrooms</h3>
                  <p style={{ color: "black" }}>
                    Experience interactive and digital learning.
                  </p>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <div className="dashbord-container d-flex flex-wrap justify-content-center align-items-center gap-3 p-4">
           <button onClick={()=> setconditionstate("firstclass")} className="btn1">1'st Class</button>
            <button onClick={()=> setconditionstate("secondclass")} className="btn2">2'nd Class</button>
            <button className="btn3">3'rd Class</button>
            <button className="btn4">4'th Class</button>
            <button className="btn5">5'th Class</button>
            <button className="btn6">6'th Class</button>
            <button className="btn7">7'th Class</button>
            <button className="btn8">8'th Class</button>
            <button className="btn9">9'th Class</button>
            <button className="btn10">10'th Class</button>
          </div>
        </div>
           
       { conditionstate === "firstclass" && (
        <h1>this is first class</h1>
       )}

       { conditionstate === "secondclass" && (
        <h2> second class</h2>
       )}
       
      </div>
    </>
  );
};

export default Dashbord;
