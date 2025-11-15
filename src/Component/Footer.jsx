import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white relative">
      <div className="w-[1000px] mx-auto px-6 py-12">
        <div className="flex gap-10">

          {/* DentaCare Info */}
          <div className="w-[200px]">
            <h3 className="text-lg font-semibold mb-4 text-indigo-300">DentaCare</h3>
            <p className="text-xs">
              A small river named Duden flows by, offering a serene dental experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="w-[200px]">
            <h3 className="text-lg font-semibold mb-4 text-indigo-300">Quick Links</h3>
            <ul className="space-y-1 text-xs">
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Home</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">About</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Services</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Doctor</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Blog</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="w-[200px]">
            <h3 className="text-lg font-semibold mb-4 text-indigo-300">Services</h3>
            <ul className="space-y-1 text-xs">
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Teeth Whitening</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Teeth Cleaning</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Quality Brackets</a></li>
              <li><a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">Dental Implants</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="w-[200px] text-xs">
            <h3 className="text-lg font-semibold mb-4 text-indigo-300">Contact Us</h3>
            <p className="mb-4 flex items-center">
              <i className="fa fa-map-marker mr-2 text-indigo-300"></i>
              123 Duden Road, Dental City, DC 12345
            </p>
            <p className="mb-4 flex items-center">
              <i className="fa fa-phone mr-2 text-indigo-300"></i>
              <a href="tel:+1234567890" className="hover:text-indigo-300 transition">+ (123) 456 7890</a>
            </p>
            <p className="mb-4 flex items-center">
              <i className="fa fa-envelope mr-2 text-indigo-300"></i>
              <a href="mailto:info@dentacare.com" className="hover:text-indigo-300 transition">info@dentacare.com</a>
            </p>

            {/* Social Links */}
            <ul className="flex space-x-1 text-xs">
              <li>
                <a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">
                  <i className="fa fa-facebook text-blue-600 text-2xl mx-2 hover:-translate-y-1 transition-all duration-300"></i>
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">
                  <i className="fa fa-twitter text-blue-400 text-2xl mx-2 hover:-translate-y-1 transition-all duration-300"></i>
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:text-blue-200 hover:scale-105 transition">
                  <i className="fa fa-instagram text-pink-600 text-2xl mx-2 hover:-translate-y-1 transition-all duration-300"></i>
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div>
          <p className="text-center mt-8 text-gray-300 text-sm">
            © 2025 DentaCare. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer