import React from 'react'

const ServiceTwo = () => {
  return (
    <section className="py-16 bg-white">
    <div className="w-[1000px] mx-auto px-6">
      <div className="text-center flex gap-6 flex-wrap justify-center">

        {/* First */}
        <div
          className="w-[200px] bg-gradient-to-b from-gray-50 to-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <i className="fa fa-medkit text-indigo-600 text-5xl mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-800">Teeth Whitening</h3>
        </div>

        {/* Second */}
        <div
          className="w-[200px] bg-gradient-to-b from-gray-50 to-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <i className="fa fa-smile-o text-indigo-600 text-5xl mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-800">Teeth Cleaning</h3>
        </div>

        {/* Third */}
        <div
          className="w-[200px] bg-gradient-to-b from-gray-50 to-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <i className="fa fa-gears text-indigo-600 text-5xl mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-800">Quality Brackets</h3>
        </div>

        {/* Fourth */}
        <div
          className="w-[200px] bg-gradient-to-b from-gray-50 to-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <i className="fa fa-plus-square text-indigo-600 text-5xl mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-800">Dental Implants</h3>
        </div>
      </div>
    </div>
  </section>

  )
}

export default ServiceTwo