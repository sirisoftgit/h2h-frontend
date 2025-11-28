import { LoadingProvider } from "./component/ui/loading.component";
import { ToastProvider } from "./component/ui/toastnotify.component";
import MainController from "./controller/main.controller";
import { useEffect } from "react";

function App() {
  useEffect(() => {

  }, []);

  return (
    <ToastProvider>
      <LoadingProvider>
        <MainController />
      </LoadingProvider>
    </ToastProvider>
  );

}

export default App;
