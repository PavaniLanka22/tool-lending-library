import {
  FaSearch,
  FaPlus,
  FaTimes,
} from "react-icons/fa";

function SearchBar({
  search,
  setSearch,
  openModal,
}) {
  function handleSearch(event) {
    setSearch(event.target.value);
  }

  function clearSearch() {
    console.log(
      "[Analytics] User cleared search"
    );

    setSearch("");
  }

  function handleAddTool() {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Open Add Tool"
    );

    openModal();
  }

  return (
    <section
      className="search-toolbar"
      aria-label="Tool inventory search and actions"
    >
      <div
        className="search-box"
        role="search"
      >
        <FaSearch
          className="search-icon"
          aria-hidden="true"
        />

        <input
          type="search"
          placeholder="Search by tool name, code, category..."
          value={search}
          onChange={handleSearch}
          aria-label="Search tools by name, code, category, condition, or availability"
          autoComplete="off"
        />

        {search && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={clearSearch}
            aria-label="Clear tool search"
            title="Clear search"
            aria-keyshortcuts="Escape"
          >
            <FaTimes aria-hidden="true" />
          </button>
        )}
      </div>

      <button
        type="button"
        className="add-btn"
        onClick={handleAddTool}
        aria-label="Add a new tool to the inventory"
      >
        <FaPlus aria-hidden="true" />

        <span>Add Tool</span>
      </button>
    </section>
  );
}

export default SearchBar;