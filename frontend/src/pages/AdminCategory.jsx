import { Link, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { IoMdClose, IoMdOpen } from "react-icons/io";
import serviceAPI from "../services/api";
import { MdSaveAlt } from "react-icons/md";

const AdminCategory = () => {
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
    const [alert, setAlert] = useState({
        teks: "",
        show: false,
        productId: "",
    });
    const navigator = useNavigate();
    const [formData, setFormData] = useState({
        ct_id: "",
        ct_name: "",
        ct_code: "",
    });
    const [modal, setModal] = useState(""); // kosong, edit, add, detail

    useEffect(() => {
        (async () => {
            const getData = await serviceAPI.category.get();
            if (getData.status == 401) {
                navigator("/");
            }
            console.log(getData);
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
                ct_id: "",
                ct_name: "",
                ct_code: "",
            });
        }, 500);
    };

    const openModalAdd = () => {
        setModal("add");
    };
    const openModalEdit = ({ ct_id, ct_name, ct_code }) => {
        setFormData({
            ct_id,
            ct_name,
            ct_code,
        });
        setModal("edit");
    };
    const openModalDetail = ({ ct_id, ct_name, ct_code }) => {
        setFormData({
            ct_id,
            ct_name,
            ct_code,
        });
        setModal("detail");
    };

    const handleDelete = async (info, id) => {
        const result = window.confirm(`${info} akan dihapus?`);
        if (result) {
            const fetchDelete = await serviceAPI.category.delete(id);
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
            setTimeout(() => {
                location.reload();
            }, 3000);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { ct_id, ct_code, ...withoutId } = formData;
        let fetchSubmit;
        if (ct_id) {
            // edit
            fetchSubmit = await serviceAPI.category.edit(ct_id, withoutId);
        } else {
            fetchSubmit = await serviceAPI.category.add(withoutId);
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
                        <div className="formulir mb-3" style={{ flex: 1 }}>
                            <label>Name</label>
                            <input
                                type="text"
                                required
                                value={formData.ct_name}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        ct_name: e.target.value,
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
                                <td>{formData.ct_name}</td>
                            </tr>
                            <tr>
                                <td>Code</td>
                                <td>
                                    <div className="px-2">:</div>
                                </td>
                                <td>{formData.ct_code}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="flex justify-between gap-3 items-center">
                <div>
                    <h1 className="text-biru">Our Product Categories</h1>
                    <p className="text-gray-500">Category management</p>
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
                                        <th>Name</th>
                                        <th>Code</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.data.length == 0 ? (
                                        <tr>
                                            <td
                                                colSpan={4}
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
                                                    <td
                                                        style={{
                                                            maxWidth: "10px",
                                                        }}
                                                    >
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
                                                        {p.ct_name}
                                                    </td>
                                                    <td
                                                        style={{
                                                            textWrap: "nowrap",
                                                        }}
                                                    >
                                                        {p.ct_code}
                                                    </td>
                                                    <td
                                                        style={{
                                                            maxWidth: "50px",
                                                        }}
                                                    >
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
                                                                        p.ct_name,
                                                                        p.ct_id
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

export default AdminCategory;
