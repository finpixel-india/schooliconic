import { motion } from 'framer-motion';

const facilities = [
  { name: "Modern Classrooms", desc: "Spacious, well-ventilated smart classrooms with digital learning aids.", img: "/images/classroom.jpg" },
  { name: "Science Laboratories", desc: "State-of-the-art Physics, Chemistry, and Biology labs for practical learning.", img: "/images/science-lab.jpg" },
  { name: "Library", desc: "A vast collection of books, journals, and digital resources.", img: "/images/students-library.jpg" },
  { name: "Sports Complex", desc: "Basketball courts, football field, cricket ground, and indoor games area.", img: "/images/sports.jpg" },
  { name: "Computer Lab", desc: "High-tech computer labs with high-speed internet connectivity.", img: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Auditorium", desc: "A grand auditorium for cultural events, seminars, and assemblies.", img: "https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg?auto=compress&cs=tinysrgb&w=400" },
];

export default function Facilities() {
  return (
    <div className="bg-white">
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Infrastructure</h1>
          <p className="text-xl text-gray-300">World-class facilities to support holistic development.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, i) => (
            <motion.div 
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="h-56 overflow-hidden">
                <img src={facility.img} alt={facility.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-sky-600 transition-colors">{facility.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{facility.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
