import { DialogProvider } from "./component/ui/dialog.component";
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
        <DialogProvider>
          <MainController />
        </DialogProvider>
      </LoadingProvider>
    </ToastProvider>
  );

}

export default App;
