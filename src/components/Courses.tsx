import { motion } from "motion/react";
import { FileText, Monitor, Laptop, Calculator, Box, Target, Zap, Type, Terminal, ArrowRight, Clock, Layers } from "lucide-react";
import { COURSES } from "../constants";

const ICON_MAP: Record<string, any> = {
  FileText,
  Monitor,
  Laptop,
  Calculator,
  Box,
  Target,
  Zap,
  Type,
  Terminal,
  Layers,
};

export default function Courses() {
  return (
    <section className="py-24 bg-gray-50" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Our Programs</h2>
            <h3 className="text-4xl font-sans font-bold text-gray-900 mb-4">Choose Your Career Path</h3>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg focus:outline-none">
              Industry-ready courses designed for both freshers and working professionals.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course, index) => {
            const Icon = ICON_MAP[course.icon] || Terminal;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-50 transition-all hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Decorative background circle */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-500 -z-0 opacity-40" />

                <div className="relative z-10">
                  <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h4 className="text-2xl font-bold text-gray-900 mb-3">{course.title}</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {course.description}
                  </p>

                  <div className="flex items-center space-x-6 text-sm text-gray-500 font-medium pt-2 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Layers className="w-4 h-4 text-blue-500" />
                      <span>{course.level}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
