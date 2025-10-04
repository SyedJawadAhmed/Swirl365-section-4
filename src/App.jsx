import React from "react";
import "./App.css";

function App() {
  return (
    <section className="tech-wrapper">
      <div className="tech-container">
        <h2 className="heading">
          <span className="highlight">Innovative Technologies</span> for <br />
          Exceptional Web Solutions
        </h2>
        <p className="description">
          Harnessing the power of the latest technologies, we create robust,
          scalable, and user-friendly web solutions that empower businesses to
          thrive online.
        </p>

        {/* Frontend */}
        <div className="category">
          <h3>Frontend</h3>
          <ul className="tech-list">
            <li className="active">React Js</li>
            <li>Next.Js</li>
            <li>Angular</li>
            <li>Vue</li>
            <li>Typescript</li>
            <li>Html5</li>
            <li>CSS</li>
          </ul>
        </div>
        

        {/* Backend */}
        <div className="category">
          <h3>Backend</h3>
          <ul className="tech-list">
            <li>Node.js</li>
            <li>Python</li>
            <li>Scala</li>
            <li>Php</li>
            <li>Java</li>
            <li>.Net</li>
            <li>Laravel</li>
          </ul>
        </div>

        {/* CMS */}
        <div className="category">
          <h3>CMS</h3>
          <ul className="tech-list">
            <li>Wordpress</li>
            <li>Magento</li>
            <li>Shopify</li>
            <li>Prestashop</li>
            <li>Opencart</li>
            <li>Woocommerce</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default App;
