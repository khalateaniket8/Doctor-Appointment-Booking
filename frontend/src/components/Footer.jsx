
import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <img src={assets.logo} alt="Logo" className="w-40 mb-5" />

            <p className="text-gray-500 text-sm leading-7">
              Your health is our priority. Find the best doctors
              and book appointments easily with our trusted
              healthcare platform.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">
              COMPANY
            </h3>

            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer">Home</li>
              <li className="hover:text-blue-600 cursor-pointer">About Us</li>
              <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
              <li className="hover:text-blue-600 cursor-pointer">Our Doctors</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">
              SERVICES
            </h3>

            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer">Book Appointment</li>
              <li className="hover:text-blue-600 cursor-pointer">Find Doctors</li>
              <li className="hover:text-blue-600 cursor-pointer">Online Consultation</li>
              <li className="hover:text-blue-600 cursor-pointer">Health Checkup</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">
              GET IN TOUCH
            </h3>

            <ul className="space-y-4 text-sm text-gray-500">
              <li>+91 98765 43210</li>
              <li>support@doctorbooking.com</li>
              <li>Pune, Maharashtra, India</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-12 pt-6
          flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500">
            © 2026 Doctor Booking. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <p className="cursor-pointer hover:text-blue-600">
              Privacy Policy
            </p>

            <p className="cursor-pointer hover:text-blue-600">
              Terms & Conditions
            </p>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
