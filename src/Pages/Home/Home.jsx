import React, { useState } from "react";
import "./home.css";
import fonder from "../../assets/founder.jpg";
import school from "../../assets/schoolimg.jpg";
import Dashbord from "../../Components/Dashbord/Dashbord";
import Footer from "../../Components/Footer/Footer";
import Admistater1 from "../../assets/Admistater1.jpg";
import ceomis from "../../assets/ceomis.jpg";
import chairman from "../../assets/chairman.webp";
import corospondent from "../../assets/corospondent.webp";
import operationshead from "../../assets/operationshead.jpg";
import principal from "../../assets/principal.jpg";
import { useEffect} from "react";



const Home = () => {

  return (
    <>
      <div>
        <div>
          <Dashbord />
        </div>

        <div className="fonderinto">
          <div>
            <img src={fonder} alt="img" />
          </div>
          <div>
            <h3>Founder’s Message</h3>
            <p>
              Today’s education is no more defined by boundaries. Now a days,
              knowledge is shared globally irrespective of time, <br />{" "}
              distance, geography or language through a technology platform
              (internet). Children of today need an education that <br />{" "}
              prepares them to meet the challenges of a competitive world. While
              academic strength is essential to survive, they need <br /> good
              communication skills, good character and an attitude to be
              lifelong learners and contribute in a positive way to the <br />{" "}
              society, at large. Ethics and etiquettes, morals and discipline,
              values and culture, all need to be ingrained into them to make{" "}
              <br /> them good beings who are capable of becoming global
              citizens.{" "}
            </p>
          </div>
        </div>

        <div className="schoolinfo">
          <div>
            <img src={school} className="schholimgs" alt="img" />
          </div>
          <div>
            <h3>Saraswathi Bhavan school's</h3>
            <p>
               Saraswathi Bhavan School renders quality education stressing on
              human excellence to transform and mould the younger generation <br /> to
              become dutiful and responsible individuals.  Saraswathi Bhavan
              School has a boarding facility, accommodating 880 inmates in a
              homely <br /> atmosphere imparting liberal education with traditional
              values of Empathy, Respect and Discipline where no fears prevail,
              a vision that <br /> leads to change. The purpose, the aim and the drive
              of  Saraswathi Bhavan School is to equip the student with the best
              available technology, <br /> so that he may function with clarity and
              efficiency in the modern world. It is far more important to create
              the right climate so that the child may develop fully into a
              complete human being. The school has carved a niche for itself
              among the schools in the city of Kurnool.  Saraswathi Bhavan School
              is endowed with fine infrastructural facilities such as Robotic
              Lab, Maths, Science & Computer Labs, Seminar halls, Sporting
              fields and swimming pool.
            </p>
          </div>
        </div>

        <div className="facstucit">
            <div>
              <p>1000+</p>
              <p><i class="fa-solid fa-map"></i></p>
              <strong>FACULTIES</strong>
            </div>

            <div>
              <p>15,000+</p>
              <p><i class="fa-solid fa-book-open"></i></p>
              <strong>students</strong>
            </div>

            <div>
              <p style={{marginLeft:"3px"}}>8</p>
              <p><i class="fa-solid fa-building"></i></p>
              <strong>Branches</strong>
            </div>

            <div>
              <p style={{marginLeft:"3px"}}>3</p>
              <p><i class="fa-solid fa-earth-americas"></i></p>
              <strong>Cities</strong>
            </div>
        </div>

         <div className="headAdministater"><h2>Our Skilled Administrators </h2></div>
         <div className="administaation">
          <div>
            <img id="imgadministation" src={chairman} alt="img" />
            <p style={{marginLeft:"20px" , marginTop:"10px"}}> Chairman :  Siva Shankara Modi</p>
          </div>

          <div>
            <img id="imgadministation" src={principal} alt="img" />
            <p style={{marginLeft:"40px" , marginTop:"10px"}}>Principal : Raghu madhav</p>
          </div>

          <div>
            <img id="imgadministation" src={ceomis} alt="img" />
            <p style={{marginLeft:"70px" , marginTop:"10px"}}>CEO : Murali Krishna</p>
          </div>

          <div>
            <img id="imgadministation" src={corospondent} alt="img" />
            <p style={{marginLeft:"50px" , marginTop:"10px"}}>Correspondent : Nehasvi</p>
          </div>

          <div>
            <img id="imgadministation" src={operationshead} alt="img" />
            <p style={{marginLeft:"30px" , marginTop:"10px"}}>Operation Head : Sai Sharanya</p>
          </div>

           <div>
            <img id="imgadministation" src={Admistater1} alt="img" />
            <p style={{marginLeft:"50px" , marginTop:"10px"}}>Administrtor : Vashmitha </p>
          </div>

         </div>

        <div>
          <Footer/>
        </div>
      </div>
    </>
  );
};

export default Home;
