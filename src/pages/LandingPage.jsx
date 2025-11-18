import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import ProjectCard from "../components/ProjectCard";
import ClientCard from "../components/ClientCard";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection ";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";

const LandingPage = () => {
    const [clientData, setClientData] = useState([]);
    const [list, setList] = useState([]);

    useEffect(() => {
        api.get("users/getprojects")   
            .then(res => setList(res.data))
            .catch(err => console.log("Error:", err));
        api.get("users/getclients")   
            .then(res => setClientData(res.data))
            .catch(err => console.log("Error:", err));
    }, []);

    return (
        <div>
            <Navbar />
            <HeroSection />
            <AboutSection />
            <WhyChooseUs />
            <section className="w-full py-20 bg-white relative overflow-hidden">

                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-40"></div>
                <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-100 rounded-full opacity-30"></div>

                <div className="max-w-6xl mx-auto px-4">

                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative">

                        <div className="relative">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTydcZQmEqDq6ug3pbk_-1U6U1H0jIpnoT9Dw&s=250x180"
                                alt="img1"
                                className="rounded-xl shadow-md"
                            />

                            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-4 border-orange-500 rounded-sm"></div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbTHjo5qawPbeesn8XSWu4AypHWN5FSBKl8Q&s=320x220"
                                alt="img2"
                                className="rounded-xl shadow-md"
                            />

                            <div className="absolute -top-3 -left-3 w-10 h-10 border-4 border-blue-500 rounded-sm"></div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTydcZQmEqDq6ug3pbk_-1U6U1H0jIpnoT9Dw&s=250x180"
                                alt="img3"
                                className="rounded-xl shadow-md"
                            />

                            <div className="absolute -top-2 -right-2 w-8 h-8 border-4 border-orange-500 rounded-sm"></div>
                        </div>

                    </div>

                </div>
            </section>
    
            <section className="w-full py-16 bg-white text-center px-4">
             
                <h2 className="text-3xl font-semibold text-blue-600">About Us</h2>

              
                <div className="w-20 h-1 bg-blue-500 mx-auto mt-3 rounded-full"></div>

                <p className="mt-6 max-w-2xl mx-auto text-gray-600 leading-relaxed text-sm md:text-base">
                    Fifteen years of experience in real estate, excellent customer service and a
                    commitment to work hard, listen and follow through. We provide quality services to
                    build relationships with clients and, more importantly, maintain those relationships
                    by communicating effectively.
                </p>

                <button className="mt-8 px-8 py-2 border border-blue-500 text-blue-600 rounded-md hover:bg-blue-500 hover:text-white transition">
                    LEARN MORE
                </button>
            </section>
   
            <section className="w-full py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-800">Our Projects</h2>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        We know what buyers are looking for and suggest projects that will bring
                        clients top dollar for the sale of their homes.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
                        {list.map((i) => (
                            <ProjectCard
                                key={i._id}
                                image={i.image}
                                name={i.name}
                                description={i.description}
                            />
                        ))
                        }
                    </div>

                </div>
            </section>
 
            <section className="w-full py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
                        Happy Clients
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
                        {clientData.map((item, index) => (
                            <ClientCard key={index} item={item} />
                        ))}
                    </div>

                </div>
            </section>
            <Footer />
        </div>
    );
};

export default LandingPage;
