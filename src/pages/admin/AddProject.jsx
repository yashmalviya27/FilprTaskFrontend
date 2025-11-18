import { useState } from "react";
import api from "../../api/axiosConfig";
import AdminSidebar from "../../components/AdminSidebar";

const AddProject = () => {
    const [data, setData] = useState({
        name: "",
        description: "",
    });

    const [image, setImage] = useState(null);

    const submitProject = async () => {
        if (!data.name || !data.description || !image) {
            alert("Please fill all fields!");
            return;
        }

        const formData = new FormData();
        formData.append("image", image);
        formData.append("name", data.name);
        formData.append("description", data.description);

        await api.post("/admin/projects", formData);

        alert("Project added successfully!");

        window.location.reload();
    };


    return (
        <div className="flex">
            <AdminSidebar />

            <div className="p-10 flex-1 bg-gray-50 min-h-screen">

                <h2 className="text-3xl font-bold mb-6 text-gray-800">Add New Project</h2>

                <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xl">

                    <label className="block mb-2 font-medium text-gray-700">Upload Image</label>
                    <div className="border border-dashed border-gray-400 p-4 rounded-lg text-center mb-5 bg-gray-100">
                        <input
                            type="file"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="cursor-pointer"
                        />
                        {image && (
                            <p className="mt-2 text-green-600 font-semibold">
                                ✔ {image.name}
                            </p>
                        )}
                    </div>

                    <label className="block mb-2 font-medium text-gray-700">Project Name</label>
                    <input
                        className="border p-3 block mb-4 w-full rounded-lg shadow-sm focus:ring focus:ring-blue-300"
                        placeholder="Enter project name..."
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                    />

                    <label className="block mb-2 font-medium text-gray-700">Description</label>
                    <textarea
                        className="border p-3 block w-full mb-6 rounded-lg shadow-sm min-h-[120px] focus:ring focus:ring-blue-300"
                        placeholder="Write project description..."
                        onChange={(e) => setData({ ...data, description: e.target.value })}
                    />
                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg w-full transition-all shadow-md"
                        onClick={submitProject}
                    >
                        Add Project
                    </button>

                </div>
            </div>
        </div>
    );
};

export default AddProject;
