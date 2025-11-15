import React from 'react'

const Hero = () => {
  return (
   <> 
   <section
      className="bg-[url('src/assets/Images/Image-1.jpg')] relative bg-cover bg-no-repeat pt-20 pb-20">
    
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-black/50"></div>


      {/* Content Container */}
      <div className="relative z-10 mx-auto px-6">
        <div className="text-white m mx-auto text-center">
          <h1 className="text-5xl font-extrabold leading-tight drop-shadow-md">
            Modern Dentistry in a Calm Environment
          </h1>

          <p className="mt-4 text-lg text-gray-200">
            A small river named Duden flows by their place, providing a serene backdrop for your dental care.
          </p>

          <button
            className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md hover:from-indigo-700 hover:to-blue-700 hover:-translate-y-1 transition-all duration-300"
            aria-label="Book an appointment"
          >
            Book An Appointment
          </button>
        </div>
      </div>
    </section>
   </>
    
  )
}

export default Hero