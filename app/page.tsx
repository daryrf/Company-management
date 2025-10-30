'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [activeView, setActiveView] = useState('table');
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://json-placeholder.mock.beeceptor.com/companies');
      if (!response.ok) throw new Error('Failed to fetch companies');
      const data = await response.json();
      setCompanies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/alpinejs/3.13.3/cdn.min.js';
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Company Management System</h1>
          <p className="text-slate-600">Manage and explore company data with ease</p>
        </header>

        {/* Carousel Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div 
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: `
                <div 
                  x-data="{
                    currentSlide: 0,
                    images: [
                      'https://picsum.photos/800/400?random=1',
                      'https://picsum.photos/800/400?random=2',
                      'https://picsum.photos/800/400?random=3',
                      'https://picsum.photos/800/400?random=4'
                    ],
                    autoplay: null,
                    init() {
                      this.startAutoplay();
                    },
                    startAutoplay() {
                      this.autoplay = setInterval(() => {
                        this.next();
                      }, 4000);
                    },
                    stopAutoplay() {
                      clearInterval(this.autoplay);
                    },
                    next() {
                      this.currentSlide = (this.currentSlide + 1) % this.images.length;
                    },
                    prev() {
                      this.currentSlide = this.currentSlide === 0 ? this.images.length - 1 : this.currentSlide - 1;
                    },
                    goToSlide(index) {
                      this.currentSlide = index;
                      this.stopAutoplay();
                      this.startAutoplay();
                    }
                  }"
                  class="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden"
                >
                  <template x-for="(image, index) in images" :key="index">
                    <div
                      x-show="currentSlide === index"
                      x-transition:enter="transition ease-out duration-500"
                      x-transition:enter-start="opacity-0 transform translate-x-full"
                      x-transition:enter-end="opacity-100 transform translate-x-0"
                      x-transition:leave="transition ease-in duration-500"
                      x-transition:leave-start="opacity-100 transform translate-x-0"
                      x-transition:leave-end="opacity-0 transform -translate-x-full"
                      class="absolute inset-0"
                    >
                      <img :src="image" alt="Carousel slide" class="w-full h-full object-cover" />
                      <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                  </template>

                  <button
                    @click="prev(); stopAutoplay(); startAutoplay();"
                    class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-slate-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    @click="next(); stopAutoplay(); startAutoplay();"
                    class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-slate-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    <template x-for="(image, index) in images" :key="index">
                      <button
                        @click="goToSlide(index)"
                        :class="currentSlide === index ? 'bg-white w-8' : 'bg-white/50 w-2'"
                        class="h-2 rounded-full transition-all duration-300"
                      ></button>
                    </template>
                  </div>
                </div>
              `
            }}
          />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="border-b border-slate-200">
            <nav className="flex">
              <button
                onClick={() => setActiveView('table')}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-200 ${
                  activeView === 'table'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Company List
                </span>
              </button>
              <button
                onClick={() => setActiveView('registration')}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-200 ${
                  activeView === 'registration'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Register Company
                </span>
              </button>
            </nav>
          </div>

          <div className="p-6 sm:p-8">
            {activeView === 'table' ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">Companies Directory</h2>
                  <button
                    onClick={fetchCompanies}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh
                  </button>
                </div>

                {loading ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-600">Loading companies...</p>
                  </div>
                ) : error ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <svg className="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-800 font-medium mb-2">Error loading companies</p>
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider hidden sm:table-cell">Industry</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider hidden md:table-cell">Founded</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider hidden lg:table-cell">Headquarters</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {companies.map((company, index) => (
                          <tr key={index} className="hover:bg-slate-50 transition-colors duration-150">
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm mr-3">
                                  {company.name?.charAt(0) || 'C'}
                                </div>
                                <div>
                                  <div className="font-medium text-slate-900">{company.name || 'N/A'}</div>
                                  <div className="text-sm text-slate-500 sm:hidden">{company.industry || 'N/A'}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-700 hidden sm:table-cell">
                              <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {company.industry || 'N/A'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-700 hidden md:table-cell">{company.founded || 'N/A'}</td>
                            <td className="px-6 py-4 text-sm text-slate-700 hidden lg:table-cell">
                              <div className="flex items-center">
                                <svg className="w-4 h-4 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {company.headquarters || 'N/A'}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Register New Company</h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-slate-700 mb-2">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      className="w-full px-4 py-3 border border-slate-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                      placeholder="Enter company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-2">
                      Industry Sector <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="industry"
                        className="w-full px-4 py-3 border border-slate-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none appearance-none bg-white"
                      >
                        <option value="" className="text-slate-900">Select an industry</option>
                        <option value="technology" className="text-slate-900">Technology</option>
                        <option value="finance" className="text-slate-900">Finance</option>
                        <option value="healthcare" className="text-slate-900">Healthcare</option>
                        <option value="manufacturing" className="text-slate-900">Manufacturing</option>
                        <option value="retail" className="text-slate-900">Retail</option>
                        <option value="education" className="text-slate-900">Education</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">
                      Employee Size <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-3">
                      <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors duration-200">
                        <input type="radio" name="employeeSize" value="1-50" className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500" />
                        <span className="ml-3 text-slate-700">1-50 employees</span>
                      </label>
                      <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors duration-200">
                        <input type="radio" name="employeeSize" value="51-200" className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500" />
                        <span className="ml-3 text-slate-700">51-200 employees</span>
                      </label>
                      <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors duration-200">
                        <input type="radio" name="employeeSize" value="200+" className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500" />
                        <span className="ml-3 text-slate-700">200+ employees</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Contact Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                        placeholder="company@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-2">
                        Headquarters City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="city"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                        placeholder="Enter city name"
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-6">
                    <label className="flex items-start cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
                      />
                      <span className="ml-3 text-sm text-slate-700">
                        I agree to the Terms and Conditions and Privacy Policy. By submitting this information, I acknowledge that I have read and understood the company registration guidelines.
                      </span>
                    </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      Submit Registration
                    </button>
                    <button
                      type="button"
                      className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg transition-colors duration-200"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-8 text-center text-sm text-slate-600">
          <p>Company Management System © 2025. Built with Next.js, Tailwind CSS, and Alpine.js</p>
        </footer>
      </div>
    </div>
  );
}