import React from 'react';

export default function ExtractionConfigModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
       <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
       <div className="relative w-full max-w-6xl bg-card-light dark:bg-card-dark rounded-2xl shadow-marsh overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
          <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-card-light dark:bg-card-dark z-20">
             <div>
                <h2 className="text-xl font-bold text-primary dark:text-white flex items-center gap-2.5">
                   <span className="material-symbols-outlined text-accent">cloud_upload</span>
                   Uploaded Documents
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                   Configure extraction parameters for your documents. Select the appropriate dictionary, strategy, and AI model. Flag items requiring Human-in-the-Loop (HITL) review if necessary.
                </p>
             </div>
             <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/50">
                <span className="material-symbols-outlined">close</span>
             </button>
          </div>

          <div className="flex-1 overflow-auto custom-scrollbar bg-slate-50 dark:bg-slate-950/30">
            <table className="w-full text-left border-collapse">
               <thead className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                     <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/4">Document Name</th>
                     <th className="px-4 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/5">Data Dictionary</th>
                     <th className="px-4 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/5">Extraction Strategy</th>
                     <th className="px-4 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/6">AI Model</th>
                     <th className="px-4 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-[100px]">Req. HITL</th>
                     <th className="px-4 py-4 w-[60px]"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-card-light dark:bg-card-dark">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0 border border-red-100 dark:border-red-900/30">
                              <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-xl">picture_as_pdf</span>
                           </div>
                           <div className="flex flex-col overflow-hidden">
                              <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate" title="PDF_FCC_EN_Policy (1).pdf">
                                 PDF_FCC_EN_Policy (1).pdf
                              </span>
                              <span className="text-xs text-slate-400 dark:text-slate-500">2.4 MB • Uploaded just now</span>
                           </div>
                        </div>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200">
                           <option>Japan_Policy_Test_V2</option>
                           <option>Global_Standard_V1</option>
                           <option>Property_Custom_04</option>
                        </select>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200">
                           <option>Contextual Extraction - V2</option>
                           <option>Pattern Matching</option>
                           <option>LLM Reasoning Only</option>
                        </select>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200">
                           <option>GPT 4o</option>
                           <option>GPT-4 Turbo</option>
                           <option>Claude 3.5 Sonnet</option>
                        </select>
                     </td>
                     <td className="px-4 py-4 text-center">
                        <input defaultChecked type="checkbox" className="h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent focus:ring-offset-0 cursor-pointer transition-colors"/>
                     </td>
                     <td className="px-4 py-4 text-center">
                        <button className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                           <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                     </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0 border border-red-100 dark:border-red-900/30">
                              <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-xl">picture_as_pdf</span>
                           </div>
                           <div className="flex flex-col overflow-hidden">
                              <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate" title="Allianz_2024_0501_Fire_Policy.pdf">
                                 Allianz_2024_0501_Fire_Policy.pdf
                              </span>
                              <span className="text-xs text-slate-400 dark:text-slate-500">1.8 MB • Uploaded 1 min ago</span>
                           </div>
                        </div>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200" defaultValue="Fire_Specialty_Dict">
                           <option>Japan_Policy_Test_V2</option>
                           <option value="Fire_Specialty_Dict">Fire_Specialty_Dict</option>
                        </select>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200" defaultValue="Contextual Extraction - V2">
                           <option value="Contextual Extraction - V2">Contextual Extraction - V2</option>
                           <option>Pattern Matching</option>
                        </select>
                     </td>
                     <td className="px-4 py-4">
                        <select className="block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200" defaultValue="GPT 4o">
                           <option value="GPT 4o">GPT 4o</option>
                           <option>GPT-4 Turbo</option>
                        </select>
                     </td>
                     <td className="px-4 py-4 text-center">
                        <input type="checkbox" className="h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent focus:ring-offset-0 cursor-pointer transition-colors"/>
                     </td>
                     <td className="px-4 py-4 text-center">
                        <button className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                           <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                     </td>
                  </tr>
               </tbody>
            </table>
          </div>

          <div className="px-8 py-5 bg-card-light dark:bg-card-dark border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 z-20 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
             <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-md border border-slate-100 dark:border-slate-700">
                <span className="material-symbols-outlined text-sm text-accent">info</span>
                <span>Retention Policy: Files are automatically removed after 30 days.</span>
             </div>
             <div className="flex items-center gap-3 w-full md:w-auto">
                <button onClick={onClose} className="flex-1 md:flex-none px-5 py-2.5 rounded-md font-medium text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                   Cancel
                </button>
                <button className="flex-1 md:flex-none px-6 py-2.5 bg-accent hover:bg-sky-500 text-white rounded-md font-semibold text-sm shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                   <span>Submit</span>
                   <span className="material-symbols-outlined text-lg">rocket_launch</span>
                </button>
             </div>
          </div>
       </div>
    </div>
  )
}
