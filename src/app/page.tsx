export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
        <h2 className="text-4xl font-bold mb-4">Welcome to Homefax v1</h2>
        <p className="text-xl mb-6">Your comprehensive property intelligence platform for Calgary</p>
        <div className="flex space-x-4">
          <a href="/search" className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Search Properties
          </a>
          <a href="/auth" className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-900">
            Get Started
          </a>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">🏠 Property Profiles</h3>
          <p className="text-gray-600">Access detailed property information including history, assessments, and key metrics.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">📋 Maintenance Tracking</h3>
          <p className="text-gray-600">Track maintenance history and get predictive forecasts for upcoming maintenance needs.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">⚠️ Risk Assessment</h3>
          <p className="text-gray-600">Comprehensive environmental and structural risk assessment with home health scoring.</p>
        </div>
      </section>

      <section className="bg-white p-8 rounded-lg shadow">
        <h3 className="text-2xl font-bold mb-4">How It Works</h3>
        <ol className="space-y-4">
          <li className="flex items-start">
            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">1</span>
            <span>Search for a property address in Calgary</span>
          </li>
          <li className="flex items-start">
            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">2</span>
            <span>View comprehensive property details and risk assessment</span>
          </li>
          <li className="flex items-start">
            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">3</span>
            <span>Claim ownership and add your property records</span>
          </li>
          <li className="flex items-start">
            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">4</span>
            <span>Track maintenance and upload documents</span>
          </li>
        </ol>
      </section>
    </div>
  )
}
