'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
  {/* Decorative background elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 py-16">
    {/* Main Footer Content */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
      {/* Company Info */}
      <div className="lg:col-span-1">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
            Premier Properties
          </span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          Your trusted partner in finding exceptional properties. We deliver excellence in every transaction with integrity and expertise.
        </p>
        <div className="flex gap-3">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-teal-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-teal-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5"
            aria-label="Twitter"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-teal-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5"
            aria-label="Facebook"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-teal-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-teal-500 rounded-full"></div>
          Quick Links
        </h3>
        <ul className="space-y-3">
          <li>
            <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Home
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Contact Us
            </Link>
          </li>
          <li>
            <a href="#about" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              About Us
            </a>
          </li>
          <li>
            <a href="#services" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Our Services
            </a>
          </li>
          <li>
            <a href="#careers" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Careers
            </a>
          </li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-teal-500 rounded-full"></div>
          Services
        </h3>
        <ul className="space-y-3">
          <li>
            <a href="#residential" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Residential Sales
            </a>
          </li>
          <li>
            <a href="#commercial" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Commercial Properties
            </a>
          </li>
          <li>
            <a href="#investment" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Investment Advisory
            </a>
          </li>
          <li>
            <a href="#management" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Property Management
            </a>
          </li>
          <li>
            <a href="#valuation" className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-teal-400 transition-colors duration-200"></span>
              Valuation Services
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-teal-500 rounded-full"></div>
          Get in Touch
        </h3>
        <ul className="space-y-4">
          <li className="flex items-start gap-3 text-slate-400">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-sm leading-relaxed">
              <p className="text-white font-medium mb-1">Visit Us</p>
              123 Business Avenue<br />
              Suite 500<br />
              New York, NY 10001
            </div>
          </li>
          <li className="flex items-start gap-3 text-slate-400">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-sm">
              <p className="text-white font-medium mb-1">Email</p>
              <a href="mailto:info@premierproperties.com" className="hover:text-teal-400 transition-colors duration-200">
                info@premierproperties.com
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3 text-slate-400">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-sm">
              <p className="text-white font-medium mb-1">Call</p>
              <a href="tel:+15551234567" className="hover:text-teal-400 transition-colors duration-200">
                +1 (555) 123-4567
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="pt-8 border-t border-slate-800">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Premier Properties Group. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#privacy" className="text-slate-400 hover:text-white transition-colors duration-200">
            Privacy Policy
          </a>
          <a href="#terms" className="text-slate-400 hover:text-white transition-colors duration-200">
            Terms of Service
          </a>
          <a href="#cookies" className="text-slate-400 hover:text-white transition-colors duration-200">
            Cookie Policy
          </a>
          <a href="#sitemap" className="text-slate-400 hover:text-white transition-colors duration-200">
            Sitemap
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}