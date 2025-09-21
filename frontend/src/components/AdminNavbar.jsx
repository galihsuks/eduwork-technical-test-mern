import { Link, useLocation, useNavigate } from "react-router-dom";
import { MdFastfood } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import { FaArrowRightLong, FaUsers } from "react-icons/fa6";
import { BiSolidCategoryAlt } from "react-icons/bi";
import serviceAPI from "../services/api";

const AdminNavbar = () => {
    const navigator = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        (async () => {
            const fetchLogout = await serviceAPI.auth.logout();
            if (fetchLogout.status != 200) {
                console.error(fetchLogout.response.message);
                return;
            }
            window.location.href = "/";
        })();
    };

    const checkActivePath = (path) => {
        if (location.pathname.includes(path)) return "active";
        else return "";
    };

    if (location.pathname != "/") {
        return (
            <div className="admin-navbar">
                <h3 className="mb-4">
                    Admin
                    <br />
                    App
                </h3>
                <hr className="my-6" />
                <div className="flex flex-col gap-3" style={{ flex: 1 }}>
                    <Link
                        to={"/user"}
                        className={`item ${checkActivePath("user")}`}
                    >
                        <FaUsers />
                        <p>Users</p>
                    </Link>
                    <Link
                        to={"/category"}
                        className={`item ${checkActivePath("category")}`}
                    >
                        <BiSolidCategoryAlt />
                        <p>Categories</p>
                    </Link>
                    <Link
                        to={"/product"}
                        className={`item ${checkActivePath("product")}`}
                    >
                        <MdFastfood />
                        <p>Products</p>
                    </Link>
                    <Link
                        to={"/order"}
                        className={`item ${checkActivePath("order")}`}
                    >
                        <TbTruckDelivery />
                        <p>Orders</p>
                    </Link>
                </div>
                <hr className="my-6" />
                <button
                    className="btn-putih mt-4"
                    onClick={() => {
                        handleLogout();
                    }}
                >
                    <p>LOGOUT</p>
                    <FaArrowRightLong />
                </button>
            </div>
        );
    }
};
export default AdminNavbar;
