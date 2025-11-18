import { useState } from "react";
import api from "../../api/axiosConfig";
import AdminSidebar from "../../components/AdminSidebar";

const AddClient = () => {
  const [data, setData] = useState({
    name: "",
    designation: "",
    description: ""
  });

  const [image, setImage] = useState(null);

  const submitClient = async () => {
    try {
      const fd = new FormData();
      fd.append("image", image);
      fd.append("name", data.name);
      fd.append("designation", data.designation);
      fd.append("description", data.description);

      await api.post("/admin/clients", fd);

      alert("Client added successfully!");

      setData({ name: "", designation: "", description: "" });
      setImage(null);

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error adding client.");
    }
  };

  return (
    <div className="flex">
      <AdminSidebar />

      <div className="p-10 flex-1 bg-gray-50 min-h-screen">

        <h2 className="text-3xl font-bold mb-6 text-gray-800">Add New Client</h2>

        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xl">

          <label className="block mb-2 font-medium text-gray-700">Upload Client Image</label>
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

          <label className="block mb-2 font-medium text-gray-700">Client Name</label>
          <input
            value={data.name}
            className="border p-3 block mb-4 w-full rounded-lg shadow-sm focus:ring focus:ring-blue-300"
            placeholder="Enter client name..."
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />

          <label className="block mb-2 font-medium text-gray-700">Designation</label>
          <input
            value={data.designation}
            className="border p-3 block mb-4 w-full rounded-lg shadow-sm focus:ring focus:ring-blue-300"
            placeholder="Enter client designation..."
            onChange={(e) =>
              setData({ ...data, designation: e.target.value })
            }
          />

          <label className="block mb-2 font-medium text-gray-700">Description</label>
          <textarea
            value={data.description}
            className="border p-3 block w-full mb-6 rounded-lg shadow-sm min-h-[120px] focus:ring focus:ring-blue-300"
            placeholder="Write client description..."
            onChange={(e) =>
              setData({ ...data, description: e.target.value })
            }
          />

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg w-full transition-all shadow-md"
            onClick={submitClient}
          >
            Add Client
          </button>

        </div>
      </div>
    </div>
  );
};

export default AddClient;
