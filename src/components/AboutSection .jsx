const AboutSection = () => {
  return (
    <section className="w-full px-10 py-20 bg-white relative overflow-hidden">

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            Not Your Average Realtor
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Real realtors are experts in showcasing property, personalized
            marketing design, and strategic planning to get the best home-selling
            value within the market.
          </p>
        </div>

        <div className="flex-1 flex justify-center relative">
    
          <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg border-4 border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1593113598332-8d3e5c6f0acd?auto=format&fit=crop&w=400&q=80"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-4 border-gray-100 absolute -right-6 -top-6">
            <img
              src="https://images.unsplash.com/photo-1560520030-2a9c036697a0?auto=format&fit=crop&w=400&q=80"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-36 h-36 rounded-full overflow-hidden shadow-md border-4 border-gray-100 absolute -right-4 bottom-0">
            <img
              src="https://images.unsplash.com/photo-1581091015648-09f6d7bfffd6?auto=format&fit=crop&w=400&q=80"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute top-10 left-20 w-5 h-5 bg-blue-600 rounded-full"></div>
      <div className="absolute top-40 left-10 w-4 h-4 bg-gray-300 rounded-full"></div>
      <div className="absolute bottom-20 left-40 w-4 h-4 bg-orange-500 rounded-full"></div>
    </section>
  );
};

export default AboutSection;
