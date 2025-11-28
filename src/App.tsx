import { ToastProvider } from "./component/ui/toastnotify.component";
import MainController from "./controller/main.controller";
import { useEffect } from "react";

function App() {
  useEffect(() => {

  }, []);

  return (
    <ToastProvider>
      <MainController />
    </ToastProvider>
  );

}

export default App;
