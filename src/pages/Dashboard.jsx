import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-background-light dark:bg-background-dark">
      <main className="max-w-[1440px] mx-auto px-6 py-8 w-full">
        <div className="mb-8">
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-8">
            <a className="flex flex-col items-center justify-center border-b-[3px] border-marsh-accent text-marsh-blue dark:text-white pb-[13px] pt-2" href="#dashboard">
              <p className="text-sm font-bold leading-normal tracking-tight">My Extractions</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 hover:text-marsh-blue dark:hover:text-white hover:border-slate-300 pb-[13px] pt-2 transition-all" href="#">
              <p className="text-sm font-bold leading-normal tracking-tight">Shared with Me</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 hover:text-marsh-blue dark:hover:text-white hover:border-slate-300 pb-[13px] pt-2 transition-all" href="#templates">
              <p className="text-sm font-bold leading-normal tracking-tight">Templates</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 hover:text-marsh-blue dark:hover:text-white hover:border-slate-300 pb-[13px] pt-2 transition-all" href="#dictionaries">
              <p className="text-sm font-bold leading-normal tracking-tight">Data Dictionaries</p>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-card hover:shadow-card-hover transition-shadow duration-200">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide uppercase">Total Extractions</p>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-md text-marsh-blue dark:text-blue-300">
                <span className="material-symbols-outlined text-xl">database</span>
              </div>
            </div>
            <p className="text-marsh-blue dark:text-white text-4xl font-extrabold leading-tight mt-2">1,284</p>
            <p className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-sm">trending_up</span> +12.5% vs last month
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-card hover:shadow-card-hover transition-shadow duration-200">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide uppercase">Pending Reviews</p>
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-md text-amber-600 dark:text-amber-300">
                <span className="material-symbols-outlined text-xl">assignment_late</span>
              </div>
            </div>
            <p className="text-marsh-blue dark:text-white text-4xl font-extrabold leading-tight mt-2">24</p>
            <p className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-sm">arrow_downward</span> -5% from yesterday
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-card hover:shadow-card-hover transition-shadow duration-200">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide uppercase">Completed Today</p>
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-md text-emerald-600 dark:text-emerald-300">
                <span className="material-symbols-outlined text-xl">check_circle</span>
              </div>
            </div>
            <p className="text-marsh-blue dark:text-white text-4xl font-extrabold leading-tight mt-2">142</p>
            <p className="text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-sm">trending_down</span> -2.1% vs avg
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-card hover:shadow-card-hover transition-shadow duration-200">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide uppercase">Success Rate</p>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-md text-purple-600 dark:text-purple-300">
                <span className="material-symbols-outlined text-xl">bolt</span>
              </div>
            </div>
            <p className="text-marsh-blue dark:text-white text-4xl font-extrabold leading-tight mt-2">98.2%</p>
            <p className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-sm">trending_up</span> +0.4% improvement
            </p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden mb-8" id="dashboard">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-marsh-blue dark:text-white text-xl font-bold">Recent Documents</h3>
            <div className="flex gap-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center rounded-sm h-10 px-4 bg-white border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-lg">filter_list</span>
                Filter
              </button>
              <button className="flex-1 sm:flex-none flex items-center justify-center rounded-sm h-10 px-6 bg-marsh-accent text-white font-bold text-sm gap-2 hover:bg-sky-500 transition-all shadow-sm">
                <span className="material-symbols-outlined text-lg">add</span>
                New Extraction
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-marsh-blue dark:text-slate-300 uppercase text-[11px] font-bold tracking-widest">
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Document Name</th>
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Status</th>
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Data Dictionary</th>
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Model/Strategy</th>
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Date Uploaded</th>
                  <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr className="hover:bg-blue-50/30 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-marsh-blue dark:text-white">Commercial_Property_Policy_2024.pdf</p>
                        <p className="text-xs text-slate-500 mt-0.5">4.2 MB</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded text-xs font-bold border border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400">
                      <span className="size-1.5 rounded-full bg-emerald-500"></span>
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-400 font-medium">Property Clause v2.1</td>
                  <td className="px-6 py-5">
                    <span className="text-xs py-1 px-2 border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 rounded text-slate-600 dark:text-slate-400 font-mono">GPT-4-Turbo</span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">Oct 24, 2023 14:20</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to="/review" className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </Link>
                      <button className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">refresh</span>
                      </button>
                      <button className="tooltip-trigger relative p-2 hover:bg-rose-100 hover:text-rose-600 rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                 <tr className="hover:bg-blue-50/30 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-marsh-blue dark:text-white">Liability_Summary_Marsh_Final.docx</p>
                        <p className="text-xs text-slate-500 mt-0.5">1.8 MB</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded text-xs font-bold border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 text-amber-700 dark:text-amber-400">
                      <span className="size-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      Needs Review
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-400 font-medium">General Liability Core</td>
                  <td className="px-6 py-5">
                    <span className="text-xs py-1 px-2 border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 rounded text-slate-600 dark:text-slate-400 font-mono">Claude-3-Opus</span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">Oct 24, 2023 11:45</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to="/review" className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </Link>
                      <button className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">refresh</span>
                      </button>
                      <button className="tooltip-trigger relative p-2 hover:bg-rose-100 hover:text-rose-600 rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                 <tr className="hover:bg-blue-50/30 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-marsh-blue dark:text-white">Claim_History_Report_2023.xlsx</p>
                        <p className="text-xs text-slate-500 mt-0.5">12.5 MB</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded text-xs font-bold border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 text-marsh-blue dark:text-blue-300">
                      <span className="material-symbols-outlined text-xs animate-spin">refresh</span>
                      Processing
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-400 font-medium">Claims Audit Matrix</td>
                  <td className="px-6 py-5">
                    <span className="text-xs py-1 px-2 border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 rounded text-slate-600 dark:text-slate-400 font-mono">GPT-4-Vision</span>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">Oct 24, 2023 10:15</td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button className="tooltip-trigger relative p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">refresh</span>
                      </button>
                      <button className="tooltip-trigger relative p-2 hover:bg-rose-100 hover:text-rose-600 rounded text-slate-400 transition-colors">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-white dark:bg-slate-900 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Showing 1 to 4 of 1,284 results</p>
            <div className="flex gap-2">
              <button className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-50" disabled="">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="px-3 py-1 rounded bg-marsh-blue text-white text-xs font-bold">1</button>
              <button className="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold">2</button>
              <button className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-400">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-card" id="dictionaries">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-marsh-blue dark:text-white font-bold text-lg">Data Dictionaries</h3>
              <Link to="/dictionaries" className="flex items-center gap-1 text-xs font-bold text-marsh-accent hover:text-sky-500 bg-marsh-accent/10 hover:bg-marsh-accent/20 px-3 py-1.5 rounded transition-colors">
                <span className="material-symbols-outlined text-sm">add</span> Create New
              </Link>
            </div>
            <div className="p-0">
               <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg">book_2</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Asia Slip</p>
                    <p className="text-xs text-slate-500">24 fields • Last edited today</p>
                  </div>
                </div>
                <button className="p-1.5 text-slate-400 hover:text-marsh-blue hover:bg-slate-100 rounded transition-colors">
                  <span className="material-symbols-outlined text-xl">edit</span>
                </button>
              </div>
            </div>
          </div>

           <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-card" id="templates">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-marsh-blue dark:text-white font-bold text-lg">Available Templates</h3>
              <p className="text-xs text-slate-500 mt-1">Standardized formats for extraction</p>
            </div>
             <div className="p-0">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-slate-400 mt-0.5">assignment</span>
                        <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Standard Policy PDF</p>
                        <p className="text-xs text-slate-500 mt-1">Optimized for unstructured commercial policy documents.</p>
                        </div>
                    </div>
                </div>
             </div>
           </div>
        </div>

        <footer className="mt-12 py-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <div className="size-6 text-marsh-blue dark:text-slate-400 opacity-80">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
                </svg>
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-500">Marsh &amp; McLennan © 2026</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
