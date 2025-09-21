import { Link, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { IoMdClose, IoMdOpen } from "react-icons/io";
import serviceAPI from "../services/api";
import { MdSaveAlt } from "react-icons/md";
import { FaSearch } from "react-icons/fa";

const AdminProduct = () => {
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
    const [search, setSearch] = useState("");
    const [categories, setCategories] = useState([]);
    const navigator = useNavigate();
    const [formData, setFormData] = useState({
        pd_id: "",
        pd_name: "",
        pd_price: "",
        pd_code: "",
        pd_ct_id: "",
        pd_ct_name: "",
    });
    const [modal, setModal] = useState(""); // kosong, edit, add, detail

    useEffect(() => {
        const pagBeforeReload = window.sessionStorage.getItem("pagination");
        const searchBeforeReload = window.sessionStorage.getItem("search");
        let dataBeforeReload = {
            pagination: 1,
            search: "",
        };
        if (pagBeforeReload && Number(pagBeforeReload) > 0) {
            setPagination(Number(pagBeforeReload));
            dataBeforeReload.pagination = Number(pagBeforeReload);
            window.sessionStorage.removeItem("pagination");
        }
        if (searchBeforeReload) {
            setSearch(searchBeforeReload);
            dataBeforeReload.search = searchBeforeReload;
            window.sessionStorage.removeItem("search");
        }

        (async () => {
            let getData = await serviceAPI.category.get();
            if (getData.status == 401) {
                navigator("/");
            }
            if (getData.status == 200) {
                setCategories(getData.response.data);
            }

            getData = await serviceAPI.product.get(
                dataBeforeReload.pagination,
                dataBeforeReload.search
            );
            if (getData.status == 401) {
                navigator("/");
            }
            if (getData.status == 200) {
                setData({
                    data: getData.response.data.products,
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
    }, []);

    useEffect(() => {
        setPesanModal(null);
    }, [formData]);

    const closeModal = () => {
        setModal("");
        setTimeout(() => {
            setFormData({
                pd_id: "",
                pd_name: "",
                pd_price: "",
                pd_code: "",
                pd_ct_id: "",
                pd_ct_name: "",
            });
        }, 500);
    };

    const openModalAdd = () => {
        setModal("add");
    };
    const openModalEdit = ({
        pd_id,
        pd_name,
        pd_price,
        pd_code,
        pd_ct_id,
        category: { ct_name },
    }) => {
        setFormData({
            pd_id,
            pd_name,
            pd_price,
            pd_code,
            pd_ct_id,
            pd_ct_name: ct_name,
        });
        setModal("edit");
    };
    const openModalDetail = ({
        pd_id,
        pd_name,
        pd_price,
        pd_code,
        pd_ct_id,
        category: { ct_name },
    }) => {
        setFormData({
            pd_id,
            pd_name,
            pd_price,
            pd_code,
            pd_ct_id,
            pd_ct_name: ct_name,
        });
        setModal("detail");
    };

    const handleDelete = async (info, id) => {
        const result = window.confirm(`${info} akan dihapus?`);
        if (result) {
            const fetchDelete = await serviceAPI.product.delete(id);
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
                    window.sessionStorage.setItem("search", search);
                    location.reload();
                }, 3000);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { pd_id, pd_name, pd_ct_id, pd_price } = formData;
        let fetchSubmit;
        if (pd_id) {
            // edit
            fetchSubmit = await serviceAPI.product.edit(pd_id, {
                pd_name,
                pd_category: pd_ct_id,
                pd_price,
            });
        } else {
            fetchSubmit = await serviceAPI.product.add({
                pd_name,
                pd_category: pd_ct_id,
                pd_price,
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
            window.sessionStorage.setItem("search", search);
            location.reload();
        }, 3000);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setPagination(1);
        refetchData(1, search);
    };

    const handleChangePagination = (number) => {
        setPagination(number);
        refetchData(number, search);
    };

    const handleDeleteFilter = () => {
        setSearch("");
        setPagination(1);
        refetchData(1, "");
    };

    const refetchData = async (pag, q) => {
        const getData = await serviceAPI.product.get(pag, q);
        if (getData.status == 401) {
            navigator("/");
        }
        if (getData.status == 200) {
            setData({
                data: getData.response.data.products,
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
                        <div className="formulir mb-4" style={{ flex: 1 }}>
                            <label>Name</label>
                            <input
                                type="text"
                                required
                                value={formData.pd_name}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        pd_name: e.target.value,
                                    });
                                }}
                            />
                        </div>
                        <div className="formulir mb-4" style={{ flex: 1 }}>
                            <label>Category</label>
                            <select
                                required
                                value={formData.pd_ct_id}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        pd_ct_id: e.target.value,
                                    });
                                }}
                            >
                                <option value="">-- Pilih kategori --</option>
                                {categories.map((c, ind_c) => (
                                    <option key={ind_c} value={c.ct_id}>
                                        {c.ct_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="formulir mb-4">
                            <label>Price</label>
                            <input
                                type="text"
                                required
                                value={formData.pd_price}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        pd_price: e.target.value,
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
                                <td>Name</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.pd_name}</td>
                            </tr>
                            <tr>
                                <td>Code</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.pd_code}</td>
                            </tr>
                            <tr>
                                <td>Category</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.pd_ct_name}</td>
                            </tr>
                            <tr>
                                <td>Price</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>
                                    Rp{" "}
                                    {formData.pd_price.toLocaleString("id-ID")}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="flex justify-between gap-3 items-center">
                <div>
                    <h1 className="text-biru">Our Products</h1>
                    <p className="text-gray-500">Product management</p>
                </div>
                <button className="btn-coklat" onClick={openModalAdd}>
                    <p>Add</p>
                    <FaPlus />
                </button>
            </div>
            <hr className="my-4" />
            <form onSubmit={handleSearch}>
                <div className="mb-3 flex items-center gap-4">
                    <h5 className="text-ungu">Filter</h5>
                    <div className="form-input">
                        <input
                            required
                            type="text"
                            placeholder="Cari data"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                            }}
                        />
                        <span className={"active"} onClick={handleDeleteFilter}>
                            <IoMdClose />
                        </span>
                    </div>
                    <button className="btn-biru" type="submit">
                        <FaSearch />
                        <p>Cari</p>
                    </button>
                </div>
            </form>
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
                                        <th>Name</th>
                                        <th>Code</th>
                                        <th>Category</th>
                                        <th>Price</th>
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
                                                <tr key={ind_p}>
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
                                                        {p.pd_name}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.pd_code}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.category.ct_name}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        Rp{" "}
                                                        {p.pd_price.toLocaleString(
                                                            "id-ID"
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div className="flex">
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
                                                            <button
                                                                className="btn"
                                                                title="Delete"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        p.pd_name,
                                                                        p.pd_id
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
                                        handleChangePagination(pagination - 1);
                                    }
                                }}
                            >
                                <FaChevronLeft />
                            </span>
                            {numberPag.map((n, ind_n) => (
                                <span
                                    onClick={() => {
                                        handleChangePagination(ind_n + 1);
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
                                        handleChangePagination(pagination + 1);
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

export default AdminProduct;
