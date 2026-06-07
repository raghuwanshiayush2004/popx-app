import { useState } from "react";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import AccountSettings from "./pages/AccountSettings";

export default function App() {
  const [page, setPage] = useState("welcome");

  const navigate = (to) => setPage(to);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        width: "375px",
        minHeight: "667px",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
      }}>
        {page === "welcome" && <Welcome navigate={navigate} />}
        {page === "login" && <Login navigate={navigate} />}
        {page === "create" && <CreateAccount navigate={navigate} />}
        {page === "settings" && <AccountSettings navigate={navigate} />}
      </div>
    </div>
  );
}
