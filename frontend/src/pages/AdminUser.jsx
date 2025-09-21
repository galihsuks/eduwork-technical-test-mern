import { Link, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { IoMdClose, IoMdOpen } from "react-icons/io";
import serviceAPI from "../services/api";
import { MdSaveAlt } from "react-icons/md";

const AdminUser = () => {
    const [pagination, setPagination] = useState(1);
    const [numberPag, setNumberPag] = useState([]);
    const [data, setData] = useState({
        data: [],
        count: 0,
    });
    const [pesan, setPesan] = useState(null);
    const [pesanModal, setPesanModal] = useState(null);
    const [search, setSearch] = useState("");
    const navigator = useNavigate();
    const [formData, setFormData] = useState({
        us_id: "",
        us_name: "",
        us_password: "",
        us_email: "",
        us_phone_number: "",
        us_address: "",
    });
    const [modal, setModal] = useState(""); // kosong, edit, add, detail

    useEffect(() => {
        (async () => {
            const getData = await serviceAPI.user.get();
            if (getData.status == 401) {
                navigator("/");
            }
            if (getData.status == 200) {
                setData({
                    data: getData.response.data,
                    count: getData.response.data.length,
                });
            }
        })();
    }, [pagination]);

    useEffect(() => {
        setPesanModal(null);
    }, [formData]);

    const closeModal = () => {
        setModal("");
        setTimeout(() => {
            setFormData({
                us_id: "",
                us_name: "",
                us_password: "",
                us_email: "",
                us_phone_number: "",
                us_address: "",
            });
        }, 500);
    };

    const openModalAdd = () => {
        setModal("add");
    };
    const openModalEdit = ({
        us_id,
        us_name,
        us_email,
        us_phone_number,
        us_address,
    }) => {
        setFormData({
            us_id,
            us_name,
            us_email,
            us_password: "",
            us_phone_number,
            us_address,
        });
        setModal("edit");
    };
    const openModalDetail = ({
        us_id,
        us_name,
        us_email,
        us_phone_number,
        us_address,
    }) => {
        setFormData({
            us_id,
            us_name,
            us_email,
            us_password: "",
            us_phone_number,
            us_address,
        });
        setModal("detail");
    };

    const handleDelete = async (info, id) => {
        const result = window.confirm(`${info} akan dihapus?`);
        if (result) {
            const fetchDelete = await serviceAPI.user.delete(id);
            if (fetchDelete.status == 401) {
                navigator("/");
            }
            setPesan(fetchDelete.response.message);
            if (fetchDelete.status == 200) {
                setTimeout(() => {
                    location.reload();
                }, 3000);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...formData };
        if (payload.us_password == "") {
            delete payload.us_password;
        }
        const { us_id, ...withoutId } = payload;
        let fetchSubmit;
        if (payload.us_id) {
            // edit
            fetchSubmit = await serviceAPI.user.edit(payload.us_id, withoutId);
        } else {
            fetchSubmit = await serviceAPI.user.add(withoutId);
        }
        if (fetchSubmit.status == 401) {
            navigator("/");
        }
        if (fetchSubmit.status != 200) {
            setPesanModal(fetchSubmit.response.message);
            return;
        }
        closeModal();
        setPesan(fetchSubmit.response.message);
        setTimeout(() => {
            location.reload();
        }, 3000);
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
                        <div
                            className="flex gap-5 mb-4"
                            style={{ width: "100%" }}
                        >
                            <div className="formulir" style={{ flex: 1 }}>
                                <label>Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.us_name}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            us_name: e.target.value,
                                        });
                                    }}
                                />
                            </div>
                            <div className="formulir" style={{ flex: 1 }}>
                                <label>Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.us_email}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            us_email: e.target.value,
                                        });
                                    }}
                                />
                            </div>
                        </div>
                        <div
                            className="flex gap-5 mb-4"
                            style={{ width: "100%" }}
                        >
                            <div className="formulir" style={{ flex: 1 }}>
                                <label>Password</label>
                                <input
                                    type="text"
                                    required={modal == "add" ? true : false}
                                    value={formData.us_password}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            us_password: e.target.value,
                                        });
                                    }}
                                />
                            </div>
                            <div className="formulir" style={{ flex: 1 }}>
                                <label>Phone Number</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.us_phone_number}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            us_phone_number: e.target.value,
                                        });
                                    }}
                                />
                            </div>
                        </div>
                        <div className="formulir mb-4">
                            <label>Address</label>
                            <input
                                type="text"
                                required
                                value={formData.us_address}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        us_address: e.target.value,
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
                                <td>{formData.us_name}</td>
                            </tr>
                            <tr>
                                <td>Email</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.us_email}</td>
                            </tr>
                            <tr>
                                <td>Phone Number</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.us_phone_number}</td>
                            </tr>
                            <tr>
                                <td>Address</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.us_address}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="flex justify-between gap-3 items-center">
                <div>
                    <h1 className="text-biru">Our Users</h1>
                    <p className="text-gray-500">User management</p>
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
                    {pesan && (
                        <div className="bg-green-100 text-sm text-green-700 py-3 px-5 rounded-lg mb-3">
                            {pesan}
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
                                        <th>Email</th>
                                        <th>Phone Number</th>
                                        <th>Address</th>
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
                                                        {p.us_name}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.us_email}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.us_phone_number}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.us_address}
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
                                                                        p.us_name,
                                                                        p.us_id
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
                </div>
            </div>
        </>
    );
};

export default AdminUser;
