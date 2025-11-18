import React from "react";

const ProjectCard = ({ image, name, description }) => {
  return (
    <div className="bg-white rounded-xl shadow p-2 border hover:shadow-md transition">
      
      <img
        src={image}
        className="rounded-lg w-full h-40 object-cover"
        alt={name}
      />

      <h3 className="mt-4 text-blue-800 font-semibold">{name}</h3>

      <p className="text-gray-500 text-sm mt-1">{description}</p>

      <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-semibold">
        SEE MORE
      </button>
    </div>
  );
};

export default ProjectCard;
