import React from "react";

const Contact = () => {
  return (
    <>
      {/* Contact Section */}
      <section className="py-20 bg-gray-100">
        <div className="w-[1000px] mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-gray-600 text-center mb-12 w-[700px] mx-auto">
            A small river named Duden flows by, creating a serene setting for
            your inquiries.
          </p>
          <div className="flex gap-6">
            {/* Contact Info */}
            <div className="w-[500px]">
              <div className="rounded-2xl shadow-xl border-t-4 border-indigo-600 hover:shadow-2xl transition duration-300 p-8">
                <select className="w-full p-3 mb-4 rounded-lg bg-gray-50 border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                  <option value="">Select Inquiry Type</option>
                  <option value="">Appointment</option>
                  <option value="">Billing</option>
                  <option value="">General Inquiry</option>
                </select>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-3 mb-4 rounded-lg bg-gray-50 border border-gray-300 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 mb-4 rounded-lg bg-gray-50 border border-gray-300 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
                <textarea
                  placeholder="Message"
                  className="w-full p-3 mb-4 rounded-lg bg-gray-50 border border-gray-300 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition h-32"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-3 rounded-lg shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  Send Message
                </button>
              </div>
            </div>
            {/* Contact Info */}
            <div className="w-[500px]">
              <div className="bg-blue-900 rounded-2xl shadow-xl border-t-4 border-indigo-600 hover:shadow-xl transition-all duration-300 text-white p-8">
                <h3 className="text-xl font-semibold mb-4">
                  Contact Infomation
                </h3>

                {/* Address */}
                <p className="mb-4 item-center">
                  <i className="fa fa-map-marker mr-2 text-indigo-300"></i>
                  123 Duden Road, Dental City, DC 12345
                </p>

                {/* Phone */}
                <p className="mb-4 item-center">
                  <i className="fa fa-phone mr-2 text-indigo-300"></i>
                  <a
                    href="tel:+1234567890"
                    class="hover:text-indigo-300 transition"
                  >
                    + (123) 456 7890
                  </a>
                </p>

                {/* Email */}
                <p className="mb-4 item-center">
                  <i className="fa fa-envelope mr-2 text-indigo-300"></i>
                  <a
                    href="mailto:info@dentacare.com"
                    class="hover:text-indigo-300 transition"
                  >
                    info@dentacare.com
                  </a>
                </p>

                {/* Work Time */}
                <p className="mb-4 item-center">
                  <i className="fa fa-clock-o mr-2 text-indigo-300"></i>
                  Mon-Fri 9 AM - 5 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
