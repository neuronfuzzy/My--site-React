import React from "react";

const pricingPlans = [
  {
    name: "Basic",
    price: "$ 10",
    storage: "10GB",
    emails: "10",
    domains: "10",
    support: "Endless",
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$ 25",
    storage: "25GB",
    emails: "25",
    domains: "25",
    support: "Endless",
    isPopular: true, // ใช้แยกสไตล์ให้กล่อง Pro เด่นกว่าแพ็กเกจอื่น
  },
  {
    name: "Premium",
    price: "$ 50",
    storage: "50GB",
    emails: "50",
    domains: "50",
    support: "Endless",
    isPopular: false,
  },
];

function Pricing() {
  return (
    <div
      className="w3-container w3-center w3-dark-grey"
      style={{ padding: "128px 16px" }}
      id="pricing"
    >
      <h3>PRICING</h3>
      <p className="w3-large">Choose a pricing plan that fits your needs.</p>

      <div className="w3-row-padding" style={{ marginTop: "64px" }}>
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`w3-third ${plan.isPopular ? "w3-section" : "w3-section"}`}
          >
            <ul
              className={`w3-ul w3-white w3-hover-shadow ${
                plan.isPopular ? "" : ""
              }`}
            >
              <li
                className={
                  plan.isPopular
                    ? "w3-red w3-xlarge w3-padding-48"
                    : "w3-black w3-xlarge w3-padding-32"
                }
              >
                {plan.name}
              </li>
              <li className="w3-padding-16">
                <b>{plan.storage}</b> Storage
              </li>
              <li className="w3-padding-16">
                <b>{plan.emails}</b> Emails
              </li>
              <li className="w3-padding-16">
                <b>{plan.domains}</b> Domains
              </li>
              <li className="w3-padding-16">
                <b>{plan.support}</b> Support
              </li>
              <li className="w3-padding-16">
                <h2 className="w3-wide">{plan.price}</h2>
                <span className="w3-opacity">per month</span>
              </li>
              <li className="w3-light-grey w3-padding-24">
                <button
                  type="button"
                  className="w3-button w3-black w3-padding-large"
                >
                  Sign Up
                </button>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;
