<<<<<<< HEAD
import { useLocation } from "react-router-dom";
import MainController from "./controller/main.controller";
import { Footer, Sidebar } from "./component/ui";
import { useEffect, useState } from "react";

function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    console.log(process.env.REACT_APP_BE_LINK);
  }, []);

  const isLoginPage = location.pathname === "/login";

=======
import { useEffect } from 'react';
import './App.css';
import MainController from './controller/main.controller';
import { api } from './service/http.service';

function App() {
  useEffect(()=>{
    console.log(process.env.REACT_APP_BE_LINK)
    //I want to test call api here
    api.post("/test",{test:'test'}).then((res)=>{
      console.log(res)
    }).catch(err=>{
      console.error(err)
    })
  },[])
>>>>>>> pre
  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        minWidth: "100vW",
        backgroundColor: "#DADADA",
        position: "relative",
      }}
    >
      <div
        style={{ position: "absolute", top: 0, height: "30px", width: "100vW" }}
      >
        {!isLoginPage && (
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        )}
      </div>

      <main>
        <MainController />
      </main>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          height: "30px",
          width: "100vW",
        }}
      >
        {!isLoginPage && <Footer variant="full" />}
      </div>
    </div>
  );
}

export default App;
