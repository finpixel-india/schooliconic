import { FileText, Calendar, CheckCircle } from 'lucide-react';

export default function Admissions() {
  return (
    <div className="bg-white">
      <div className="bg-sky-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-sky-100">Join the Apex Academy family. Your journey starts here.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-black border-l-4 border-yellow-400 pl-4">Admission Process</h2>
              <div className="space-y-6">
                {[
                  { title: "1. Online Application", desc: "Fill out the online enquiry form or download the application form." },
                  { title: "2. School Visit & Interaction", desc: "Schedule a campus tour and interaction session with the coordinators." },
                  { title: "3. Assessment", desc: "A basic assessment for Grade 1 onwards to understand the child's learning level." },
                  { title: "4. Document Submission", desc: "Submit the required documents (Birth Certificate, Transfer Certificate, etc.)." },
                  { title: "5. Fee Payment", desc: "Complete the admission formalities by paying the admission fee." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-lg">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{step.title}</h3>
                      <p className="text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6 text-black border-l-4 border-yellow-400 pl-4">Criteria & Eligibility</h2>
              <p className="text-gray-600 mb-4">
                Admission is granted on a first-come, first-served basis, subject to availability of seats. We look for students who demonstrate curiosity, respect, and a willingness to learn.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Nursery: 3+ Years</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> LKG: 4+ Years</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> UKG: 5+ Years</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Grade 1: 6+ Years</li>
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold mb-4">Important Dates</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <Calendar className="text-sky-500 shrink-0" />
                  <div>
                    <span className="block font-bold text-sm">Applications Open</span>
                    <span className="text-gray-600 text-sm">October 1st, 2023</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Calendar className="text-sky-500 shrink-0" />
                  <div>
                    <span className="block font-bold text-sm">Entrance Test</span>
                    <span className="text-gray-600 text-sm">December 15th, 2023</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Calendar className="text-yellow-500 shrink-0" />
                  <div>
                    <span className="block font-bold text-sm">Session Begins</span>
                    <span className="text-gray-600 text-sm">April 1st, 2024</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-black text-white p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Downloads</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-2 hover:text-yellow-400 transition-colors">
                  <FileText size={18} /> Admission Form (PDF)
                </a>
                <a href="#" className="flex items-center gap-2 hover:text-yellow-400 transition-colors">
                  <FileText size={18} /> Fee Structure (PDF)
                </a>
                <a href="#" className="flex items-center gap-2 hover:text-yellow-400 transition-colors">
                  <FileText size={18} /> School Prospectus
                </a>
              </div>
            </div>
            
            <div className="bg-yellow-400 p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold mb-2 text-black">Have Questions?</h3>
              <p className="text-black/80 mb-4 text-sm">Contact our admissions office for any queries.</p>
              <a href="tel:+1234567890" className="inline-block bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-gray-800 transition-colors">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
