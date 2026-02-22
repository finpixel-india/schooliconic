const newsItems = [
  { 
    id: 1, 
    title: "Annual Sports Day 2023", 
    date: "Oct 25, 2023", 
    category: "Events", 
    content: "The Annual Sports Day will be held on Nov 15th. Students are requested to register for events with their respective house captains.",
    type: "event"
  },
  { 
    id: 2, 
    title: "Mid-Term Examination Dates", 
    date: "Oct 20, 2023", 
    category: "Academics", 
    content: "Mid-term exams for classes 6-12 will commence from Nov 1st. The detailed datesheet is available on the school portal.",
    type: "notice"
  },
  { 
    id: 3, 
    title: "Inter-School Debate Winners", 
    date: "Oct 15, 2023", 
    category: "Achievements", 
    content: "Our school team won the First Prize in the City Inter-School Debate Competition. Kudos to the team!",
    type: "achievement"
  },
  { 
    id: 4, 
    title: "Winter Break Announcement", 
    date: "Oct 10, 2023", 
    category: "Notice", 
    content: "School will remain closed for winter break from Dec 25th to Jan 5th.",
    type: "notice"
  },
  { 
    id: 5, 
    title: "Parent-Teacher Meeting", 
    date: "Oct 05, 2023", 
    category: "Events", 
    content: "PTM for Term 1 results will be held on Oct 30th from 9 AM to 1 PM.",
    type: "event"
  }
];

export default function News() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Notices</h1>
          <p className="text-xl text-gray-300">Stay updated with the latest happenings.</p>
        </div>
      </div>

      <section className="py-20 container mx-auto px-4 max-w-5xl">
        <div className="space-y-6">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row gap-6">
              <div className="md:w-32 flex-shrink-0 flex flex-col items-center justify-center bg-sky-50 rounded-lg p-4 text-center">
                <span className="text-2xl font-bold text-sky-600">{item.date.split(' ')[1].replace(',', '')}</span>
                <span className="text-sm font-medium text-gray-600 uppercase">{item.date.split(' ')[0]}</span>
                <span className="text-xs text-gray-400 mt-1">{item.date.split(' ')[2]}</span>
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider
                    ${item.type === 'event' ? 'bg-yellow-100 text-yellow-700' : 
                      item.type === 'notice' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                  `}>
                    {item.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 hover:text-sky-600 transition-colors cursor-pointer">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
