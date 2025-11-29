import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./authcontext";
import { useState } from "react";
import Sidebar from "../component/ui/sidebar.component";
import Footer from "../component/ui/footer.component";

interface IProtectedRouteProps {
  permissionCat?: number;
  permissionItem?: number;
}

const ProtectedRoute: React.FC<IProtectedRouteProps> = ({ permissionCat , permissionItem }) => {
  const Auth = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log(Auth.isAuthenticated);
  if (!Auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permissionCat || permissionItem) {
    if(permissionCat){
      if(!Auth.accessibleCategory.includes(permissionCat)){
        return <Navigate to="/403" replace />;
      }
    }
    if(permissionItem){
      if(!Auth.accessibleItem.includes(permissionItem)){
        return <Navigate to="/403" replace />;
      }
    }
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

        </div>
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        <main
          className={`flex-grow transition-all duration-300 pt-[70px] pb-[0px] max-w-[100vw]  ${
            sidebarOpen ? "lg:ml-[270px]" : "ml-0"
          }`}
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
          className={`flex-grow transition-all duration-300  ${
            sidebarOpen ? "lg:ml-[270px]" : "ml-0"
          }`}
        >
          <Footer variant="bar" />
        </footer>
      </div>
    </>
  );
};

export default ProtectedRoute;
