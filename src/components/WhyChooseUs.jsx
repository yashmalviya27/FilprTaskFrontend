const WhyChooseUs = () => {
  return (
    <section className="w-full px-10 py-20 bg-white text-center relative">

      <h2 className="text-3xl font-bold text-blue-700 mb-2">Why Choose Us?</h2>
      <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">

        <div className="flex flex-col items-center px-4">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 mb-5">
            <i className="fa-solid fa-house text-blue-600 text-2xl"></i>
          </div>

          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            Potential ROI
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            Whether you're selling or buying, our expert guidance ensures
            your investment grows and we help you choose profitable options.
          </p>
        </div>

        <div className="flex flex-col items-center px-4">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 mb-5">
            <i className="fa-solid fa-paint-roller text-blue-600 text-2xl"></i>
          </div>

          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            Design
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            Our interior design experts make the perfect choices, ensuring
            your spaces look modern and appealing.
          </p>
        </div>

        <div className="flex flex-col items-center px-4">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100 mb-5">
            <i className="fa-solid fa-sack-dollar text-blue-600 text-2xl"></i>
          </div>

          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            Marketing
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            Smart pricing, modern marketing plans, and a strong digital
            strategy help maximize your property’s value.
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
