import { createBrowserRouter } from "react-router-dom";
import Login from "@/pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Profiles from "./pages/profile";
import CreatePost from "./pages/post";
import MyPhotos from "./pages/myphotos";
import Error from "./pages/error";
import ProtectedRoute from "./components/ui/protected";
const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Home />,
        errorElement: <Error />,
      },
      {
        path: "/profile",
        element: <Profiles />,
        errorElement: <Error />,
      },
      {
        path: "/post",
        element: <CreatePost />,
        errorElement: <Error />,
      },
      {
        path: "/myphotos",
        element: <MyPhotos />,
        errorElement: <Error />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <Error />,
  },
  {
    path: "/signup",
    element: <Signup />,
    errorElement: <Error />,
  },
]);
export default router;
