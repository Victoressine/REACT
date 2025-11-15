import React from 'react'

const Doctor = () => {
  return (
    <>
      {/* Doctor Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-[1000px] mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12 tracking-tight">
            Meet Our Expert Team
          </h2>

          <div className="flex gap-6 flex-wrap justify-center">

            {/* First */}
            <div className="w-[200px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img src="src/assets/Images/Image-2.jpg" alt="Doctor Patrick Jacobson" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Patrick Jacobson</h3>
                <p className="text-gray-600">Dentist</p>
              </div>
            </div>

            {/* Second */}
            <div className="w-[200px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img src="src/assets/Images/Image-3.jpg" alt="Doctor John Smith" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">John Smith</h3>
                <p className="text-gray-600">Orthodontist</p>
              </div>
            </div>

            {/* Third */}
            <div className="w-[200px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img src="src/assets/Images/Image-4.jpg" alt="Doctor Michael Lee" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Michael Lee</h3>
                <p className="text-gray-600">Dental Surgeon</p>
              </div>
            </div>

            {/* Fourth */}
            <div className="w-[200px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <img src="src/assets/Images/Image-5.jpg" alt="Doctor Flex Johnson" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Flex Johnson</h3>
                <p className="text-gray-600">Pediatric Dentist</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default Doctor
