import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import AdminSidebar from "../../components/AdminSidebar";

const ContactData = () => {
    const [list, setList] = useState([]);

    useEffect(() => {
        api.get("admin/inquiries")
            .then(res => setList(res.data))
            .catch(err => console.log("Error:", err));
    }, []);

    return (
        <div className="flex w-full">
            <AdminSidebar />

            <div className="p-10 flex-1">
                <h2 className="text-2xl font-bold mb-6">Contact Form Data</h2>

                <table className="w-full border">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-2 border text-left">Name</th>
                            <th className="p-2 border text-left">Email</th>
                            <th className="p-2 border text-left">Phone</th>
                            <th className="p-2 border text-left">City</th>
                            <th className="p-2 border text-left">Submitted On</th>
                        </tr>
                    </thead>

                    <tbody>
                        {list.map((i) => (
                            <tr key={i._id}>
                                <td className="p-2 border">{i.name}</td>
                                <td className="p-2 border">{i.email}</td>
                                <td className="p-2 border">{i.phone}</td>
                                <td className="p-2 border">{i.City}</td>
                                <td className="p-2 border">
                                    {new Date(i.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );

};

export default ContactData;
