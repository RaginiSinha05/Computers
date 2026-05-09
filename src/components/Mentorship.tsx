import { motion } from "motion/react";
import { UserCheck, MessageSquare, Target, Zap } from "lucide-react";

export default function Mentorship() {
  const points = [
    {
      title: "Direct Instructor Access",
      desc: "No crowded classrooms. Get your doubts cleared instantly by dedicated instructors.",
      icon: UserCheck
    },
    {
      title: "Real-time Feedback",
      desc: "Every assignment is reviewed personally with detailed feedback for improvement.",
      icon: MessageSquare
    },
    {
      title: "Customized Pace",
      desc: "Fast-track or slow down based on your learning speed. We don't leave anyone behind.",
      icon: Target
    },
    {
      title: "Industry Focus",
      desc: "Learn what companies actually ask for. Our curriculum is constantly updated.",
      icon: Zap
    }
  ];

  return (
    <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-8 border-white/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">The SOS Advantage</h2>
            <h3 className="text-4xl lg:text-5xl font-sans font-bold mb-6">Our 1-to-1 Mentorship Model</h3>
            <p className="text-blue-100 max-w-2xl mx-auto text-lg">
              We don't just teach modules; we mentor individuals. Our unique approach ensures that every student gets the attention they deserve.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-all hover:border-white/20 group"
            >
              <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <point.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">{point.title}</h4>
              <p className="text-blue-100/70 text-sm leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center">
            <div className="bg-white/10 px-8 py-10 rounded-[3rem] border border-white/10 max-w-4xl w-full text-center">
                <h4 className="text-2xl font-bold mb-4">Are you a working professional?</h4>
                <p className="text-blue-100 mb-8">We offer flexible weekend and evening batches specifically designed to help you upskill without quitting your job.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <span className="px-4 py-2 bg-blue-600/30 rounded-full text-sm font-bold border border-blue-500/30">Weekend Classes</span>
                    <span className="px-4 py-2 bg-blue-600/30 rounded-full text-sm font-bold border border-blue-500/30">Evening Batches</span>
                    <span className="px-4 py-2 bg-blue-600/30 rounded-full text-sm font-bold border border-blue-500/30">Project-based Learning</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
