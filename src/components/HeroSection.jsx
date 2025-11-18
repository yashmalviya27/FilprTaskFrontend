import { useState } from "react";
import api from "../api/axiosConfig";

const HeroSection = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    City: ""
  });

  const onSubmitinquiry = async () => {
    try {
      if (!data.name || !data.email || !data.phone || !data.City) {
        alert("Please fill all fields!");
        return;
      }
      await api.post("/users/inquiry", data);

      alert("Inquiry submitted successfully!");

      setData({
        name: "",
        email: "",
        phone: "",
        City: ""
      });
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Error adding inquiry.");
    }
  };

  return (
    <section
      className="w-full h-screen bg-cover bg-center flex items-center px-10"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80')`,
      }}
    >
      <div className="flex-1 text-white font-bold">
        <h1 className="text-5xl leading-tight drop-shadow-lg">
          Consultation, <br />
          Design, <br />
          & Marketing
        </h1>
      </div>

      <div className="flex justify-end flex-1">
        <div className="bg-[#1f3c88cc] backdrop-blur-md p-10 rounded-xl w-full max-w-sm shadow-xl">
          <h2 className="text-white text-2xl font-semibold mb-6 text-center">
            Get a Free Consultation
          </h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white placeholder-gray-300 outline-none"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Enter Email Address"
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white placeholder-gray-300 outline-none"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />

            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white placeholder-gray-300 outline-none"
              value={data.phone}
              onChange={(e) => setData({ ...data, phone: e.target.value })}
            />

            <input
              type="text"
              placeholder="Area / City"
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white placeholder-gray-300 outline-none"
              value={data.City}
              onChange={(e) => setData({ ...data, City: e.target.value })}
            />
          </div>

          <button
            className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg shadow-md transition"
            onClick={onSubmitinquiry}
          >
            Get Quick Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
