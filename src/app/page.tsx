import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">MonsoonWars</h1>
          <nav className="space-x-6">
            <Link href="/plan/generate" className="text-gray-600 hover:text-gray-900">
              Create Plan
            </Link>
            <Link href="/alerts" className="text-gray-600 hover:text-gray-900">
              Alerts
            </Link>
            <Link href="/community" className="text-gray-600 hover:text-gray-900">
              Community
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Be Prepared for Monsoon Season
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Create a personalized preparedness plan for your household. Get AI-powered guidance, 
            emergency checklists, and real-time alerts to keep your family safe.
          </p>
          <Link
            href="/plan/generate"
            className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your Preparedness Plan
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Plans</h3>
            <p className="text-gray-600">
              AI-generated preparedness plans tailored to your location, household, and needs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🌤️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Weather Guidance</h3>
            <p className="text-gray-600">
              Real-time weather data and actionable guidance for your area.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Support</h3>
            <p className="text-gray-600">
              Connect with neighbors and get help during emergencies.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-blue-600 rounded-lg p-8 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold">60+</p>
              <p className="text-blue-100">Countries Covered</p>
            </div>
            <div>
              <p className="text-3xl font-bold">3B+</p>
              <p className="text-blue-100">People at Risk</p>
            </div>
            <div>
              <p className="text-3xl font-bold">40+</p>
              <p className="text-blue-100">Languages Supported</p>
            </div>
            <div>
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-blue-100">Offline Access</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            MonsoonWars - Empowering communities for monsoon preparedness
          </p>
        </div>
      </footer>
    </div>
  );
}
