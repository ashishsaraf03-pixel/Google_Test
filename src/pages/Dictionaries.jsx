import React from 'react';

export default function Dictionaries() {
  return (
    <div className="flex flex-1 overflow-hidden h-full">
      <aside className="w-80 lg:w-96 flex flex-col bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark z-10 h-full">
        <div className="p-4 border-b border-border-light dark:border-border-dark space-y-4">
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-accent hover:bg-accent-dark transition-colors text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>Create New Dictionary</span>
          </button>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input className="block w-full p-2.5 pl-10 text-sm text-slate-900 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-accent dark:text-white dark:placeholder-slate-400 placeholder:text-slate-400 focus:outline-none" placeholder="Search dictionaries..." required="" type="text"/>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="flex items-center gap-3 bg-accent/10 border border-accent/20 dark:border-accent/30 rounded-lg px-3 py-3 cursor-pointer group transition-all relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent"></div>
            <div className="text-accent flex items-center justify-center rounded-lg bg-white dark:bg-slate-800 shadow-sm shrink-0 size-10 border border-slate-100 dark:border-slate-700">
              <span className="material-symbols-outlined text-[20px]">book</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <p className="text-slate-900 dark:text-white text-sm font-bold leading-normal truncate">Property Policy</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-normal truncate">v2.1 • Updated 2h ago</p>
            </div>
            <div className="shrink-0 text-accent opacity-100">
              <span className="material-symbols-outlined text-[18px]">arrow_forward_ios</span>
            </div>
          </div>
          <div className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg px-3 py-3 cursor-pointer group transition-colors border border-transparent hover:border-border-light dark:hover:border-border-dark">
            <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 shrink-0 size-10 border border-transparent dark:border-slate-700">
              <span className="material-symbols-outlined text-[20px]">folder</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <p className="text-slate-700 dark:text-slate-200 text-sm font-medium leading-normal truncate group-hover:text-slate-900 dark:group-hover:text-white">Casualty Claims</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-normal leading-normal truncate">v1.0 • Updated Yesterday</p>
            </div>
          </div>
          <div className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg px-3 py-3 cursor-pointer group transition-colors border border-transparent hover:border-border-light dark:hover:border-border-dark">
            <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 shrink-0 size-10 border border-transparent dark:border-slate-700">
              <span className="material-symbols-outlined text-[20px]">folder</span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <p className="text-slate-700 dark:text-slate-200 text-sm font-medium leading-normal truncate group-hover:text-slate-900 dark:group-hover:text-white">Reinsurance Slip</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-normal leading-normal truncate">v3.4 • Updated Oct 24</p>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-border-light dark:border-border-dark">
          <p className="text-xs text-center text-slate-400 dark:text-slate-600">Showing 4 of 28 dictionaries</p>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-y-auto">
        <div className="bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Property Policy</h1>
                <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">Published</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">Version 2.1</span>
                <span className="size-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                <span>Last updated by Sarah Jenkins, 2h ago</span>
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Standard extraction schema for commercial property insurance policies covering physical assets and business interruption.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button className="flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-colors">
                <span className="material-symbols-outlined text-[18px] mr-2">edit_document</span>
                Edit Metadata
              </button>
              <button className="flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200 dark:hover:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors">
                <span className="material-symbols-outlined text-[18px] mr-2">delete</span>
                Delete
              </button>
            </div>
          </div>
        </div>

        <div className="px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Schema Fields <span className="text-slate-400 font-normal ml-1">(14)</span></h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <span className="material-symbols-outlined text-[18px]">filter_list</span>
                </span>
                <input className="pl-9 pr-4 py-1.5 text-sm bg-white dark:bg-slate-800 border border-border-light dark:border-border-dark rounded-md focus:border-accent focus:ring-1 focus:ring-accent w-48 transition-colors focus:outline-none" placeholder="Filter fields..." type="text"/>
              </div>
              <button className="flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors">
                <span className="material-symbols-outlined text-[20px] mr-1">add</span>
                Add Field
              </button>
            </div>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border-light dark:divide-border-dark text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Field Name</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Data Type</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Description</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right" scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark bg-white dark:bg-slate-900">
                  <tr className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-slate-400 mr-3 text-[20px]">key</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">Policy Number</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-accent dark:text-blue-400 ring-1 ring-inset ring-accent/20 dark:ring-blue-700/30">String</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-xs">Unique alphanumeric identifier for the policy.</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-slate-400 hover:text-accent transition-colors p-1" title="Edit">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button className="text-slate-400 hover:text-red-500 transition-colors p-1" title="Delete">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-slate-400 mr-3 text-[20px]">person</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">Insured Name</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-accent dark:text-blue-400 ring-1 ring-inset ring-accent/20 dark:ring-blue-700/30">String</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-xs">Legal name of the insured entity.</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-slate-400 hover:text-accent transition-colors p-1">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button className="text-slate-400 hover:text-red-500 transition-colors p-1">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-slate-400 mr-3 text-[20px]">payments</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">Premium Amount</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-md bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">Currency</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-xs">Total premium value before tax.</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-slate-400 hover:text-accent transition-colors p-1">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button className="text-slate-400 hover:text-red-500 transition-colors p-1">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400">Showing 1-6 of 14 fields</span>
              <div className="flex gap-2">
                <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-50" disabled="">
                  <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
