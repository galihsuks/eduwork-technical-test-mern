import { createRoot } from "react-dom/client";
import "./index.css";
import AppAdmin from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import AdminUser from "./pages/AdminUser.jsx";
import AdminCategory from "./pages/AdminCategory.jsx";
import AdminProduct from "./pages/AdminProduct.jsx";
import AdminOrder from "./pages/AdminOrder.jsx";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<AppAdmin />}>
                <Route index element={<Login />} />
                <Route path="user" element={<AdminUser />} />
                <Route path="category" element={<AdminCategory />} />
                <Route path="product" element={<AdminProduct />} />
                <Route path="order" element={<AdminOrder />} />
            </Route>
        </Routes>
    </BrowserRouter>
);
