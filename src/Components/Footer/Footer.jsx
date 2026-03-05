import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {
  return (
    <div className="parentfooter">
      <footer className="text-center footer-dark"
>
        <div className="container p-4">
          <section className="mb-4">
            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-facebook-f"></i>
            </Link>

            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-twitter"></i>
            </Link>

            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-google"></i>
            </Link>

            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-instagram"></i>
            </Link>

            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-linkedin-in"></i>
            </Link>

            <Link
              data-mdb-ripple-init
              className="btn btn-outline btn-floating m-1"
              to="#!"
              role="button"
            >
              <i id="socialmedial" className="fab fa-github"></i>
            </Link>
          </section>

          <section className="">
            <form action="">
              <div className="row d-flex justify-content-center">
                <div className="col-auto">
                  <p className="pt-2">
                    <strong>Sign up for Admition : </strong>
                  </p>
                </div>

                <div className="col-md-5 col-12">
                  <div data-mdb-input-init className="form-outline mb-4">
                    <input
                      type="email"
                      id="form5Example24"
                      className="form-control"
                    />
                    <label className="form-label" for="form5Example24">
                      Email address
                    </label>
                  </div>
                </div>

                <div className="col-auto">
                  <button
                    data-mdb-ripple-init
                    type="submit"
                    className="btn btn-outline mb-4"
                  >
                    <strong className="border border-dark p-2 rounded" style={{color:"white"}}> Subscribe</strong>
                  </button>
                </div>
              </div>
            </form>
          </section>

          <section className="mb-4">
            <p>
              “At Saraswathi School, learning is not just about books — it’s
              about building character, curiosity, and confidence. We nurture
              young minds to think, create, and lead with purpose. Every lesson
              here shapes not just scholars, but responsible citizens of
              tomorrow.”
            </p>
          </section>

          <section className="">
            <div className="row">
              <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                <h4 className="text-uppercase">Information</h4>
                <p>For Admissions :-</p>
                <p>Admin Coordinator – <br /> Mr. Rajeswarappa Cell : 8886637310</p>
                <p>For Appointment :- <br /> Mr. Sekhar Babu Cell : 9703544523</p>
              </div>

              <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase">Contact</h5>
                <div className="fontawsome1">
                  <p>
                    <i class="fa-solid fa-phone"></i>
                  </p>
                  <p>88866 37310</p>
                </div>

                <div className="fontawsome1">
                  <p>
                    <i class="fa-solid fa-phone"></i>
                  </p>
                  <p>97035 44523</p>
                </div>

                <div className="fontawsome1">
                  <p>
                    <i class="fa-solid fa-phone"></i>
                  </p>
                  <p>88866 37351</p>
                </div>

                <div className="fontawsome1">
                  <p>
                    <i class="fa-solid fa-phone"></i>
                  </p>
                  <p>88866 37302</p>
                </div>

                <div className="fontawsome1">
                  <p>
                    <i class="fa-solid fa-envelope"></i>
                  </p>
                  <p>Saraswathi@gmail.com</p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase">Quick Links</h5>

                <div className="Quicklinks1">
                  <p>
                    <i class=" fa-solid fa-greater-than"></i>
                  </p>
                  <p>Mandatory Public Disclosure</p>
                </div>

                <div className="Quicklinks1">
                  <p>
                    <i class="fa-solid fa-greater-than"></i>
                  </p>
                  <p>Priacy Policy</p>
                </div>

                <div className="Quicklinks1">
                  <p>
                    <i class="fa-solid fa-greater-than"></i>
                  </p>
                  <p>Disclaimer</p>
                </div>

                <div className="Quicklinks1">
                  <p>
                    <i class="fa-solid fa-greater-than"></i>
                  </p>
                  <p>Admissions Process</p>
                </div>

                <div className="Quicklinks1">
                  <p>
                    <i class="fa-solid fa-greater-than"></i>
                  </p>
                  <p>Sitemap</p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase">Now More</h5>

                <ul className="list-unstyled mb-0">
                  <li>
                    <Link className=" text-white" to="#!">
                      Add class
                    </Link>
                  </li>
                  <li>
                    <Link className="text-white" to="#!">
                      Update marks
                    </Link>
                  </li>
                  <li>
                    <Link className="text-white" to="#!">
                      Progress
                    </Link>
                  </li>
                  <li>
                    <Link className="text-white" to="#!">
                       About
                    </Link>
                  </li>
                   <li>
                    <Link className="text-white" to="#!">
                       Profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <div
          className="text-center p-3"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
        >
          © 2020 Copyright :{" "}
          <Link className="text-reset fw-bold" to="https://mdbootstrap.com/">
            Saraswathi.com
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
