import { motion } from "motion/react";

export default function Certificates() {
  const certifications = [
    {
      title: "MoU with Sardar Patel Education Campus",
      desc: "Official partnership with Tirupati Foundation Trust for SOS Computers.",
      img: "https://images.unsplash.com/photo-1589330694653-96b6f721bb50?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Authorized Training Center Certificate",
      desc: "Official registration as an authorized IT training center (MICT).",
      img: "https://images.unsplash.com/photo-1621243804936-775306a8f2e3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "SEBI Investor Awareness Certificate",
      desc: "NISM certification awarded for successfully completing investor education.",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden" id="certificates">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Credentials</h2>
          <h3 className="text-4xl font-sans font-bold text-gray-900 mb-4">Official Certifications</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We are proud to hold government authorizations and academic partnerships that validate the quality of our training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xl group hover:-translate-y-2 transition-all"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-gray-100 shadow-inner">
                <img 
                  src={cert.img} 
                  alt={cert.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-blue-600 border border-blue-100 uppercase tracking-tighter shadow-sm">Verified</div>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 px-2 text-center">{cert.title}</h4>
              <p className="text-xs text-gray-500 px-2 pb-2 text-center">{cert.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
