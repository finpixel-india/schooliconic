import { Microscope, Calculator, Globe } from 'lucide-react';

export default function Academics() {
  return (
    <div className="bg-white">
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academics</h1>
          <p className="text-xl text-gray-300">Fostering intellectual curiosity and academic rigor.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-sky-600">Curriculum Overview</h2>
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            We follow a comprehensive curriculum that balances academic learning with practical application. Our teaching methodology focuses on critical thinking, problem-solving, and collaborative learning.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-sky-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Primary Wing (Grade 1-5)</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Foundation in Literacy and Numeracy</li>
                <li>• Activity-based Learning</li>
                <li>• Introduction to Environmental Science</li>
                <li>• Arts and Crafts Integration</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Secondary Wing (Grade 6-10)</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Advanced Science and Mathematics</li>
                <li>• Social Sciences and Humanities</li>
                <li>• Computer Science and Coding</li>
                <li>• Project-based Assessments</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Senior Secondary (Grade 11-12)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-sky-600 mb-2">Science Stream</h4>
                  <p className="text-sm text-gray-600">Physics, Chemistry, Mathematics, Biology, Computer Science</p>
                </div>
                <div>
                  <h4 className="font-bold text-sky-600 mb-2">Commerce Stream</h4>
                  <p className="text-sm text-gray-600">Accountancy, Business Studies, Economics, Mathematics</p>
                </div>
                <div>
                  <h4 className="font-bold text-sky-600 mb-2">Humanities Stream</h4>
                  <p className="text-sm text-gray-600">History, Political Science, Psychology, Sociology</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8 text-black">Teaching Methodology</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Microscope, title: "Experiential Learning", desc: "Learning by doing through labs and field trips." },
              { icon: Globe, title: "Digital Integration", desc: "Smart classrooms and digital resources." },
              { icon: Calculator, title: "Personalized Attention", desc: "Small class sizes for individual focus." }
            ].map((item, i) => (
              <div key={i} className="border border-gray-200 p-6 rounded-xl hover:shadow-lg transition-shadow">
                <item.icon className="text-yellow-500 mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
