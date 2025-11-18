import React from "react";

const ClientCard = ({ item }) => {
    return (
        <div className="bg-white border rounded-2xl p-5 shadow-md hover:shadow-lg transition">
            <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
            />

            <p className="text-gray-600 text-sm">{item.review}</p>

            <h3 className="mt-4 font-semibold text-blue-700">{item.name}</h3>

            <span className="text-gray-400 text-xs">{item.position}</span>
        </div>
    );
};

export default ClientCard;
