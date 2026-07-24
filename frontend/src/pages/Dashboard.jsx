import { useCallback, useEffect, useMemo, useState } from "react";

import api from "../services/api";

import DeleteModal from "../components/DeleteModal";
import EmptyState from "../components/EmptyState";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import LoadingSkeleton from "../components/LoadingSkeleton";
import SearchBar from "../components/SearchBar";
import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import ToolModal from "../components/ToolModal";
import ToolTable from "../components/ToolTable";

import AnalyticsCards from "../components/AnalyticsCards";
import InventoryChart from "../components/InventoryChart";
import RecentActivity from "../components/RecentActivity";

function Dashboard() {
  const [tools, setTools] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedTool, setSelectedTool] = useState(null);

  const fetchTools = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tools");

      const fetchedTools = response?.data?.data;

      if (!Array.isArray(fetchedTools)) {
        throw new Error(
          "Invalid inventory data received from the server."
        );
      }

      setTools(fetchedTools);

    } catch (err) {
      console.error(
        "Failed to fetch tools:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Unable to load the tool inventory. Please check your connection and try again."
      );

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  function handleSearch(value) {
    setSearch(value);
  }

  function handleAddTool() {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Open Add Tool"
    );

    setSelectedTool(null);
    setModalOpen(true);
  }

  function handleEdit(tool) {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Edit Tool"
    );

    setSelectedTool(tool);
    setModalOpen(true);
  }

  function handleDelete(tool) {
    console.log(
      "[Analytics] User interacted with Feature Complete CRUD - Delete Tool"
    );

    setSelectedTool(tool);
    setDeleteOpen(true);
  }

  function closeToolModal() {
    setModalOpen(false);
    setSelectedTool(null);
  }

  function closeDeleteModal() {
    setDeleteOpen(false);
    setSelectedTool(null);
  }

  const normalizedSearch = search.trim().toLowerCase();

  const filteredTools = useMemo(() => {
    if (!normalizedSearch) {
      return tools;
    }

    return tools.filter((tool) => {
      const searchableFields = [
        tool.toolName,
        tool.toolCode,
        tool.category,
        tool.condition,
        tool.availability,
        tool.description,
      ];

      return searchableFields.some((field) =>
        String(field || "")
          .toLowerCase()
          .includes(normalizedSearch)
      );
    });
  }, [tools, normalizedSearch]);

  const hasTools = tools.length > 0;

  const hasSearchResults =
    filteredTools.length > 0;

  const isSearching =
    normalizedSearch.length > 0;

  return (
    <>
      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Header />

          <main
            className="container"
            id="main-content"
          >
            <Hero
              openModal={handleAddTool}
            />

            <SearchBar
              search={search}
              setSearch={handleSearch}
              openModal={handleAddTool}
            />

            <StatsCards tools={tools} />

            <AnalyticsCards tools={tools} />

            <section
              className="section-title"
              aria-labelledby="inventory-heading"
            >
              <div>
                <h2 id="inventory-heading">
                  Tool Inventory
                </h2>

                <span
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {isSearching
                    ? `${filteredTools.length} matching tool(s)`
                    : `${tools.length} tool(s)`}
                </span>
              </div>
            </section>

            {loading ? (
              <section
                aria-label="Loading tool inventory"
                aria-busy="true"
              >
                <LoadingSkeleton />
              </section>
            ) : error ? (
              <section
                className="error-state"
                role="alert"
                aria-labelledby="inventory-error-title"
              >
                <div className="error-icon">
                  !
                </div>

                <h2 id="inventory-error-title">
                  Unable to Load Inventory
                </h2>

                <p>
                  {error}
                </p>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={fetchTools}
                >
                  Try Again
                </button>
              </section>
            ) : !hasTools ? (
              <EmptyState
  openModal={handleAddTool}
  isSearchResult={search.trim().length > 0}
  searchTerm={search}
/>
            ) : !hasSearchResults ? (
              <section
                className="empty-state"
                role="status"
                aria-live="polite"
              >
                <div className="empty-icon">
                  <span aria-hidden="true">
                    🔍
                  </span>
                </div>

                <h2>
                  No Matching Tools Found
                </h2>

                <p>
                  No tools match your search for
                  <strong>
                    {" "}
                    "{search}"
                  </strong>
                  .
                  <br />
                  Try a different search term.
                </p>

                <button
                  type="button"
                  className="empty-btn"
                  onClick={() => setSearch("")}
                >
                  Clear Search
                </button>
              </section>
            ) : (
              <ToolTable
                tools={filteredTools}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}

            <section
              className="analytics-section"
              aria-label="Inventory analytics"
            >
              <InventoryChart
                tools={tools}
              />

              <RecentActivity
                tools={tools}
              />
            </section>

            <Footer />
          </main>
        </div>
      </div>

      <ToolModal
        open={modalOpen}
        closeModal={closeToolModal}
        refresh={fetchTools}
        tool={selectedTool}
      />

      <DeleteModal
        open={deleteOpen}
        closeModal={closeDeleteModal}
        refresh={fetchTools}
        tool={selectedTool}
      />
    </>
  );
}

export default Dashboard;