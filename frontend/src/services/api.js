import Cookies from "js-cookie";

const API_URL = `${import.meta.env.VITE_URL_BACKEND}`;
const token = Cookies.get("token");

export const auth = {
    login: async (email, password) => {
        try {
            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            const resJson = await res.json();
            if (res.status == 200) {
                Cookies.set("token", resJson.data.token);
            }
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    logout: async () => {
        try {
            Cookies.remove("token");
            return {
                status: 200,
                response: {
                    message: "Berhasil logout",
                },
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
};

//#region  USER
export const user = {
    add: async (payload) => {
        try {
            const res = await fetch(`${API_URL}/api/user`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    get: async (id) => {
        try {
            const res = await fetch(
                `${API_URL}/api/user${id ? `/${id}` : ""}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    me: async () => {
        try {
            const res = await fetch(`${API_URL}/api/user/me`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    edit: async (id, payload) => {
        try {
            const res = await fetch(`${API_URL}/api/user/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    delete: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/user/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
};
//#endregion

//#region CATEGORY
export const category = {
    add: async (payload) => {
        try {
            const res = await fetch(`${API_URL}/api/category`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    get: async (id) => {
        try {
            const res = await fetch(
                `${API_URL}/api/category${id ? `/${id}` : ""}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    edit: async (id, payload) => {
        try {
            const res = await fetch(`${API_URL}/api/category/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    delete: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/category/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
};
//#endregion

//#region PRODUCT
export const product = {
    add: async (payload) => {
        try {
            const res = await fetch(`${API_URL}/api/product`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    getById: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/product/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    get: async (pag = 1, query = "") => {
        try {
            const res = await fetch(
                `${API_URL}/api/product?pag=${pag}&q=${query}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    edit: async (id, payload) => {
        try {
            const res = await fetch(`${API_URL}/api/product/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    delete: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/product/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
};
//#endregion

//#region ORDER
export const order = {
    add: async (payload) => {
        try {
            const res = await fetch(`${API_URL}/api/order`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    getById: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/order/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    get: async (pag = 1) => {
        try {
            const res = await fetch(`${API_URL}/api/order?pag=${pag}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    edit: async (id, payload) => {
        try {
            const res = await fetch(`${API_URL}/api/order/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
    delete: async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/order/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const resJson = await res.json();
            return {
                status: res.status,
                response: resJson,
            };
        } catch (err) {
            console.error("Request error:", err);
            return {
                status: 500,
                response: {
                    message: err.message,
                },
            };
        }
    },
};
//#endregion

export default {
    auth,
    user,
    category,
    product,
    order,
};
