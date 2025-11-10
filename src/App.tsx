import { useLocation } from "react-router-dom";
import MainController from "./controller/main.controller";
import { Footer, Sidebar } from "./component/ui";
import { useState } from "react";

function App() {
  const location = useLocation();
  const [sidebarOpen,setSidebarOpen] = useState("");
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="App flex flex-col min-h-screen bg-[#DADADA] relative">
      {!isLoginPage && <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />}

      <main
        style={{
          paddingTop: isLoginPage ? "0" : "30px",
          paddingBottom: isLoginPage ? "0" : "30px",
        }}
      >
        <MainController />
      </main>

      {!isLoginPage && (
        <Footer variant="full" />
      )}
    </div>
  );
}

export default App;
