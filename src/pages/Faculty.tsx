import { motion } from 'framer-motion';

const facultyMembers = [
  { name: "Dr. Robert Anderson", role: "Principal", qual: "Ph.D. in Education", exp: "25+ Years", img: "/images/principal.jpg" },
  { name: "Mrs. Sarah Jenkins", role: "Vice Principal", qual: "M.Sc, B.Ed", exp: "18+ Years", img: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Mr. David Smith", role: "Head of Sciences", qual: "M.Sc Physics", exp: "15 Years", img: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Ms. Emily Wong", role: "Head of Mathematics", qual: "M.Sc Math", exp: "12 Years", img: "https://images.pexels.com/photos/3772510/pexels-photo-3772510.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Mr. James Wilson", role: "Sports Director", qual: "B.P.Ed", exp: "10 Years", img: "https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { name: "Mrs. Linda Brown", role: "Art & Culture", qual: "M.F.A", exp: "14 Years", img: "https://images.pexels.com/photos/3778216/pexels-photo-3778216.jpeg?auto=compress&cs=tinysrgb&w=400" },
];

export default function Faculty() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Faculty & Staff</h1>
          <p className="text-xl text-gray-300">Meet the dedicated mentors shaping the future.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facultyMembers.map((member, i) => (
            <motion.div 
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-sky-500/0 group-hover:bg-sky-500/20 transition-colors z-10 duration-300"></div>
                <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-1 group-hover:text-sky-600 transition-colors">{member.name}</h3>
                <p className="text-sky-500 font-medium mb-3">{member.role}</p>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>{member.qual}</p>
                  <p>{member.exp} Experience</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
