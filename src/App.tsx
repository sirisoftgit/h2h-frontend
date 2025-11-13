import MainController from "./controller/main.controller";
import { useEffect } from "react";
import { api } from "./service/http.service";


function App() {
  useEffect(() => {
    console.log(process.env.REACT_APP_BE_LINK);
    //I want to test call api here

  }, []);

    return <MainController />;
  
}

export default App;
