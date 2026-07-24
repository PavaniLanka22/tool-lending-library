import {
  FaArrowRight,
  FaBoxes,
} from "react-icons/fa";

function Hero({ openModal }) {
  function handleAddTool() {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Hero Add Tool"
    );

    openModal();
  }

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-describedby="hero-description"
    >
      <div className="hero-left">

        <span className="hero-badge">
          Tool Lending Library • Enterprise Inventory
        </span>

        <h1 id="hero-title">
          Manage Your
          <br />
          Tool Inventory
          <br />
          Efficiently
        </h1>

        <p id="hero-description">
          Digitally organize your tools, monitor availability,
          update inventory records, and streamline lending
          operations from one centralized dashboard.
        </p>

        <button
          type="button"
          className="hero-btn"
          onClick={handleAddTool}
          aria-label="Add a new tool to the inventory"
        >
          <FaBoxes aria-hidden="true" />

          <span>Add New Tool</span>

          <FaArrowRight aria-hidden="true" />
        </button>

      </div>

      <div
        className="hero-right"
        aria-label="Inventory system highlights"
      >

        <div className="hero-stat">
          <h2>100%</h2>

          <span>
            Secure Inventory
          </span>
        </div>

        <div className="hero-stat">
          <h2>24/7</h2>

          <span>
            Inventory Access
          </span>
        </div>

        <div className="hero-stat">
          <h2>CRUD</h2>

          <span>
            Fully Managed
          </span>
        </div>

      </div>

    </section>
  );
}

export default Hero;