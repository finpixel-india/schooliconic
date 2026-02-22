import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar, MapPin, Award, BookOpen, Users, Trophy, Globe, Activity, Heart, ShieldCheck, CheckCircle, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import FrameScrubber from '../components/FrameScrubber';
export default function Home() {
  return (
    <div className="w-full">
      <FrameScrubber />

      {/* Admissions Banner */}
      <section className="bg-sky-500 py-5 text-center px-4 relative overflow-hidden shadow-inner">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Award className="text-white" size={24} />
            </div>
            <span className="text-white font-bold text-lg md:text-2xl tracking-wide drop-shadow-sm">Admission Started for <span className="text-yellow-300">2026-2027</span></span>
          </div>
          <Link to="/admissions" className="bg-white hover:bg-yellow-400 text-sky-600 hover:text-black px-8 py-3 rounded-full font-extrabold text-sm md:text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Apply Now &rarr;
          </Link>
        </div>
      </section>

      {/* Notice Board Preview */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 hover:shadow-md transition-shadow duration-300">
            <div className="bg-red-50 p-4 rounded-xl flex-shrink-0 text-red-500 ring-4 ring-red-50">
              <Calendar size={36} />
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">Important</span>
                <span className="text-gray-400 text-sm font-medium">Updated Today</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Notice: Updated Admission Guidelines</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">The school administration has released the updated syllabus and guidelines for the upcoming 2026 entrance examinations. All parents and guardians are strictly advised to review them.</p>
            </div>
            <Link to="/news" className="flex-shrink-0 bg-transparent border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800 px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-sm whitespace-nowrap">
              View All Notices
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">Inspiring <span className="text-sky-500">Excellence</span> Since 1995</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Apex Academy is dedicated to providing a transformative educational experience. We believe in fostering a love for learning, critical thinking, and character development in every student. Our state-of-the-art campus and dedicated faculty ensure that every child reaches their full potential.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { icon: BookOpen, title: "Academic Excellence", desc: "Rigorous curriculum designed for success." },
                { icon: Star, title: "Holistic Growth", desc: "Focus on sports, arts, and leadership." },
                { icon: Award, title: "Global Perspective", desc: "Preparing students for a connected world." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-4 group-hover:bg-yellow-400 transition-colors duration-300">
                    <item.icon className="text-sky-500 group-hover:text-black transition-colors" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            {[
              { number: "25+", label: "Years of Excellence", icon: Award },
              { number: "10k+", label: "Alumni Worldwide", icon: Globe },
              { number: "150+", label: "Expert Faculty", icon: Users },
              { number: "100%", label: "Pass Rate", icon: Trophy }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6"
              >
                <stat.icon className="w-10 h-10 mx-auto mb-4 text-black" />
                <h3 className="text-4xl md:text-5xl font-extrabold text-black mb-2">{stat.number}</h3>
                <p className="text-yellow-600 font-bold uppercase tracking-wider text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Students */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-sky-900/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-yellow-400 font-bold tracking-wider uppercase text-sm">Hall of Fame</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Our Top Achievers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Sarah Johnson", class: "Class 12", score: "99.2%", img: "https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=400" },
              { name: "Michael Chen", class: "Class 10", score: "98.8%", img: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=400" },
              { name: "Emily Davis", class: "Class 12", score: "98.5%", img: "https://images.pexels.com/photos/1559086/pexels-photo-1559086.jpeg?auto=compress&cs=tinysrgb&w=400" },
              { name: "David Wilson", class: "Class 10", score: "98.2%", img: "https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=400" }
            ].map((student, i) => (
              <motion.div
                key={i}
                className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-sky-500 transition-all duration-300 group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="h-48 overflow-hidden">
                  <img src={student.img} alt={student.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{student.name}</h3>
                  <p className="text-gray-400 text-sm mb-3">{student.class}</p>
                  <div className="inline-block bg-sky-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                    {student.score}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm">Our Focus</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-2 text-black">Academic Programs</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">A seamless educational journey from early childhood through graduation, designed to nurture potential at every level.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { level: "Primary School", grades: "Grades K-5", desc: "Building a strong foundation through interactive learning and curiosity-driven exploration." },
              { level: "Middle School", grades: "Grades 6-8", desc: "Fostering independence, critical thinking, and a deeper understanding of core subjects." },
              { level: "High School", grades: "Grades 9-12", desc: "Preparing students for college and careers with rigorous academics and leadership opportunities." }
            ].map((prog, i) => (
              <motion.div
                key={i}
                className="bg-gray-50 p-8 rounded-2xl border-t-4 border-black hover:border-yellow-400 transition-colors duration-300 shadow-sm hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-2xl font-bold text-black">{prog.level}</h3>
                  <span className="text-black font-bold text-sm bg-yellow-400 px-3 py-1 rounded-full">{prog.grades}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{prog.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-sky-500 hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                  <BookOpen className="text-sky-500" /> Academics
                </h3>
                <p className="text-gray-600">
                  Our curriculum blends traditional values with modern teaching methodologies. We offer a wide range of subjects and specialized programs to cater to diverse interests.
                </p>
                <Link to="/academics" className="inline-block mt-4 text-sky-600 font-semibold hover:text-sky-700">Learn More &rarr;</Link>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-yellow-400 hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                  <Award className="text-yellow-500" /> Facilities
                </h3>
                <p className="text-gray-600">
                  From advanced science labs to sprawling sports grounds, our campus is equipped with world-class facilities to support holistic development.
                </p>
                <Link to="/facilities" className="inline-block mt-4 text-yellow-600 font-semibold hover:text-yellow-700">Explore Campus &rarr;</Link>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-black hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                  <Star className="text-black" /> Admissions
                </h3>
                <p className="text-gray-600">
                  Join our vibrant community. Our admission process is transparent and designed to identify students who will thrive in our environment.
                </p>
                <Link to="/admissions" className="inline-block mt-4 text-black font-semibold hover:underline">Apply Now &rarr;</Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-yellow-400 rounded-2xl transform rotate-2 opacity-20"></div>
              <img src="/images/students-library.jpg" alt="Students in Library" className="relative rounded-2xl shadow-xl w-full h-[600px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3">
              <div className="relative">
                <div className="absolute inset-0 bg-sky-500 rounded-2xl transform translate-x-4 translate-y-4"></div>
                <img src="/images/principal.jpg" alt="Principal" className="relative rounded-2xl shadow-lg w-full aspect-[3/4] object-cover" />
              </div>
            </div>
            <div className="md:w-2/3">
              <span className="text-sky-500 font-bold tracking-wider uppercase text-sm">Leadership</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Message from the Principal</h2>
              <blockquote className="text-xl text-gray-600 italic mb-6 border-l-4 border-yellow-400 pl-6 py-2">
                "Education is not just about filling a pail, but the lighting of a fire. At Apex Academy, we strive to ignite that spark of curiosity in every student."
              </blockquote>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Welcome to Apex Academy. Our mission is to provide a safe, nurturing, and challenging environment where students can grow academically, socially, and emotionally. We are committed to preparing our students for the challenges of the 21st century.
              </p>
              <div>
                <h4 className="font-bold text-lg">Dr. Robert Anderson</h4>
                <p className="text-gray-500">Principal, Apex Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-yellow-400 font-bold tracking-wider uppercase text-sm">Updates</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Latest News & Notices</h2>
            </div>
            <Link to="/news" className="hidden md:inline-block px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-all duration-300">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { date: "Oct 15, 2023", title: "Annual Sports Day Scheduled", desc: "Join us for a day of athletic excellence and team spirit.", category: "Event" },
              { date: "Oct 10, 2023", title: "Science Exhibition Winners", desc: "Congratulations to our students for securing 1st place in the regional science fair.", category: "Academic" },
              { date: "Oct 05, 2023", title: "Mid-Term Exam Schedule", desc: "The schedule for the upcoming mid-term examinations has been released.", category: "Notice" }
            ].map((news, i) => (
              <motion.div
                key={i}
                className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-yellow-400 transition-colors group cursor-pointer"
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold px-2 py-1 bg-gray-800 rounded text-gray-300 group-hover:bg-yellow-400 group-hover:text-black transition-colors">{news.category}</span>
                  <span className="text-sm text-gray-500 flex items-center gap-1"><Calendar size={14} /> {news.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-sky-400 transition-colors">{news.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{news.desc}</p>
                <span className="text-sky-500 text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Read More <ArrowRight size={14} /></span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/news" className="inline-block px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-all duration-300">
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* Extracurricular Activities */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="md:w-1/2">
              <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm">Beyond The Classroom</span>
              <h2 className="text-3xl md:text-5xl font-extrabold mt-2 text-black leading-tight">Clubs & Activities</h2>
              <p className="text-gray-600 mt-6 leading-relaxed text-lg">Education extends beyond textbooks. We offer over 30 student-led clubs and activities to ensure every child discovers their passion.</p>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              {[
                { name: "Robotics Club", icon: Activity },
                { name: "Debate Society", icon: Users },
                { name: "Music & Arts", icon: Heart },
                { name: "Athletics", icon: ShieldCheck }
              ].map((club, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-center gap-4 hover:bg-black hover:text-white transition-colors group cursor-pointer shadow-sm">
                  <club.icon className="text-black group-hover:text-yellow-400 transition-colors" size={28} />
                  <span className="font-bold">{club.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Campus Life</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A glimpse into the vibrant daily life at Apex Academy.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group">
              <img src="/images/sports.jpg" alt="Sports" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">Annual Sports Meet</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl group">
              <img src="/images/science-lab.jpg" alt="Lab" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="relative overflow-hidden rounded-2xl group">
              <img src="/images/classroom.jpg" alt="Classroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="col-span-2 relative overflow-hidden rounded-2xl group">
              <img src="/images/students-library.jpg" alt="Library" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-lg">Library & Research</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/gallery" className="inline-block bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-sky-500 transition-colors shadow-lg">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="py-20 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-[120px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">What Parents Say</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Apex Academy has completely transformed my son. The dedication of the teachers and the quality of the facilities are unmatched.", author: "Sarah Jenkins", role: "Parent of Grade 8 Student" },
              { text: "Finding a school that balances academics with character building was our priority. We found exactly that here.", author: "David & Maria Rossi", role: "Parents of Grade 10 Student" },
              { text: "The opportunities for extracurricular involvement have allowed my daughter to discover her true passions and build lifelong friendships.", author: "Dr. James Carter", role: "Parent of Grade 12 Student" }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                className="bg-gray-900 border border-gray-800 p-8 rounded-2xl relative mt-4 hover:border-yellow-500 transition-colors duration-300 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="absolute -top-5 left-8 bg-yellow-500 w-10 h-10 rounded-full flex items-center justify-center text-black">
                  <Quote size={20} fill="currentColor" />
                </div>
                <p className="text-gray-300 italic mb-6 mt-2 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-bold text-lg text-white">{testimonial.author}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-400 font-bold tracking-widest uppercase text-sm mb-8 relative z-10">Proudly Accredited & Recognized By</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-2 font-black text-2xl text-gray-800 tracking-tighter">
                <CheckCircle size={32} className="text-yellow-500" />
                <span>EDU<span className="text-black font-light">CERT</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Map */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 lg:p-20 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Us?</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Take the first step towards a bright future. Visit our campus or apply online today.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-sky-100 p-3 rounded-full text-sky-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Visit Us</h4>
                  <p className="text-gray-600">123 Learning Lane, Knowledge City, ST 12345</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Admissions Open</h4>
                  <p className="text-gray-600">For Academic Year 2024-2025</p>
                </div>
              </div>
            </div>
            <div className="mt-10 flex gap-4">
              <Link to="/admissions" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-lg font-bold transition-colors shadow-md">
                Apply Online
              </Link>
              <Link to="/contact" className="bg-white border border-gray-300 hover:border-black text-black px-8 py-3 rounded-lg font-bold transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="h-[400px] lg:h-auto bg-gray-300 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.74844797932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1616428765432!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title="School Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
