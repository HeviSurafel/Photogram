import { RouterProvider } from "react-router-dom";
import "./App.css";
import router from "./routes";
import { UseAuthProvider  } from "./context/useAuthContext"; // ✅ Capitalized name

function App() {
  return (
    <UseAuthProvider>
      <RouterProvider router={router} />
    </UseAuthProvider>
  );
}

export default App;
