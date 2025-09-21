import { Link, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaPlus } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { IoMdClose, IoMdOpen } from "react-icons/io";
import serviceAPI, { order } from "../services/api";
import { MdSaveAlt } from "react-icons/md";
import { FaSearch } from "react-icons/fa";

const AdminOrder = () => {
    const [pagination, setPagination] = useState(1);
    const [numberPag, setNumberPag] = useState([]);
    const [data, setData] = useState({
        data: [],
        count: 0,
    });
    const [pesan, setPesan] = useState({
        success: false,
        text: "",
    });

    const [pesanModal, setPesanModal] = useState(null);
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const timeoutRef = useRef(null);
    const [pagProduct, setPagProduct] = useState(1);
    const [numberPagProduct, setNumberPagProduct] = useState([]);

    const navigator = useNavigate();
    const [formData, setFormData] = useState({
        or_id: "",
        or_amount: "",
        or_pd_id: "",
        or_pd_name: "",
        or_pd_price: "",
    });
    const [modal, setModal] = useState(""); // kosong, edit, add, detail

    useEffect(() => {
        const pagBeforeReload = window.sessionStorage.getItem("pagination");
        if (pagBeforeReload && Number(pagBeforeReload) > 0) {
            setPagination(Number(pagBeforeReload));
            window.sessionStorage.removeItem("pagination");
        }
    }, []);

    useEffect(() => {
        (async () => {
            const getData = await serviceAPI.order.get(pagination);
            if (getData.status == 401) {
                navigator("/");
            }
            if (getData.status == 200) {
                setData({
                    data: getData.response.data.orders,
                    count: getData.response.data.count,
                });
                let angka = [];
                for (
                    let i = 1;
                    i <= Math.ceil(getData.response.data.count / 10);
                    i++
                ) {
                    angka.push(i);
                }
                setNumberPag(angka);
            }
        })();
    }, [pagination]);

    useEffect(() => {
        setPesanModal(null);
    }, [formData, search]);

    useEffect(() => {
        if (products != null) {
            const result = products.find(
                (a) => a.pd_name.toLowerCase() == search.toLowerCase()
            );
            if (result) {
                setFormData({
                    ...formData,
                    or_pd_id: result.pd_id,
                    or_pd_name: result.pd_name,
                    or_pd_price: result.pd_price,
                });
            } else {
                setFormData({
                    ...formData,
                    or_pd_id: "",
                    or_pd_name: "",
                    or_pd_price: "",
                });
            }
        }
    }, [search, products]);

    const handleChangeSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setProducts(null);
        timeoutRef.current = setTimeout(() => {
            (async () => {
                let getData = await serviceAPI.product.get(1, value);
                if (getData.status == 401) {
                    navigator("/");
                }
                if (getData.status == 200) {
                    setProducts(getData.response.data.products);
                }
            })();
        }, 500);
    };

    const closeModal = () => {
        setModal("");
        setTimeout(() => {
            setFormData({
                or_id: "",
                or_amount: "",
                or_pd_id: "",
                or_pd_name: "",
                or_pd_price: "",
            });
            setSearch("");
        }, 500);
    };

    const openModalAdd = () => {
        setModal("add");
    };
    const openModalEdit = ({
        or_id,
        or_amount,
        or_pd_id,
        product: { pd_name, pd_price },
    }) => {
        setFormData({
            or_id,
            or_amount,
            or_pd_id,
            or_pd_name: pd_name,
            or_pd_price: pd_price,
        });
        setModal("edit");
    };
    const openModalDetail = ({
        or_id,
        or_amount,
        or_pd_id,
        product: { pd_name, pd_price },
    }) => {
        setFormData({
            or_id,
            or_amount,
            or_pd_id,
            or_pd_name: pd_name,
            or_pd_price: pd_price,
        });
        setModal("detail");
    };

    const handleDelete = async (info, id) => {
        const result = window.confirm(`Pesanan ${info} akan dihapus?`);
        if (result) {
            const fetchDelete = await serviceAPI.order.delete(id);
            if (fetchDelete.status == 401) {
                navigator("/");
            }
            if (fetchDelete.status != 200) {
                setPesan({
                    success: false,
                    text: fetchDelete.response.message,
                });
                return;
            }
            setPesan({
                success: true,
                text: fetchDelete.response.message,
            });
            if (fetchDelete.status == 200) {
                setTimeout(() => {
                    window.sessionStorage.setItem("pagination", pagination);
                    location.reload();
                }, 3000);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { or_id, or_amount, or_pd_id } = formData;
        // return;
        let fetchSubmit;
        if (or_id) {
            // edit
            fetchSubmit = await serviceAPI.order.edit(or_id, {
                or_amount,
            });
        } else {
            fetchSubmit = await serviceAPI.order.add({
                or_amount,
                or_product: or_pd_id,
            });
        }
        if (fetchSubmit.status == 401) {
            navigator("/");
        }
        if (fetchSubmit.status != 200) {
            setPesanModal(fetchSubmit.response.message);
            return;
        }
        closeModal();
        setPesan({
            success: true,
            text: fetchSubmit.response.message,
        });
        setTimeout(() => {
            window.sessionStorage.setItem("pagination", pagination);
            location.reload();
        }, 3000);
    };

    const countTotalPrice = (amount, price) => {
        const result = Number(amount) * Number(price);
        return result.toLocaleString("id-ID");
    };

    function formatDate(isoString) {
        const date = new Date(isoString);
        const months = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "Mei",
            "Jun",
            "Jul",
            "Agu",
            "Sep",
            "Okt",
            "Nov",
            "Des",
        ];
        const day = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const seconds = String(date.getSeconds()).padStart(2, "0");
        return `${day} ${month} ${year} ${hours}:${minutes}:${seconds}`;
    }

    const fixProductNotNullAndSearchComplate = (p, q) => {
        if (products != null) {
            const result = products.find(
                (a) => a.pd_name.toLowerCase() == search.toLowerCase()
            );
            return result ? false : true;
        } else {
            return true;
        }
    };

    return (
        <>
            <div
                className={`modal ${
                    modal == "add" || modal == "edit" ? "show" : ""
                }`}
            >
                <div className="body">
                    <div className="flex justify-between">
                        <h4>{modal == "add" ? "Tambah" : "Edit"} Data</h4>
                        <button
                            onClick={closeModal}
                            className="text-gray-400 hover:text-gray-900"
                        >
                            <IoMdClose />
                        </button>
                    </div>
                    <hr className="my-4" />
                    <form onSubmit={handleSubmit}>
                        {pesanModal && (
                            <div className="bg-red-100 text-sm text-red-700 py-3 px-5 rounded-lg mb-3">
                                {pesanModal}
                            </div>
                        )}
                        {modal == "add" && (
                            <>
                                <div
                                    className="formulir mb-4"
                                    style={{ flex: 1 }}
                                >
                                    <label>Product</label>
                                    <input
                                        type="text"
                                        required
                                        value={search}
                                        onChange={handleChangeSearch}
                                    />
                                </div>
                                {search &&
                                    fixProductNotNullAndSearchComplate(
                                        products,
                                        search
                                    ) && (
                                        <div
                                            className="mb-4"
                                            style={{
                                                maxHeight: "120px",
                                                overflowY: "auto",
                                            }}
                                        >
                                            {products == null ? (
                                                <p
                                                    className="text-gray-400"
                                                    style={{ fontSize: "12px" }}
                                                >
                                                    Loading ...
                                                </p>
                                            ) : (
                                                <>
                                                    {products.map(
                                                        (p, ind_p) => (
                                                            <div
                                                                key={ind_p}
                                                                style={{
                                                                    cursor: "pointer",
                                                                    fontSize:
                                                                        "12px",
                                                                }}
                                                                className="py-1 text-gray-700 hover:px-3 hover:bg-amber-100 hover:text-amber-900 duration-200"
                                                                onClick={() => {
                                                                    setSearch(
                                                                        p.pd_name
                                                                    );
                                                                    setFormData(
                                                                        {
                                                                            ...formData,
                                                                            or_pd_id:
                                                                                p.pd_id,
                                                                            or_pd_name:
                                                                                p.pd_name,
                                                                            or_pd_price:
                                                                                p.pd_price,
                                                                        }
                                                                    );
                                                                }}
                                                            >
                                                                {p.pd_name}
                                                            </div>
                                                        )
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    )}
                            </>
                        )}
                        <div className="formulir mb-4" style={{ flex: 1 }}>
                            <label>Amount</label>
                            <input
                                type="number"
                                required
                                value={formData.or_amount}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        or_amount: e.target.value,
                                    });
                                }}
                            />
                        </div>
                        <div className="flex justify-center items-center">
                            <button
                                type="submit"
                                className="btn-coklat"
                                style={{ width: "300px" }}
                            >
                                <p>Save</p>
                                <MdSaveAlt />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div className={`modal ${modal == "detail" ? "show" : ""}`}>
                <div className="body">
                    <div className="flex justify-between">
                        <h4>Detail Data</h4>
                        <button
                            onClick={closeModal}
                            className="text-gray-400 hover:text-gray-900"
                        >
                            <IoMdClose />
                        </button>
                    </div>
                    <hr className="my-4" />
                    <table style={{ fontSize: "12px" }}>
                        <tbody>
                            <tr>
                                <td>Product</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.or_pd_name}</td>
                            </tr>
                            <tr>
                                <td>Amount</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.or_amount}</td>
                            </tr>
                            <tr>
                                <td>Total</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>
                                    {countTotalPrice(
                                        formData.or_amount,
                                        formData.or_pd_price
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="flex justify-between gap-3 items-center">
                <div>
                    <h1 className="text-biru">Our Orders</h1>
                    <p className="text-gray-500">Order management</p>
                </div>
                <button className="btn-coklat" onClick={openModalAdd}>
                    <p>Add</p>
                    <FaPlus />
                </button>
            </div>
            <hr className="my-4" />
            <div style={{ flex: 1, position: "relative" }}>
                <div
                    style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        // overflowY: "scroll",
                    }}
                >
                    {pesan.text && (
                        <div
                            className={`${
                                pesan.success
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                            } text-sm py-3 px-5 rounded-lg mb-3`}
                        >
                            {pesan.text}
                        </div>
                    )}
                    <div
                        className="mb-3"
                        style={{ flex: 1, position: "relative" }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                overflowY: "scroll",
                            }}
                        >
                            <table className="table-admin">
                                <thead>
                                    <tr>
                                        <th>No</th>
                                        <th>Product</th>
                                        <th>Amount</th>
                                        <th>Total</th>
                                        <th>Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.data.length == 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="text-center"
                                                style={{
                                                    fontSize: "10px",
                                                    opacity: 0.5,
                                                }}
                                            >
                                                No data yet
                                            </td>
                                        </tr>
                                    ) : (
                                        <>
                                            {data.data.map((p, ind_p) => (
                                                <tr
                                                    key={ind_p}
                                                    className={
                                                        p.product
                                                            ? ""
                                                            : "text-gray-300"
                                                    }
                                                >
                                                    <td>
                                                        {ind_p +
                                                            1 +
                                                            (pagination - 1) *
                                                                10}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.product
                                                            ? p.product.pd_name
                                                            : "Produk telah dihapus"}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.or_amount}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                            fontStyle: p.product
                                                                ? "normal"
                                                                : "italic",
                                                        }}
                                                    >
                                                        {p.product
                                                            ? countTotalPrice(
                                                                  p.or_amount,
                                                                  p.product
                                                                      .pd_price
                                                              )
                                                            : "Undefined"}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {formatDate(
                                                            p.or_created_at
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div className="flex justify-center">
                                                            {p.product && (
                                                                <>
                                                                    <Link
                                                                        className="btn"
                                                                        title="Detail"
                                                                        onClick={() =>
                                                                            openModalDetail(
                                                                                p
                                                                            )
                                                                        }
                                                                    >
                                                                        <IoMdOpen />
                                                                    </Link>
                                                                    <Link
                                                                        className="btn"
                                                                        title="Edit"
                                                                        onClick={() =>
                                                                            openModalEdit(
                                                                                p
                                                                            )
                                                                        }
                                                                    >
                                                                        <FiEdit3 />
                                                                    </Link>
                                                                </>
                                                            )}
                                                            <button
                                                                className="btn"
                                                                title="Delete"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        p.product
                                                                            ? p
                                                                                  .product
                                                                                  .pd_name
                                                                            : "ini",
                                                                        p.or_id
                                                                    )
                                                                }
                                                            >
                                                                <RiDeleteBin2Line />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <div className="pagination gap-3">
                            <span
                                className="item"
                                onClick={() => {
                                    if (pagination > 1) {
                                        setPagination(pagination - 1);
                                    }
                                }}
                            >
                                <FaChevronLeft />
                            </span>
                            {numberPag.map((n, ind_n) => (
                                <span
                                    onClick={() => {
                                        setPagination(ind_n + 1);
                                    }}
                                    className={`item ${
                                        ind_n + 1 == pagination ? "active" : ""
                                    }`}
                                    key={ind_n}
                                >
                                    {n}
                                </span>
                            ))}
                            <span
                                className="item"
                                onClick={() => {
                                    if (
                                        pagination < Math.ceil(data.count / 10)
                                    ) {
                                        setPagination(pagination + 1);
                                    }
                                }}
                            >
                                <FaChevronRight />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminOrder;
