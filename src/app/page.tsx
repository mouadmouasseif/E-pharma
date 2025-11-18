// app/page.tsx

import { Phone, MapPin, Bell, Pill, CheckCircle, Lock } from 'lucide-react';
// Assuming you'll have an image in public/iphones.png and public/dashboard.png
// For this example, I'll use simple image tags.

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* --- Navigation/Header (Simplified) --- */}
      <header className="flex justify-between items-center py-4 px-8 border-b border-gray-100 sticky top-0 bg-white z-10">
        <div className="flex items-center space-x-2">
          {/* Replace with your actual logo */}
          <span className="text-2xl font-bold text-[#14A79D]">E-Pharma</span>
          <span className="text-sm text-gray-600">By Made For Web</span>
        </div>
        
        <button className="bg-[#14A79D] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#118c83] transition duration-300">
          Book a Demo
        </button>
      </header>

      {/* --- Hero Section --- */}
      <section className="container mx-auto px-8 py-20 md:flex items-center justify-between">
        <div className="md:w-1/2">
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Get real-time prescriptions information and prevent drug interactions.
          </h1>
          <button className="bg-[#14A79D] text-white px-6 py-3 rounded-lg text-base font-semibold hover:bg-[#118c83] transition duration-300">
            Book a Demo
          </button>
        </div>
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          {/* Placeholder for the mobile screen mockups */}
          <div className="relative w-full max-w-lg h-64 md:h-96">
            <span className="text-4xl text-gray-300"></span>
          </div>
        </div>
      </section>

      <hr className="my-12 border-t border-gray-100" />

      {/* --- About IPHA Section --- */}
      <section className="container mx-auto px-8 py-16 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-700">ABOUT E-pharma</h2>
        <div className="md:flex items-center justify-center">
          <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
            {/* Placeholder for the dashboard screenshot */}
            <div className="w-full max-w-md shadow-2xl rounded-xl overflow-hidden">
              <span className="text-3xl text-gray-300"></span>
            </div>
          </div>
          <div className="md:w-1/2 md:pl-16 text-left max-w-xl">
            <p className="mb-4 text-gray-600 leading-relaxed">
              E-pharma is an innovative healthcare application designed to streamline the management of patients' data, prescriptions, and orders. Our platform addresses pain points faced by patients and facilitates workflows for pharmacies, revolutionizing prescription management through **digitization**. IPHA ensures that patients and pharmacies receive **accurate, legible orders** and provides access to **real-time drug availability** in nearby pharmacies and pharmades. IPHA aims to enhance the overall pharmaceutical experience.
            </p>
            <p className="text-gray-600 leading-relaxed">
              E-pahrma also improves access to pharmaceutical services, saving valuable time and reducing unnecessary trips to the pharmacy. By promoting better communication between patients and healthcare professionals, it ultimately contributes to more efficient and effective healthcare delivery.
            </p>
          </div>
        </div>
      </section>

      <hr className="my-12 border-t border-gray-100" />

      {/* --- Features Section --- */}
      <section className="container mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-700">FEATURES</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          {/* Feature Card 1: Recognize */}
          <div className="p-4">
            <CheckCircle className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Recognize</h3>
            <p className="text-gray-600 text-sm">
              Develop an efficient system for digitizing prescription information from digitized prescriptions.
            </p>
          </div>

          {/* Feature Card 2: Prescriptions */}
          <div className="p-4">
            <Pill className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Prescriptions</h3>
            <p className="text-gray-600 text-sm">
              Manage your prescriptions online and receive instant notifications so you never miss a refill.
            </p>
          </div>

          {/* Feature Card 3: Notifications */}
          <div className="p-4">
            <Bell className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Notifications</h3>
            <p className="text-gray-600 text-sm">
              Receive instant notifications when your prescriptions are available or when there are new stocks.
            </p>
          </div>
          
          {/* Feature Card 4: Drugs (Placeholder - assuming layout is 2x3 or 2x2 with two more) */}
          <div className="p-4">
            <Pill className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Drugs</h3>
            <p className="text-gray-600 text-sm">
              Find out in one click the availability of drugs in pharmacies near you.
            </p>
          </div>

          {/* Feature Card 5: Comfort */}
          <div className="p-4">
            <CheckCircle className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Comfort</h3>
            <p className="text-gray-600 text-sm">
              Reduce unnecessary trips to the pharmacy and pharmacy waiting times.
            </p>
          </div>

          {/* Feature Card 6: Security */}
          <div className="p-4">
            <Lock className="w-8 h-8 mx-auto mb-3 text-[#14A79D]" />
            <h3 className="text-xl font-semibold mb-2">Security</h3>
            <p className="text-gray-600 text-sm">
              Take advantage of advanced security measures that guarantee confidentiality and protection of your healthcare data.
            </p>
          </div>

        </div>
      </section>

      <hr className="my-12 border-t border-gray-100" />

      {/* --- Contact Section --- */}
      <section className="container mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-700">CONTACT</h2>
        <div className="md:flex md:space-x-12">
          
          {/* Contact Info (Left Column) */}
          <div className="md:w-1/2 p-6 border-r border-gray-200">
            <div className="mb-6 flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-[#14A79D] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-sm text-gray-600">
                  Casablanca, Maroc
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-[#14A79D] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold">Call Us</h4>
                <p className="text-sm text-gray-600">
                  +212 000000000
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <form className="md:w-1/2 p-6 mt-8 md:mt-0">
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="Email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#14A79D] focus:border-[#14A79D]"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea 
                id="message" 
                placeholder="Message" 
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[#14A79D] focus:border-[#14A79D]"
                required
              />
            </div>
            <button 
              type="submit" 
              className="bg-[#14A79D] text-white px-6 py-3 rounded-lg text-base font-semibold hover:bg-[#118c83] transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* --- Footer (Simplified) --- */}
      <footer className="py-4 text-center text-xs text-gray-500 border-t border-gray-100">
        Copyright © 2025 Made For Web. All Rights Reserved.
      </footer>
    </div>
  );
}