import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-gray-800 text-white p-6">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/admin/add-project">Add Project</Link>
        <Link to="/admin/add-client">Add Client</Link>
        <Link to="/admin/contacts">Contact Data</Link>
        <Link to="/admin/subscribers">Subscribers</Link>
      </nav>
    </div>
  );
};

export default AdminSidebar;
