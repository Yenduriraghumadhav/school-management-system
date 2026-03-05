import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <>
      <div className="parentnav">
        <div id="parentnav" className="navbar navbar-expand-lg ">
          <div className="logoname">
            <img
              className="imgnav"
              src="https://static.vecteezy.com/system/resources/previews/008/040/272/original/school-logo-design-template-free-vector.jpg"
              alt="img"
            />
            <p id="logoname" className="navbar-brand">
              Saraswathi
            </p>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item active">
                  <h5>
                    {" "}
                    <Link className="nav-link" to="#">
                      Home
                    </Link>
                  </h5>
                </li>
                <li style={{ marginLeft: "10px" }} className="nav-item">
                  <h5>
                    <Link className="nav-link" to="#">
                      Add class
                    </Link>
                  </h5>
                </li>
                <li style={{ marginLeft: "10px" }} className="nav-item">
                  <h5>
                    <Link className="nav-link" to="#">
                      Update marks
                    </Link>
                  </h5>
                </li>
                <li style={{ marginLeft: "10px" }} className="nav-item">
                  <h5>
                    <Link className="nav-link" to="#">
                      About
                    </Link>
                  </h5>
                </li>
                <li style={{ marginLeft: "10px" }} className="nav-item">
                  <h5>
                    <Link className="nav-link" to="#">
                      Profile
                    </Link>
                  </h5>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="logoutbtn">
          <button className="btnlog btn btn-light">Logo out</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
