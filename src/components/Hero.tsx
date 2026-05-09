import { motion } from "motion/react";
import { ArrowRight, Star, Users, CheckCircle } from "lucide-react";
import { CONTACT_INFO } from "../constants";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" id="home">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50/50 rounded-l-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-purple-50/50 rounded-full blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100/50 px-4 py-2 rounded-full border border-blue-200 mb-6 font-medium text-blue-700 text-sm">
              <Star className="w-4 h-4 fill-blue-600" />
              <span>Govt-Authorized Computer Training Center</span>
            </div>

            <h1 className="font-sans text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Learn Computers in <span className="text-blue-600 italic">Comfortable</span> & <span className="text-blue-600 underline decoration-blue-100 underline-offset-8">Creative</span> Way
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              SOS Computers provides industry-leading IT training with personalized 1-on-1 assistance. Master MS Office, Tally, AutoCAD and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#courses"
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center space-x-2 active:scale-95 group text-center"
              >
                <span>Browse Courses</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact"
                className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-full font-bold text-lg hover:border-blue-600 transition-all active:scale-95 text-center"
              >
                Enroll Now
              </a>
            </div>

            <div className="flex items-center space-x-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-sm">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=student${i}`}
                      alt={`Student ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-bold text-gray-900">{CONTACT_INFO.studentCount} Students</p>
                <p className="text-sm text-gray-500">Empowered and certified</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
                alt="Programming setup"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent" />
            </div>

            {/* Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-3"
            >
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">100% Practical</p>
                <p className="text-xs text-gray-500">Hands-on experience</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-4"
            >
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">1:1 Mentoring</p>
                <p className="text-sm text-gray-500">Personal attention</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
