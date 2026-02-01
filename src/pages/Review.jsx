import React from 'react';
import { Link } from 'react-router-dom';

export default function Review() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light text-slate-900 font-display antialiased">
        <header className="flex-none z-30 bg-white border-b border-slate-200 shadow-sm relative">
             <div className="px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="size-9 bg-brand-navy rounded-lg flex items-center justify-center text-white shadow-sm">
                            <span className="material-symbols-outlined text-[20px]">description</span>
                        </div>
                        <div className="flex flex-col justify-center">
                            <div className="flex items-baseline gap-1.5">
                                <h1 className="text-brand-navy text-lg font-extrabold leading-none tracking-wide uppercase">MARSH</h1>
                                <span className="text-slate-500 text-lg font-medium leading-none tracking-tight">DocIngest</span>
                            </div>
                            <span className="text-slate-400 text-[10px] font-semibold mt-1 tracking-wide uppercase">Extraction Review</span>
                        </div>
                    </Link>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <span className="text-slate-900 font-bold text-sm">Commercial_Property_Binder_Q3.pdf</span>
                            <span className="bg-primary/10 text-primary text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-primary/20">Processing</span>
                        </div>
                        <span className="text-slate-500 text-xs">ID: #8829-KA-2991</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-4 mr-4 text-xs font-medium text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Live Sync
                        </div>
                    </div>
                    <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-brand-navy transition-colors">
                        <span className="material-symbols-outlined text-[20px]">settings</span>
                    </button>
                    <div className="h-6 w-px bg-slate-200 mx-1"></div>
                    <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-dark text-white px-5 text-sm font-bold shadow-sm transition-all hover:shadow-md transform active:scale-95">
                        <span className="material-symbols-outlined text-[20px]">check_circle</span>
                        Confirm &amp; Export
                    </button>
                </div>
             </div>
        </header>

        <main className="flex-1 flex flex-row overflow-hidden relative">
            <section className="w-1/2 lg:w-7/12 bg-slate-100 flex flex-col relative border-r border-slate-200 group/viewer select-none overflow-hidden">
                 <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 glass-panel border border-slate-200/60 rounded-full px-2 py-1.5 shadow-floating transition-opacity duration-300 bg-white/95 backdrop-blur-md">
                    <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">remove</span>
                    </button>
                    <div className="text-xs font-bold text-slate-700 w-12 text-center tabular-nums">100%</div>
                    <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                    <div className="h-4 w-px bg-slate-200 mx-1"></div>
                    <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">crop_free</span>
                    </button>
                 </div>

                 <div className="flex-1 overflow-auto p-8 flex justify-center items-start bg-slate-200/50">
                     <div className="relative shadow-2xl ring-1 ring-slate-900/5 bg-white w-[800px] min-h-[1100px]">
                        <img alt="Document Page 1" className="w-full h-auto opacity-95 pointer-events-none select-none" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANX9WSKvIgaPoVmon8RJu0KzSCwZbx5AQ6rIpz5P8cOMAv5TYKLaUEyIFKaLNbUzDtSWEoomobx9MFEhoN4SIamEKSQ1ltV17FfMq0Pj0RvyWuK4LZeFfxRKjbUACsTC9cehBYemBP9-gdX8c0O7EDSYRCg53riCn7cnSzI44FyJLcKf21VRnL_0LMJ0szCLOzEuciJJ4H_Nk2K1v8rVBp9Z2oEECffzdn4TDlOulbNkIxosmshmsEQKPayb8jumCzaS5W3-Feaoo"/>
                        <div className="absolute top-[14.2%] left-[62%] w-[20%] h-[2.2%] border-2 border-primary bg-primary/10 cursor-pointer z-10 rounded-[2px] animate-pulse-border">
                             <div className="absolute -top-8 left-0 bg-brand-navy text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap flex items-center gap-1">
                                <span className="material-symbols-outlined text-[10px]">tag</span> Policy Number
                             </div>
                        </div>
                        <div className="absolute top-[55%] left-[10%] w-[80%] h-[15%] border-2 border-dashed border-slate-300 bg-slate-400/5 hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer rounded-[2px]">
                            <div className="absolute -top-6 left-0 bg-white text-slate-500 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                                Description of Operations
                            </div>
                        </div>
                     </div>
                 </div>

                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel border border-slate-200 rounded-full px-4 py-2 flex items-center gap-4 shadow-floating bg-white/95 backdrop-blur-md">
                    <button className="text-slate-400 hover:text-slate-700 disabled:opacity-50"><span className="material-symbols-outlined text-lg">chevron_left</span></button>
                    <span className="text-xs font-bold text-slate-700 tracking-wide">PAGE 1 OF 12</span>
                    <button className="text-slate-700 hover:text-primary"><span className="material-symbols-outlined text-lg">chevron_right</span></button>
                 </div>
            </section>

            <section className="w-1/2 lg:w-5/12 bg-white flex flex-col z-10 shadow-xl border-l border-slate-200">
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between flex-none bg-white">
                    <div>
                        <h2 className="text-brand-navy text-xl font-bold tracking-tight">Extracted Data</h2>
                        <p className="text-slate-500 text-xs mt-1">Review and verify the extracted fields below.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex flex-col items-end">
                            <span className="text-xs font-bold text-slate-700">Confidence</span>
                            <span className="text-[10px] text-slate-400">Average Score</span>
                        </div>
                        <div className="h-10 w-10 rounded-full border-4 border-green-500 flex items-center justify-center text-[10px] font-bold text-brand-navy bg-green-50">
                            94%
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-slate-50/30">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-white sticky top-0 z-10 shadow-sm">
                            <tr>
                                <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-1/4 border-b border-slate-100">Field Name</th>
                                <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-1/3 border-b border-slate-100">Extracted Value</th>
                                <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest w-1/6 border-b border-slate-100">Score</th>
                                <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right w-1/6 border-b border-slate-100">Verify</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            <tr className="group hover:bg-slate-50 transition-colors">
                                <td className="px-5 py-4 align-top">
                                    <span className="text-xs font-bold text-brand-navy block">Policy Number</span>
                                    <span className="text-[10px] text-slate-400">Primary Key</span>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <input className="w-full text-sm font-medium text-slate-900 border-slate-200 rounded focus:border-primary focus:ring-1 focus:ring-primary/50 transition-shadow" type="text" defaultValue="MC-9982-12"/>
                                </td>
                                <td className="px-5 py-4 align-top pt-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="bg-green-500 h-full" style={{width: '98%'}}></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-green-600">98%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input defaultChecked className="sr-only peer" type="checkbox"/>
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </td>
                            </tr>
                            <tr className="group hover:bg-slate-50 transition-colors">
                                <td className="px-5 py-4 align-top">
                                    <span className="text-xs font-bold text-brand-navy block">Effective Date</span>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <input className="w-full text-sm font-medium text-slate-900 border-slate-200 rounded focus:border-primary focus:ring-1 focus:ring-primary/50 transition-shadow" type="text" defaultValue="Oct 12, 2023"/>
                                </td>
                                <td className="px-5 py-4 align-top pt-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="bg-green-500 h-full" style={{width: '95%'}}></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-green-600">95%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input defaultChecked className="sr-only peer" type="checkbox"/>
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </td>
                            </tr>
                            <tr className="group bg-slate-50/50 hover:bg-slate-50 transition-colors border-l-2 border-primary">
                                <td className="px-5 py-4 align-top">
                                    <span className="text-xs font-bold text-brand-navy block">Description of Ops</span>
                                    <span className="text-[10px] text-primary flex items-center gap-1 mt-1 font-semibold">
                                        <span className="material-symbols-outlined text-[12px]">text_fields</span> Long Text
                                    </span>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <div className="relative w-full">
                                        <textarea className="block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring focus:ring-primary/20 sm:text-xs text-slate-700 leading-relaxed scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent resize-y" rows="5" defaultValue="The Named Insured includes any person or organization for whom you are performing operations when you and such person or organization have agreed in writing in a contract or agreement that such person or organization be added as an additional insured on your policy. Such person or organization is an additional insured only with respect to liability for 'bodily injury', 'property damage' or 'personal and advertising injury' caused, in whole or in part, by: 1. Your acts or omissions; or 2. The acts or omissions of those acting on your behalf; in the performance of your ongoing operations for the additional insured. A person's or organization's status as an additional insured under this endorsement ends when your operations for that additional insured are completed."></textarea>
                                        <div className="absolute bottom-2 right-2 pointer-events-none text-slate-400">
                                            <span className="material-symbols-outlined text-[14px]">drag_handle</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="bg-yellow-400 h-full" style={{width: '88%'}}></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-yellow-600">88%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input className="sr-only peer" type="checkbox"/>
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </td>
                            </tr>
                            <tr className="group hover:bg-slate-50 transition-colors">
                                <td className="px-5 py-4 align-top">
                                    <span className="text-xs font-bold text-brand-navy block">Policy Exclusions</span>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <details className="group/details text-xs text-slate-600 bg-white border border-slate-200 rounded p-2 open:shadow-sm open:border-slate-300">
                                        <summary className="font-bold text-brand-navy cursor-pointer list-none flex items-center gap-1 select-none">
                                            <span className="material-symbols-outlined text-[14px] transition-transform group-open/details:rotate-90 text-slate-400">chevron_right</span>
                                            <span>View Exclusions List (15 items)</span>
                                        </summary>
                                        <div className="mt-2 pl-5 space-y-1 leading-relaxed border-l-2 border-slate-100 ml-1">
                                            <p>1. Asbestos Exclusion</p>
                                            <p>2. Nuclear Energy Liability Exclusion</p>
                                            <p>3. Pollution Exclusion (Total)</p>
                                            <p>4. War or Military Action Exclusion</p>
                                            <p>5. Employment-Related Practices Exclusion</p>
                                            <p>... [View Full Document for Complete List]</p>
                                        </div>
                                    </details>
                                </td>
                                <td className="px-5 py-4 align-top pt-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="bg-green-500 h-full" style={{width: '92%'}}></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-green-600">92%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input defaultChecked className="sr-only peer" type="checkbox"/>
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </td>
                            </tr>
                            <tr className="group bg-orange-50/30 hover:bg-orange-50/60 transition-colors">
                                <td className="px-5 py-4 align-top">
                                    <span className="text-xs font-bold text-brand-navy block">Premium</span>
                                    <span className="text-[10px] text-orange-600 font-medium flex items-center gap-1 mt-0.5">
                                        <span className="material-symbols-outlined text-[12px]">warning</span> Low Confidence
                                    </span>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <input className="w-full text-sm font-medium text-slate-900 border-orange-300 bg-white rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-shadow" type="text" defaultValue="$ 12,500.00"/>
                                </td>
                                <td className="px-5 py-4 align-top pt-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="bg-orange-500 h-full" style={{width: '45%'}}></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-orange-600">45%</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-top pt-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input className="sr-only peer" type="checkbox"/>
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="p-8 flex flex-col items-center justify-center text-slate-400 gap-2 opacity-60">
                        <span className="material-symbols-outlined text-4xl">check_circle_outline</span>
                        <span className="text-sm font-medium">End of extracted fields</span>
                    </div>
                    <div className="h-10"></div>
                </div>

                <div className="flex-none p-4 bg-white border-t border-slate-200 z-20 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between">
                        <div className="text-[10px] text-slate-400 flex items-center gap-4 font-semibold uppercase tracking-wider">
                            <span className="flex items-center gap-1">5 Verified</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span className="flex items-center gap-1 text-orange-500">1 Needs Review</span>
                        </div>
                        <button className="flex items-center justify-center rounded-lg bg-brand-navy text-white px-6 py-2.5 text-sm font-bold shadow-lg shadow-brand-navy/20 hover:bg-slate-800 transition-all hover:-translate-y-0.5">
                            Mark All as Reviewed
                        </button>
                    </div>
                </div>
            </section>
        </main>
    </div>
  )
}
