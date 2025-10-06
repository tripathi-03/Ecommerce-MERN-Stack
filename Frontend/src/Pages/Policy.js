import React from "react";
import "../Styles/Policy.css";
import Layout from "./../Components/Layout/Layout";

const Policy = () => {
  return (
    <Layout title={"Privacy Policy"}>
      <div className="policy-container">
        <h2 className="policy-title">Privacy Policy</h2>

        <img src="/images/privacypolicy.jpg" alt="privacy policy" />

        <div className="policy-cards">
          <div className="policy-card">
            <h4>Information Collection</h4>
            <p>
              We collect only necessary information for order processing. Your
              data is never sold to third parties.
            </p>
          </div>

          <div className="policy-card">
            <h4>Cookies</h4>
            <p>
              We use cookies to enhance your experience. You can disable them in
              browser settings.
            </p>
          </div>

          <div className="policy-card">
            <h4>Contact</h4>
            <p>
              Questions? Contact us at <strong>help@ecommerceapp.com</strong>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Policy;
