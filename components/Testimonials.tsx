export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
  {/* Decorative Elements */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
  
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    {/* Section Header */}
    <div className="text-center max-w-3xl mx-auto mb-16">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Client Success Stories
      </div>
      <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
        Trusted by Industry Leaders
      </h2>
      <p className="text-xl text-slate-600">
        See how Premier Properties Group has transformed businesses and exceeded expectations
      </p>
    </div>

    {/* Testimonials Slider */}
    <div className="relative max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Testimonial 1 */}
        <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-blue-200 transform hover:-translate-y-2">
          <div className="flex items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <img 
                src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg" 
                alt="Michael Chen"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Michael Chen</h3>
              <p className="text-slate-600 text-sm font-medium">CEO, TechVenture Solutions</p>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <svg className="absolute -top-2 -left-2 w-10 h-10 text-blue-100 opacity-50" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
            </svg>
            <p className="text-slate-700 text-lg leading-relaxed pl-6 relative z-10">
              "Working with Premier Properties Group cut our operational costs by <span className="font-bold text-blue-600">32% in just 6 months</span>. Their strategic approach and attention to detail transformed our entire workflow. The ROI was evident within the first quarter, and their team's responsiveness is unmatched."
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Client
            </div>
            <span className="text-slate-300">•</span>
            <span>6 months partnership</span>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-teal-200 transform hover:-translate-y-2">
          <div className="flex items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <img 
                src="https://cdn.pixabay.com/photo/2017/08/06/12/52/woman-2592247_1280.jpg" 
                alt="Sarah Martinez"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all duration-300"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Sarah Martinez</h3>
              <p className="text-slate-600 text-sm font-medium">Director of Operations, GlobalReach Inc.</p>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <svg className="absolute -top-2 -left-2 w-10 h-10 text-teal-100 opacity-50" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
            </svg>
            <p className="text-slate-700 text-lg leading-relaxed pl-6 relative z-10">
              "The implementation was seamless and <span className="font-bold text-teal-600">completed 3 weeks ahead of schedule</span>. What impressed me most was their proactive communication—they anticipated challenges before they became problems. Our team productivity increased by 45%, and the training support was exceptional."
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Client
            </div>
            <span className="text-slate-300">•</span>
            <span>1 year partnership</span>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-indigo-200 transform hover:-translate-y-2">
          <div className="flex items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <img 
                src="https://cdn.pixabay.com/photo/2016/11/29/03/35/man-1867175_1280.jpg" 
                alt="David Thompson"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-indigo-100 group-hover:ring-indigo-200 transition-all duration-300"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">David Thompson</h3>
              <p className="text-slate-600 text-sm font-medium">Founder, Innovate Digital Agency</p>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <svg className="absolute -top-2 -left-2 w-10 h-10 text-indigo-100 opacity-50" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
            </svg>
            <p className="text-slate-700 text-lg leading-relaxed pl-6 relative z-10">
              "As a startup, we needed a partner who understood our growth trajectory. Premier Properties Group delivered a scalable solution that <span className="font-bold text-indigo-600">saved us $18,000 monthly</span> compared to our previous setup. Their expertise in automation freed up 15 hours per week for our team to focus on innovation."
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Client
            </div>
            <span className="text-slate-300">•</span>
            <span>8 months partnership</span>
          </div>
        </div>

        {/* Testimonial 4 */}
        <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-purple-200 transform hover:-translate-y-2">
          <div className="flex items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <img 
                src="https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg" 
                alt="Jennifer Park"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-purple-100 group-hover:ring-purple-200 transition-all duration-300"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Jennifer Park</h3>
              <p className="text-slate-600 text-sm font-medium">VP of Strategy, Meridian Consulting</p>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <svg className="absolute -top-2 -left-2 w-10 h-10 text-purple-100 opacity-50" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
            </svg>
            <p className="text-slate-700 text-lg leading-relaxed pl-6 relative z-10">
              "We've worked with several firms, but none match Premier Properties Group's level of expertise. Their data-driven approach helped us <span className="font-bold text-purple-600">increase client retention by 67%</span>. The custom analytics dashboard they built gives us insights we never had before. Absolutely game-changing."
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Client
            </div>
            <span className="text-slate-300">•</span>
            <span>2 years partnership</span>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom Stats */}
    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
      <div className="text-center">
        <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
        <div className="text-slate-600 text-sm">Happy Clients</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold text-teal-600 mb-2">98%</div>
        <div className="text-slate-600 text-sm">Satisfaction Rate</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold text-indigo-600 mb-2">4.9/5</div>
        <div className="text-slate-600 text-sm">Average Rating</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
        <div className="text-slate-600 text-sm">Support Available</div>
      </div>
    </div>
  </div>
</section>
  );
}