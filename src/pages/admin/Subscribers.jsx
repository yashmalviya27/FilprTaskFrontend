import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import AdminSidebar from "../../components/AdminSidebar";

const Subscribers = () => {
    const [list, setList] = useState([]);

    useEffect(() => {
        api.get("admin/getSubscriptions")
            .then(res => setList(res.data))
            .catch(err => console.log("Error fetching subscriptions:", err));
    }, []);
console.log(list);

    return (
        <div className="flex">
            <AdminSidebar />

            <div className="p-10 flex-1">
                <h2 className="text-2xl font-bold mb-6">Newsletter Subscribers</h2>

                <table className="w-full border">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-2 border">Email</th>
                        </tr>
                    </thead>

                    <tbody>
                        {list?.map((i) => (
                            <tr key={i._id}>
                                <td className="p-2 border">{i.email}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default Subscribers;
