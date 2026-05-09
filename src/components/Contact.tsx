import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Send } from "lucide-react";
import { CONTACT_INFO } from "../constants";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-100 overflow-hidden lg:grid lg:grid-cols-2">
          {/* Contact Info Sidebar */}
          <div className="bg-blue-600 p-12 lg:p-20 text-white relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <h3 className="text-4xl font-bold mb-8">Ready to Enroll?</h3>
              <p className="text-blue-100 text-lg mb-12 max-w-sm">
                Fill out the form to start your career journey. Our team will contact you within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-blue-500 p-3 rounded-2xl group-hover:bg-blue-400 transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-blue-100 leading-relaxed text-sm">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-blue-500 p-3 rounded-2xl group-hover:bg-blue-400 transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone Numbers</h4>
                    <p className="text-blue-100 leading-relaxed text-sm">
                      {CONTACT_INFO.phones.join(" / ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-blue-500 p-3 rounded-2xl group-hover:bg-blue-400 transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Address</h4>
                    <p className="text-blue-100 leading-relaxed text-sm">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-blue-500">
                <p className="font-bold mb-4 uppercase tracking-widest text-xs text-blue-200">Follow Our Journey</p>
                <div className="flex space-x-4">
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-blue-500 rounded-full hover:bg-white hover:text-blue-600 transition-all shadow-lg"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-12 lg:p-20 flex flex-col justify-center">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-4">Enrollment Started!</h4>
                <p className="text-gray-600 text-lg">
                  Thank you for your interest. We have received your details and our counselor will call you shortly to discuss your career path.
                </p>
              </motion.div>
            ) : (
              <>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Details Filling Section</h4>
                <p className="text-gray-600 mb-10">Please provide your details to begin the enrollment process.</p>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="Your Phone Number"
                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Select Course</label>
                    <select required className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all appearance-none cursor-pointer">
                      <option value="">Choose a Course</option>
                      <option>Tally Prime with GST</option>
                      <option>MS Office / Basic Computer</option>
                      <option>Typing Master</option>
                      <option>CCC / CCC+</option>
                      <option>AutoCAD</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Why do you want to learn this course?</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share your goals..."
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center space-x-3 active:scale-95 group"
                  >
                    <span>Confirm Enrollment</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
