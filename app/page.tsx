export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to Your Analyser
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Get comprehensive fundamental research reports on any Indian stock
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-700 mb-4">
              📊 Professional stock analysis in just 60 minutes after payment
            </p>
            <p className="text-gray-600 mb-6">
              Our fundamental research reports provide deep insights into company financials, 
              competitive positioning, and growth potential to help you make informed investment decisions.
            </p>
            <a
              href="/consulting"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Get Your Report Now →
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Your Analyser?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Lightning Fast
              </h3>
              <p className="text-gray-600">
                Get your comprehensive research report within 60 minutes after payment. No waiting around.
              </p>
            </div>

            <div className="bg-indigo-50 p-6 rounded-lg">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Detailed Analysis
              </h3>
              <p className="text-gray-600">
                Fundamental research covering financial statements, ratios, industry analysis, and competitive positioning.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Educational Focus
              </h3>
              <p className="text-gray-600">
                Reports designed to educate investors about the stock without providing buy/sell recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Affordable Pricing
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-center text-gray-700 mb-6">
              Our reports start from just <span className="text-2xl font-bold text-blue-600">₹29</span>
            </p>
            <p className="text-center text-gray-600 mb-6">
              Final price depends on the plan and analysis depth you choose
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-gray-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold mb-2">Basic</h3>
                <p className="text-2xl font-bold text-blue-600 mb-3">₹29</p>
                <ul className="text-gray-600 text-sm space-y-2 mb-4">
                  <li>✓ Basic Fundamentals</li>
                  <li>✓ Financial Ratios</li>
                  <li>✓ 60 Min Delivery</li>
                </ul>
              </div>
              <div className="border-2 border-blue-600 rounded-lg p-6 text-center bg-blue-50">
                <h3 className="text-lg font-bold mb-2">Standard</h3>
                <p className="text-2xl font-bold text-blue-600 mb-3">₹99</p>
                <ul className="text-gray-600 text-sm space-y-2 mb-4">
                  <li>✓ All Basic Features</li>
                  <li>✓ Industry Analysis</li>
                  <li>✓ Competitive Analysis</li>
                  <li>✓ 60 Min Delivery</li>
                </ul>
              </div>
              <div className="border border-gray-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold mb-2">Premium</h3>
                <p className="text-2xl font-bold text-blue-600 mb-3">₹299</p>
                <ul className="text-gray-600 text-sm space-y-2 mb-4">
                  <li>✓ All Standard Features</li>
                  <li>✓ Deep Fundamentals</li>
                  <li>✓ Stock Comparison</li>
                  <li>✓ 60 Min Delivery</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Analyze Your Stock?
          </h2>
          <p className="text-lg mb-8">
            Get your fundamental research report delivered in 60 minutes
          </p>
          <a
            href="/consulting"
            className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
          >
            Start Your Analysis →
          </a>
        </div>
      </section>
    </div>
  );
}
