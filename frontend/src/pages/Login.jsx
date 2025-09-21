import { useEffect, useState } from "react";
import {
    FaArrowLeftLong,
    FaArrowRightLong,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import serviceAPI from "../services/api";
// import Cookies from "js_cookie";

const Login = () => {
    const navigator = useNavigate();
    const [showPass, setShowPass] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");

    useEffect(() => {
        setError("");
    }, [formData]);

    const handeSubmit = (e) => {
        e.preventDefault();
        (async () => {
            const fetchLogin = await serviceAPI.auth.login(
                formData.email,
                formData.password
            );
            if (fetchLogin.status != 200) {
                setError(fetchLogin.response.message);
                return;
            }
            window.location.href = "/user";
            // navigator("/user");
        })();
    };

    return (
        <div
            style={{ height: "100%" }}
            className="flex flex-col items-center justify-center"
        >
            <h1 className="text-biru">LOGIN</h1>
            <p className="text-gray-500 mb-7" style={{ fontSize: "small" }}>
                Login to your account
            </p>
            {error && <div className="message mb-3">{error}</div>}
            <form onSubmit={handeSubmit}>
                <div className="mb-3">
                    <p className="text-sm mb-2 text-biru">Email</p>
                    <div className="form-input">
                        <input
                            required
                            type="email"
                            placeholder="restoqu@gmail.com"
                            value={formData.email}
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    email: e.target.value,
                                });
                            }}
                        />
                    </div>
                </div>
                <div className="mb-7">
                    <p className="text-sm mb-2 text-biru">Password</p>
                    <div className="form-input">
                        <input
                            required
                            placeholder="password"
                            type={showPass ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    password: e.target.value,
                                });
                            }}
                        />
                        <span
                            onClick={() => {
                                setShowPass((prev) => !prev);
                            }}
                            className={showPass ? "active" : ""}
                        >
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                </div>
                <button type="submit" className="btn-coklat mx-auto">
                    <p>LOGIN</p>
                    <FaArrowRightLong />
                </button>
            </form>
        </div>
    );
};

export default Login;
