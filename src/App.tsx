import { useLocation, useNavigate } from "react-router-dom";
import MainController from "./controller/main.controller";
import { Footer, Sidebar } from "./component/ui";
import { useEffect, useState } from "react";
import { api } from "./service/http.service";
import "./App.css";
import LoginPage from "./view/auth/login";

function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    console.log(process.env.REACT_APP_BE_LINK);
    //I want to test call api here
    api
      .post("/test", { test: "test" })
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const isLoginPage = location.pathname === "/login";

    return <MainController />;
  
}

export default App;
