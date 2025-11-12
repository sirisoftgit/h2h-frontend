import { useLocation, useNavigate } from "react-router-dom";
import MainController from "./controller/main.controller";
import { useEffect } from "react";
import { api } from "./service/http.service";
import "./App.css";

function App() {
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

    return <MainController />;
  
}

export default App;
