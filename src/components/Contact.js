import React from "react";
import emailIcon from "../assets/images/email.svg";
import teleponIcon from "../assets/images/telepon.svg";
import instagramIcon from "../assets/images/instagram.svg";
import githubIcon from "../assets/images/github.svg";
import bluetoothIcon from "../assets/images/bluetoothmesh.svg";
import linkedinIcon from "../assets/images/linkedin.svg";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#F0E7FF] pt-16 px-8 text-center md:text-left">
      {/* CONTACT SECTION */}
      <div className="flex flex-col md:flex-row justify-around items-start gap-10 pb-10">
        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-800">Contact Me</h2>
          <p className="text-gray-600 mb-4 max-w-sm">
            Interested working together? Let’s talk about your project and make something amazing!
          </p>

          <div className="flex items-center gap-3 mb-2">
            <img src={emailIcon} alt="email" className="w-5 h-5" />
            <p className="text-sm text-gray-700">hello@email.com</p>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <img src={teleponIcon} alt="phone" className="w-5 h-5" />
            <p className="text-sm text-gray-700">+62 812-3456-7890</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram">
              <img
                src={instagramIcon}
                alt="Instagram"
                className="w-6 h-6 hover:scale-110 transition-transform"
              />
            </a>
            <a href="#" aria-label="GitHub">
              <img
                src={githubIcon}
                alt="GitHub"
                className="w-6 h-6 hover:scale-110 transition-transform"
              />
            </a>
            <a href="#" aria-label="Bluetooth Mesh">
              <img
                src={bluetoothIcon}
                alt="Bluetooth Mesh"
                className="w-6 h-6 hover:scale-110 transition-transform"
              />
            </a>
            <a href="#" aria-label="LinkedIn">
              <img
                src={linkedinIcon}
                alt="LinkedIn"
                className="w-6 h-6 hover:scale-110 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white shadow rounded-2xl p-6 w-full max-w-sm">
          <label className="block mb-2 text-sm font-medium text-gray-600">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-2 border rounded-lg text-sm focus:ring focus:ring-purple-200"
          />
          <label className="block mb-2 text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            placeholder="you@email.com"
            className="w-full mb-4 p-2 border rounded-lg text-sm focus:ring focus:ring-purple-200"
          />
          <label className="block mb-2 text-sm font-medium text-gray-600">Message</label>
          <textarea
            placeholder="Type your message..."
            className="w-full mb-4 p-2 border rounded-lg text-sm h-24 focus:ring focus:ring-purple-200"
          />
          <button className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg shadow hover:opacity-90 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}