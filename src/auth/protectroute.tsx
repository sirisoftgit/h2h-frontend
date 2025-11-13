import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./authcontext";
import { useState } from "react";
import Sidebar from "../component/ui/sidebar.component";
import Footer from "../component/ui/footer.component";

interface IProtectedRouteProps {
  permission?: string;
}

const ProtectedRoute: React.FC<IProtectedRouteProps> = ({ permission }) => {
  const Auth = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log(Auth.isAuthenticated);
  if (!Auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permission) {
    //const user  = Auth.getCurrentUser()
    //permission denined
    //return <Navigate to="/unauthorized" replace />;
  }

  return (
    <>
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
          style={{
            position: "absolute",
            top: 0,
            height: "30px",
            width: "100vW",
          }}
        >
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        </div>

        <main
          className={`flex-grow transition-all duration-300 pt-[100px] pb-[30px] max-w-[100vw] ${
            sidebarOpen ? "lg:ml-[270px]" : "ml-0"
          }`}
          style={{ paddingBottom: "30px", maxWidth: "100vW" }}
        >
          <Outlet />
        </main>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            height: "30px",
            width: "100vW",
          }}
        ></div>
        <footer   
          className={`flex-grow transition-all duration-300 pt-[70px] ${
            sidebarOpen ? "ml-[270px]" : "ml-0"
          }`}
        > 
          <Footer variant="full" />  
        </footer>
      </div>
    </>
  );
};

export default ProtectedRoute;
