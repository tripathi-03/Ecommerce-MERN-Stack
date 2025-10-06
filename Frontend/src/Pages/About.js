import React from "react";
import "../Styles/About.css";
import Layout from "./../Components/Layout/Layout";

const About = () => {
  return (
    <Layout title={"About us - Ecommer app"}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/about.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-2">
            Welcome to my Ecommerce App! This platform was thoughtfully designed
            and developed by me, Divyanshu, as a showcase of my passion for web
            development and modern online shopping experiences. Every feature,
            from browsing categories to a seamless checkout, was built with care
            to provide users with a smooth and enjoyable journey. Thank you for
            visiting and supporting my project—your feedback and engagement mean
            a lot to me!
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
