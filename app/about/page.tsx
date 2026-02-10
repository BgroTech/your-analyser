export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            About Your Analyser
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Your Analyser is India's fastest fundamental research platform, delivering comprehensive stock analysis 
            in just 60 minutes after payment. We believe that informed investing starts with detailed, accessible research.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide comprehensive, accurate, and timely fundamental research reports on Indian stocks, 
              empowering individual investors to make informed investment decisions without confusion or overwhelming information.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become India's most trusted platform for fundamental stock research, making professional-grade 
              analysis accessible to every investor, regardless of their experience level.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Your Analyser?</h2>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="text-3xl">⚡</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">Get comprehensive reports within 60 minutes of payment completion</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">📊</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Deep Analysis</h3>
                <p className="text-gray-600">Covering financial statements, ratios, industry trends, and competitive positioning</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">💰</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Affordable Pricing</h3>
                <p className="text-gray-600">Starting from just ₹29, with plans for every budget and requirement</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🎓</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Educational Approach</h3>
                <p className="text-gray-600">Reports designed to educate, not to give buy/sell recommendations</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🔐</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Professional Quality</h3>
                <p className="text-gray-600">Research conducted with the same rigor as institutional analysis</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">📱</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Easy Process</h3>
                <p className="text-gray-600">Simple form with WhatsApp-based payment and delivery</p>
              </div>
            </div>
          </div>
        </div>

        {/* What We Analyze */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">What We Include in Our Reports</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Financial Analysis</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ Revenue and profit trends (5-10 years)</li>
                <li>✓ Financial ratios and metrics</li>
                <li>✓ Debt and liquidity analysis</li>
                <li>✓ Return on investment metrics</li>
                <li>✓ Cash flow analysis</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-3">Business Analysis</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ Industry overview and trends</li>
                <li>✓ Competitive positioning</li>
                <li>✓ Business model analysis</li>
                <li>✓ Growth drivers and risks</li>
                <li>✓ Management quality assessment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1</div>
              <h3 className="font-bold mb-2">Fill Form</h3>
              <p className="text-blue-100">Complete our quick form with stock details</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2">2</div>
              <h3 className="font-bold mb-2">Make Payment</h3>
              <p className="text-blue-100">Simple WhatsApp payment link</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2">3</div>
              <h3 className="font-bold mb-2">Analysis Begins</h3>
              <p className="text-blue-100">We start your research immediately</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2">4</div>
              <h3 className="font-bold mb-2">Get Report</h3>
              <p className="text-blue-100">Within 60 minutes of payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
