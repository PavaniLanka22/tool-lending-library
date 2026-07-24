import {
  FaChartPie,
  FaTools,
  FaClipboardList,
  FaCog,
  FaUserCircle,
} from "react-icons/fa";

function Sidebar() {
  function logNavigation(page) {
    console.log(
      `[Analytics] User interacted with Feature Complete CRUD - Navigate to ${page}`
    );
  }

  function handlePlaceholderNavigation(event, page) {
    event.preventDefault();

    logNavigation(page);
  }

  return (
    <aside
      className="sidebar"
      aria-label="Primary navigation"
    >
      <div className="sidebar-top">
        <div
          className="sidebar-logo"
          aria-label="Tool Library Inventory System"
        >
          <FaTools
            aria-hidden="true"
          />

          <div>
            <h2>Tool Library</h2>

            <p>
              Inventory System
            </p>
          </div>
        </div>

        <nav
          className="sidebar-nav"
          aria-label="Main navigation"
        >
          <a
            href="#main-content"
            className="active"
            aria-current="page"
            onClick={() =>
              logNavigation("Dashboard")
            }
          >
            <FaChartPie
              aria-hidden="true"
            />

            <span>
              Dashboard
            </span>
          </a>

          <a
            href="#inventory-heading"
            onClick={() =>
              logNavigation("Inventory")
            }
          >
            <FaTools
              aria-hidden="true"
            />

            <span>
              Inventory
            </span>
          </a>

          <a
            href="#"
            onClick={(event) =>
              handlePlaceholderNavigation(
                event,
                "Reports"
              )
            }
            aria-label="Reports - Coming soon"
          >
            <FaClipboardList
              aria-hidden="true"
            />

            <span>
              Reports
            </span>
          </a>

          <a
            href="#"
            onClick={(event) =>
              handlePlaceholderNavigation(
                event,
                "Settings"
              )
            }
            aria-label="Settings - Coming soon"
          >
            <FaCog
              aria-hidden="true"
            />

            <span>
              Settings
            </span>
          </a>
        </nav>
      </div>

      <div
        className="sidebar-user"
        role="group"
        aria-label="Current user profile"
      >
        <FaUserCircle
          aria-hidden="true"
        />

        <div>
          <h4>Pavani</h4>

          <span>
            Inventory Manager
          </span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;