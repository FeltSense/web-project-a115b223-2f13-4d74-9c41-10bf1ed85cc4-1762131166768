export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-20 px-4">
  <div className="max-w-4xl mx-auto">
    {/* Header Section */}
    <div className="text-center mb-16">
      <div className="inline-block mb-4">
        <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase bg-blue-50 px-4 py-2 rounded-full">
          Professional Website Package
        </span>
      </div>
      <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
        Your Digital Foundation
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
        Everything you need to establish a powerful online presence for your real estate business
      </p>
    </div>

    {/* Pricing Card */}
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 hover:shadow-3xl transition-all duration-300">
      {/* Premium Badge */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-center">
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-5xl font-bold text-white">$29</span>
          <span className="text-blue-100 text-lg font-medium">one-time</span>
        </div>
        <p className="text-blue-50 mt-2 text-sm font-medium">No recurring fees • Lifetime access</p>
      </div>

      {/* Features List */}
      <div className="p-10 md:p-12">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
          Complete Website Features
        </h3>
        
        <div className="space-y-5 mb-10">
          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Extensive Property Listings System</p>
              <p className="text-slate-600 text-sm mt-1">Advanced search and filtering capabilities to showcase your entire portfolio</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Agent Team Showcase</p>
              <p className="text-slate-600 text-sm mt-1">Highlight your experienced team with profiles and local market expertise</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Free Property Valuation Tool</p>
              <p className="text-slate-600 text-sm mt-1">Integrated market analysis and valuation request system for lead generation</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Full-Service Client Journey</p>
              <p className="text-slate-600 text-sm mt-1">Complete support workflow from initial search through closing documentation</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Virtual Tours & Professional Photography</p>
              <p className="text-slate-600 text-sm mt-1">High-quality image galleries and immersive virtual tour integration</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-lg">Testimonials & Success Statistics</p>
              <p className="text-slate-600 text-sm mt-1">Proven track record display with client reviews and performance metrics</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=a115b223-2f13-4d74-9c41-10bf1ed85cc4'}
          className="w-full bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl text-lg group relative overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Get Started Today - $29
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </button>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-medium">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="font-medium">Instant Access</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Lifetime Updates</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Guarantee */}
    <div className="text-center mt-12">
      <p className="text-slate-600 text-sm">
        ✨ <span className="font-semibold">One-time payment.</span> No subscriptions, no hidden fees. Own your website forever.
      </p>
    </div>
  </div>
</div>
  );
}