import AdminSidebar from "../../components/AdminSidebar";

const Dashboard = () => {
  return (
    <div className="flex">
      <AdminSidebar />

      <div className="p-10 flex-1">
        <h2 className="text-3xl font-bold">Welcome to Admin Dashboard</h2>
      </div>
    </div>
  );
};

export default Dashboard;
