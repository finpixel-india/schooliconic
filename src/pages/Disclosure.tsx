export default function Disclosure() {
  return (
    <div className="bg-white">
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Mandatory Disclosure</h1>
          <p className="text-gray-400">Compliance and Transparency</p>
        </div>
      </div>

      <section className="py-16 container mx-auto px-4 max-w-4xl">
        <div className="prose max-w-none text-gray-700">
          <p className="mb-8">
            In compliance with the regulations, the following information is provided for the public domain.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody>
                {[
                  ["Name of the School", "Apex Academy"],
                  ["Affiliation Number", "123456"],
                  ["School Code", "98765"],
                  ["Complete Address", "123 Learning Lane, Knowledge City, ST 12345"],
                  ["Principal Name & Qualification", "Dr. Robert Anderson, Ph.D."],
                  ["School Email ID", "info@apexacademy.edu"],
                  ["Contact Details", "+1 234 567 8900"],
                  ["Year of Establishment", "1995"],
                  ["Status of Affiliation", "Provisional"],
                  ["Period of Affiliation", "01/04/2020 to 31/03/2025"]
                ].map(([key, value], i) => (
                  <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 font-bold text-gray-900 w-1/3">{key}</td>
                    <td className="p-4">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 space-y-4">
            <h3 className="text-xl font-bold text-black">Documents</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><a href="#" className="text-sky-600 hover:underline">Copy of Affiliation Letter</a></li>
              <li><a href="#" className="text-sky-600 hover:underline">Society Registration Certificate</a></li>
              <li><a href="#" className="text-sky-600 hover:underline">No Objection Certificate (NOC)</a></li>
              <li><a href="#" className="text-sky-600 hover:underline">Building Safety Certificate</a></li>
              <li><a href="#" className="text-sky-600 hover:underline">Fire Safety Certificate</a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
