import React, { useState } from "react";
import api from "../api/axiosConfig"; // <-- make sure this path is correct

function Footer() {
    const [sub, setSub] = useState({ email: "" });

    const submitClient = async () => {
        try {
            await api.post("users/addsubscribed", {
                email: sub.email
            });

            alert("Subscribed Successfully!");
            setSub({ email: "" });
        } catch (error) {
            console.log(error);
            alert("Error subscribing.");
        }
    };

    return (
        <footer className="w-full">

            <div
                className="w-full h-[250px] bg-cover bg-center flex flex-col justify-center items-center text-white px-4"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
                }}
            >
                <h2 className="text-xl md:text-2xl font-semibold text-center max-w-2xl">
                    Learn more about our listing process, as well as our additional staging and design work.
                </h2>

                <button className="mt-5 bg-white text-blue-600 font-semibold px-6 py-2 rounded-md shadow hover:scale-105 transition">
                    LEARN MORE
                </button>
            </div>

            <div className="w-full bg-blue-600 text-white py-6 px-4">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">

                    <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium">
                        <li className="cursor-pointer hover:underline">Home</li>
                        <li className="cursor-pointer hover:underline">Services</li>
                        <li className="cursor-pointer hover:underline">Projects</li>
                        <li className="cursor-pointer hover:underline">Testimonials</li>
                        <li className="cursor-pointer hover:underline">Contact</li>
                    </ul>

                    <div className="flex bg-white rounded-md overflow-hidden w-full max-w-md">
                        <input
                            type="email"
                            placeholder="Enter Email Address"
                            value={sub.email}
                            onChange={(e) =>
                                setSub({ ...sub, email: e.target.value })
                            }
                            className="flex-1 px-4 py-2 outline-none text-black"
                        />
                        <button
                            className="bg-blue-700 text-white px-5 py-2 font-medium hover:bg-blue-800"
                            onClick={submitClient}
                        >
                            Subscribe
                        </button>
                    </div>

                </div>
            </div>
            <div className="w-full bg-[#1d1d1f] text-white py-8 px-4">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-gray-400">
                        All Rights Reserved 2025
                    </p>

                    <div className="flex items-center space-x-2">
                        <span className="text-white text-xl font-bold">Real</span>
                        <span className="text-blue-400 text-xl font-bold">trust</span>
                    </div>

                    <div className="flex gap-4 text-gray-300">
                        <span className="hover:text-white cursor-pointer">🐦</span>
                        <span className="hover:text-white cursor-pointer">📘</span>
                        <span className="hover:text-white cursor-pointer">📸</span>
                        <span className="hover:text-white cursor-pointer">🔗</span>
                    </div>

                </div>
            </div>

        </footer>
    );
}

export default Footer;
