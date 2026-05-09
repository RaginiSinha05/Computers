import { motion } from "motion/react";
import { BadgeIndianRupee, TrendingUp, ShieldCheck } from "lucide-react";
import { CONTACT_INFO } from "../constants";

export default function AboutFees() {
  return (
    <section className="py-24 bg-white overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">About SOS Computers</h2>
            <h3 className="text-4xl font-sans font-bold text-gray-900 mb-6">
              Quality Education at <span className="text-blue-600">Nominal Fees</span>
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {CONTACT_INFO.fees.description}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-2xl text-green-600 shrink-0">
                  <BadgeIndianRupee className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Affordable by All</h4>
                  <p className="text-gray-600">We keep our rates competitive to ensure every student in Manjusar can access quality IT training.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600 shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Best Value Learning</h4>
                  <p className="text-gray-600">Every rupee spent at SOS Computers translates into practical, job-ready skills.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-12 lg:mt-0 relative"
          >
            <div className="bg-blue-600 rounded-[3rem] p-12 text-white relative z-10 overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
               <ShieldCheck className="w-16 h-16 mb-6 opacity-80" />
               <h4 className="text-2xl font-bold mb-4">Govt-Authorized Center</h4>
               <p className="text-blue-100 mb-8 leading-relaxed">
                 {CONTACT_INFO.authorized}. Our certificates are valid for government job applications across India.
               </p>
               <a 
                 href="#contact"
                 className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors"
               >
                 Enroll for Career
               </a>
            </div>
            
            {/* Animated graphic elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-40 h-40 border-4 border-blue-100 border-dashed rounded-full -z-0"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
