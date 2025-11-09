import { useLocation } from "react-router-dom";
import MainController from "./controller/main.controller";

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        backgroundColor: "#DADADA",
        position: "relative",
      }}
    >
      {!isLoginPage && (
        <nav
          style={{
            position: "absolute",
            top: 0,
            height: "30px",
            width: "100vw",
            backgroundColor: "#4600a7ff",
          }}
        ></nav>
      )}

      <main
        style={{
          paddingTop: isLoginPage ? "0" : "30px",
          paddingBottom: isLoginPage ? "0" : "30px",
        }}
      >
        <MainController />
      </main>

      {!isLoginPage && (
        <footer
          style={{
            position: "absolute",
            bottom: 0,
            height: "30px",
            width: "100vw",
            backgroundColor: "#d10000ff",
          }}
        ></footer>
      )}
    </div>
  );
}

export default App;
