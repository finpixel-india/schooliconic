import { motion } from 'framer-motion';

const images = [
  { src: "/images/school-hero.jpg", cat: "Campus" },
  { src: "/images/students-library.jpg", cat: "Academic" },
  { src: "/images/sports.jpg", cat: "Sports" },
  { src: "/images/science-lab.jpg", cat: "Academic" },
  { src: "/images/classroom.jpg", cat: "Campus" },
  { src: "https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=400", cat: "Events" },
  { src: "https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=400", cat: "Sports" },
  { src: "https://images.pexels.com/photos/1708936/pexels-photo-1708936.jpeg?auto=compress&cs=tinysrgb&w=400", cat: "Events" },
];

export default function Gallery() {
  return (
    <div className="bg-white">
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl text-gray-300">Moments captured in time.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <img src={img.src} alt={img.cat} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg border border-white px-4 py-2 rounded-full">{img.cat}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
