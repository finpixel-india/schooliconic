import { motion } from 'framer-motion';
import { CheckCircle, Users, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-black text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-sky-900/20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Discover the history, mission, and vision that drives Apex Academy.</p>
        </div>
      </div>

      {/* History & Intro */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <img 
                src="/images/school-hero.jpg" 
                alt="School History" 
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6 text-black">Our History</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 1995, Apex Academy started with a vision to provide world-class education accessible to all. From a humble beginning with just 50 students, we have grown into a premier institution with over 2,000 students and a legacy of academic excellence.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Over the decades, we have consistently evolved, adopting modern teaching methodologies while staying rooted in our core values of integrity, discipline, and empathy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-sky-500"
              whileHover={{ y: -5 }}
            >
              <Target className="text-sky-500 mb-6" size={48} />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower students with knowledge, skills, and values that enable them to become responsible global citizens and leaders of tomorrow. We strive to foster a safe and inclusive learning environment that encourages curiosity and innovation.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-yellow-400"
              whileHover={{ y: -5 }}
            >
              <Users className="text-yellow-500 mb-6" size={48} />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a center of educational excellence where every child is nurtured to reach their full potential, academically, socially, and emotionally, preparing them for a dynamic and interconnected world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Integrity', 'Excellence', 'Respect', 'Innovation', 'Empathy', 'Discipline', 'Collaboration', 'Resilience'].map((value, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-xl hover:bg-sky-50 transition-colors">
                <CheckCircle className="mx-auto text-sky-500 mb-3" size={32} />
                <h4 className="font-bold text-lg">{value}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
