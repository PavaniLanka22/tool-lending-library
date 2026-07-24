import {
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

function Header() {
  const today = new Date();

  const date = today.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const hour = today.getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  function handleNotification() {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Notifications"
    );
  }

  return (
    <header className="header">
      <div className="header-left">
        <h1>
          {greeting}, Pavani 👋
        </h1>

        <time dateTime={today.toISOString()}>
          {date}
        </time>
      </div>

      <div className="header-right">
        <button
          type="button"
          className="notification-btn"
          aria-label="View notifications"
          onClick={handleNotification}
        >
          <FaBell
            aria-hidden="true"
          />

          <span
            className="notification-dot"
            aria-hidden="true"
          />
        </button>

        <div
          className="profile-card"
          role="group"
          aria-label="Current user profile"
        >
          <FaUserCircle
            className="profile-icon"
            aria-hidden="true"
          />

          <div className="profile-info">
            <h4>Pavani</h4>

            <p>
              Inventory Manager
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;