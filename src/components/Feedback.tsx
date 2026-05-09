import { motion } from "motion/react";
import { Star, Quote, Send, CheckCircle2 } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Feedback() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(5);

  const testimonials = [
    {
      name: "Rahul Patel",
      role: "Tally Student",
      content: "The one-to-one assistance at SOS is amazing. I learned Tally with GST in just 3 months and got a job immediately.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
    },
    {
      name: "Sneha Shah",
      role: "MS Office Course",
      content: "Comfortable environment and very patient teachers. They explain everything until you understand it perfectly.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha"
    }
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-24 bg-blue-50/50" id="feedback">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          
          {/* Testimonials Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Student Stories</h2>
              <h3 className="text-4xl font-sans font-bold text-gray-900 mb-6">What Our Students Say</h3>
              <p className="text-gray-600 text-lg">We take pride in our students' success. Here are some of their experiences at SOS Computers.</p>
            </motion.div>

            <div className="space-y-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative"
                >
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-100" />
                  <div className="flex items-center space-x-1 mb-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-6">"{t.content}"</p>
                  <div className="flex items-center space-x-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full bg-blue-50" />
                    <div>
                      <h4 className="font-bold text-gray-900">{t.name}</h4>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Feedback Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-16 lg:mt-0"
          >
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 relative overflow-hidden">
               {submitted ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="py-20 text-center"
                 >
                   <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                     <CheckCircle2 className="w-10 h-10" />
                   </div>
                   <h4 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h4>
                   <p className="text-gray-600">Your feedback has been submitted successfully. We value your input!</p>
                 </motion.div>
               ) : (
                 <>
                   <h4 className="text-2xl font-bold text-gray-900 mb-2">Share Your Experience</h4>
                   <p className="text-gray-600 mb-8">Help us improve by providing your valuable feedback.</p>
                   
                   <form onSubmit={handleSubmit} className="space-y-6">
                     <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase ml-1">Name</label>
                           <input 
                             required
                             type="text" 
                             placeholder="Your Name"
                             className="w-full px-5 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-gray-400"
                           />
                       </div>
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase ml-1">Course</label>
                           <input 
                             required
                             type="text" 
                             placeholder="e.g. Tally"
                             className="w-full px-5 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-gray-400"
                           />
                       </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase ml-1">Rating</label>
                        <div className="flex space-x-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setRating(num)}
                              className={`w-10 h-10 rounded-xl font-bold transition-all ${
                                rating >= num ? 'bg-blue-600 text-white' : 'bg-white text-gray-400 border border-gray-100'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                     </div>

                     <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-500 uppercase ml-1">Your Message</label>
                       <textarea 
                         required
                         rows={4}
                         placeholder="How was your experience with us?"
                         className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-gray-400 resize-none"
                       />
                     </div>

                     <button
                       type="submit"
                       className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center space-x-3 active:scale-95 group"
                     >
                       <span>Submit Feedback</span>
                       <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                   </form>
                 </>
               )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
