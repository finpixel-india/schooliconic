
export default function StudentLife() {
  return (
    <div className="bg-white">
      <div className="bg-yellow-400 text-black py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Life</h1>
          <p className="text-xl text-black/80">Beyond the classroom - Clubs, Sports, and Activities.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Extracurricular Activities</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We believe that education goes beyond textbooks. Our vibrant student life offers opportunities for students to explore their passions, develop leadership skills, and build lifelong friendships.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Debate Club', 'Robotics Club', 'Eco Club', 'Music & Dance', 'Art & Craft', 'Drama Society'].map((club, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded-lg font-semibold text-gray-800 border-l-4 border-sky-500">
                  {club}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/images/sports.jpg" className="rounded-xl object-cover h-48 w-full" alt="Sports" />
            <img src="https://images.pexels.com/photos/8613322/pexels-photo-8613322.jpeg?auto=compress&cs=tinysrgb&w=400" className="rounded-xl object-cover h-48 w-full" alt="Art" />
            <img src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400" className="rounded-xl object-cover h-48 w-full" alt="Music" />
            <img src="https://images.pexels.com/photos/8471946/pexels-photo-8471946.jpeg?auto=compress&cs=tinysrgb&w=400" className="rounded-xl object-cover h-48 w-full" alt="Science" />
          </div>
        </div>

        <div className="bg-black text-white rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl font-bold mb-10">House System</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Ruby", color: "bg-red-500", traits: "Courage & Passion" },
              { name: "Sapphire", color: "bg-blue-500", traits: "Wisdom & Truth" },
              { name: "Emerald", color: "bg-green-500", traits: "Growth & Harmony" },
              { name: "Topaz", color: "bg-yellow-500", traits: "Loyalty & Joy" }
            ].map((house, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full ${house.color} mb-4 shadow-lg border-4 border-white/20`}></div>
                <h3 className="text-xl font-bold mb-1">{house.name}</h3>
                <p className="text-gray-400 text-sm">{house.traits}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
