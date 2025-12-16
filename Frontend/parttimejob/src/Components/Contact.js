import Navbarss from "./Navbarss";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 px-6 py-12">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center backdrop-blur-xl bg-white/10 p-10 rounded-3xl border border-white/20 shadow-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Contact <span className="text-purple-400">Us</span>
          </h1>
          <p className="text-gray-300 text-lg">
            We’re here to help. Reach out to us anytime using the details below.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          
          <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-xl text-center">
            <Phone className="mx-auto text-purple-400 mb-4" size={40} />
            <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
            <p className="text-gray-300">+91 98765 43210</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-xl text-center">
            <Mail className="mx-auto text-purple-400 mb-4" size={40} />
            <h3 className="text-xl font-bold text-white mb-2">Email</h3>
            <p className="text-gray-300">support@jobportal.com</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-xl text-center">
            <MapPin className="mx-auto text-purple-400 mb-4" size={40} />
            <h3 className="text-xl font-bold text-white mb-2">Location</h3>
            <p className="text-gray-300">
              Mysuru, Karnataka, India
            </p>
          </div>

        </div>

        {/* Map */}
        <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
          <iframe
            title="location-map"
            src="https://www.google.com/maps?q=Mysuru,Karnataka&output=embed"
            className="w-full h-96"
            loading="lazy"
          ></iframe>
        </div>

        {/* Footer Text */}
        <p className="text-center text-gray-400 mt-10">
          © 2025 Job Match Platform. All rights reserved.
        </p>

      </div>
    </>
  );
}
