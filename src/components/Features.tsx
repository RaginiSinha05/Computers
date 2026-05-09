import { motion } from "motion/react";
import { Cpu, Award, ShieldCheck, Briefcase, Hand, MoveUpRight } from "lucide-react";
import { FEATURES } from "../constants";

const ICON_MAP: Record<string, any> = {
  Cpu,
  Award,
  ShieldCheck,
  Briefcase,
  Hand,
  MoveUpRight,
};

export default function Features() {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mb-16 lg:mb-0"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                alt="Latest Technology"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-blue-600/10" />
            </div>
            
            {/* Background blobs */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-2xl -z-0" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-purple-100 rounded-full blur-3xl -z-0" />
            
            {/* Experience Card */}
            <div className="absolute bottom-10 right-10 z-20 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 max-w-[200px]">
              <p className="text-4xl font-bold text-blue-600 mb-1">Govt.</p>
              <p className="text-gray-900 font-bold text-sm">Authorized Certification</p>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Expert Training</h2>
              <h3 className="text-4xl font-sans font-bold text-gray-900 mb-6 font-display">
                Quality Education with <span className="text-blue-600 italic underline decoration-blue-100 underline-offset-8">Latest Technology</span>
              </h3>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                SOS Computers delivers high-impact IT education. Our courses are designed to be practical, job-oriented, and government-authorized.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {FEATURES.map((feature, index) => {
                const Icon = ICON_MAP[feature.icon];
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">{feature.title}</h4>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
