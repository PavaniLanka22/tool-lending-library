import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

import Dashboard from "./pages/Dashboard";

function App() {
  useEffect(() => {
    document.title = "Tool Lending Library";
  }, []);

  return (
    <>
      <Dashboard />

      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={12}
        containerStyle={{
          top: 20,
          right: 20,
        }}
        toastOptions={{
          duration: 3000,

          style: {
            background: "#111827",
            color: "#ffffff",
            borderRadius: "12px",
            padding: "16px",
            fontSize: "14px",
            fontWeight: "500",
            boxShadow:
              "0 12px 32px rgba(0, 0, 0, 0.15)",
          },

          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#ffffff",
            },
          },

          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </>
  );
}

export default App;