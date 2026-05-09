import { motion } from "motion/react";

export default function Gallery() {
  const images = [
    {
        src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
        label: "Digital Learning Lab"
    },
    {
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
        label: "Modern Infrastructure"
    },
    {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
        label: "One-to-One Attention"
    },
    {
        src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
        label: "Advanced Training Zone"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="gallery">
      {/* Animated Background Graphics */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 -right-20 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 -z-0"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 -left-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-40 -z-0"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Our Campus</h2>
          <h3 className="text-4xl font-sans font-bold text-gray-900 mb-4">Inside SOS Classrooms</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Modern lab infrastructure designed for a comfortable and creative learning experience in Manjusar.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group aspect-square rounded-3xl overflow-hidden relative shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <img 
                src={item.src} 
                alt={item.label} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-bold uppercase tracking-widest">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
