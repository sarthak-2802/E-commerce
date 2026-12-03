import {createBrowserRouter, RouterProvider} from "react-router";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import ProductDetails from "./pages/productdetails.jsx";
import Addproduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/EditProduct.jsx";  
import ProductList from "./admin/ProductList.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Home/> },
  { path: "/login", element: <Login/> },
  { path: "/signup", element: <Signup/> },
  { path: "/product/:id", element: <ProductDetails/> },
  { path: "/admin/products/add", element: <Addproduct/> },
  { path: "/admin/products/edit/:id", element: <EditProduct/> },
  { path: "/admin/products", element: <ProductList/> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
