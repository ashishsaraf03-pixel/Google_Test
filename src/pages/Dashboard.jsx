import React from 'react';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

export default function Dashboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display pb-12">
      {/* Header (Specific to Screen 3) */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-marsh-blue/10 dark:border-slate-800 bg-marsh-blue dark:bg-slate-900 px-6 sm:px-10 py-3 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-4 text-white">
            <button className="flex items-center justify-center p-2 rounded hover:bg-white/10 text-white/80 transition-colors">
                <Icon name="menu" />
            </button>
            <div className="flex items-center gap-3">
                <div className="size-8 text-white">
                    <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
                    </svg>
                </div>
                <h2 className="text-white text-xl font-bold leading-tight tracking-tight uppercase">MARSH <span className="font-light border-l border-white/30 ml-2 pl-3">DocIngest</span></h2>
            </div>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
            <label className="flex flex-col min-w-40 h-10 max-w-md w-full">
                <div className="flex w-full flex-1 items-stretch rounded-full bg-white/10 border border-white/20 h-full overflow-hidden focus-within:ring-2 focus-within:ring-marsh-accent focus-within:border-marsh-accent transition-all">
                    <div className="text-white/60 flex border-none items-center justify-center pl-4">
                        <Icon name="search" className="text-xl" />
                    </div>
                    <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent text-white focus:ring-0 h-full placeholder:text-white/60 px-4 pl-2 text-sm outline-none" placeholder="Search extractions..." defaultValue="" />
                </div>
            </label>
            <div className="flex gap-2 relative">
                <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors">
                    <Icon name="settings" />
                </button>
                <div className="relative">
                    <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors relative z-10">
                        <Icon name="notifications" />
                        <span className="absolute top-2.5 right-2.5 size-2 bg-marsh-accent rounded-full border-2 border-marsh-blue"></span>
                    </button>
                </div>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-white/20">
                <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-white">Simran Kathuria</p>
                    <p className="text-[10px] text-white/70 uppercase tracking-wider">Admin</p>
                </div>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-white/50" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAuZUh1HRooyGQiL96JUMs5PCGTzFHFE-aDOc8RazTFNlIItMLJOHbIcYgKOnpGdp4Sa8CKmeVLcHK3vSqTfez9uI6rgswOjXKgvJtn_cymH6ETTbP_ibsnxcYzw8Ofl9TPdJy3wK6bKZVA4an6UGHymZf1_yURGpxBeqSI5HzXOKJqo46GRA7yzVwfSwh9P5hDRqW28zUniGMcMqAaqTBM7PqeUqxdQ0KIYPh76C8Dj1xGRM4hIIFaLaCR6Z9dPorwiZ4gaSsfN3U")' }}></div>
            </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-6 py-8">
        {/* Navigation Tabs */}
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

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
                title="Total Extractions"
                value="1,284"
                trend="+12.5% vs last month"
                trendIcon="trending_up"
                trendColor="text-emerald-600 dark:text-emerald-400"
                icon="database"
                iconBg="bg-blue-50 dark:bg-blue-900/20"
                iconColor="text-marsh-blue dark:text-blue-300"
            />
            <StatCard
                title="Pending Reviews"
                value="24"
                trend="-5% from yesterday"
                trendIcon="arrow_downward"
                trendColor="text-emerald-600 dark:text-emerald-400"
                icon="assignment_late"
                iconBg="bg-amber-50 dark:bg-amber-900/20"
                iconColor="text-amber-600 dark:text-amber-300"
            />
            <StatCard
                title="Completed Today"
                value="142"
                trend="-2.1% vs avg"
                trendIcon="trending_down"
                trendColor="text-rose-600 dark:text-rose-400"
                icon="check_circle"
                iconBg="bg-emerald-50 dark:bg-emerald-900/20"
                iconColor="text-emerald-600 dark:text-emerald-300"
            />
            <StatCard
                title="Success Rate"
                value="98.2%"
                trend="+0.4% improvement"
                trendIcon="trending_up"
                trendColor="text-emerald-600 dark:text-emerald-400"
                icon="bolt"
                iconBg="bg-purple-50 dark:bg-purple-900/20"
                iconColor="text-purple-600 dark:text-purple-300"
            />
        </div>

        {/* Recent Documents Table */}
        <Card noPadding className="mb-8" id="dashboard">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-marsh-blue dark:text-white text-xl font-bold">Recent Documents</h3>
                <div className="flex gap-3 w-full sm:w-auto">
                    <Button variant="secondary" className="flex-1 sm:flex-none gap-2 font-bold h-10">
                        <Icon name="filter_list" size="18px" />
                        Filter
                    </Button>
                    <Button variant="primary" className="flex-1 sm:flex-none gap-2 font-bold h-10 bg-marsh-accent hover:bg-sky-500">
                        <Icon name="add" size="18px" />
                        New Extraction
                    </Button>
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
                        <DocRow
                            name="Commercial_Property_Policy_2024.pdf"
                            size="4.2 MB"
                            status="Completed"
                            statusColor="emerald"
                            dict="Property Clause v2.1"
                            model="GPT-4-Turbo"
                            date="Oct 24, 2023 14:20"
                        />
                        <DocRow
                            name="Liability_Summary_Marsh_Final.docx"
                            size="1.8 MB"
                            status="Needs Review"
                            statusColor="amber"
                            dict="General Liability Core"
                            model="Claude-3-Opus"
                            date="Oct 24, 2023 11:45"
                        />
                        <DocRow
                            name="Claim_History_Report_2023.xlsx"
                            size="12.5 MB"
                            status="Processing"
                            statusColor="blue"
                            dict="Claims Audit Matrix"
                            model="GPT-4-Vision"
                            date="Oct 24, 2023 10:15"
                        />
                         <DocRow
                            name="Renewal_Terms_Client_X.pdf"
                            size="840 KB"
                            status="Completed"
                            statusColor="emerald"
                            dict="Renewal Summary v1"
                            model="GPT-4-Turbo"
                            date="Oct 23, 2023 17:50"
                        />
                    </tbody>
                </table>
            </div>
            <div className="px-6 py-4 bg-white dark:bg-slate-900 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Showing 1 to 4 of 1,284 results</p>
                <div className="flex gap-2">
                    <button className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-400 disabled:opacity-50" disabled>
                        <Icon name="chevron_left" />
                    </button>
                    <button className="px-3 py-1 rounded bg-marsh-blue text-white text-xs font-bold">1</button>
                    <button className="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold">2</button>
                    <button className="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold">3</button>
                    <span className="px-2 text-slate-400 text-xs flex items-center">...</span>
                    <button className="px-3 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold">321</button>
                    <button className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-400">
                        <Icon name="chevron_right" />
                    </button>
                </div>
            </div>
        </Card>
      </main>
    </div>
  );
}

function StatCard({ title, value, trend, trendIcon, trendColor, icon, iconBg, iconColor }) {
    return (
        <div className="flex flex-col gap-2 rounded-lg p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex justify-between items-start">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-wide uppercase">{title}</p>
                <div className={`p-2 rounded-md ${iconBg} ${iconColor}`}>
                    <Icon name={icon} className="text-xl" />
                </div>
            </div>
            <p className="text-marsh-blue dark:text-white text-4xl font-extrabold leading-tight mt-2">{value}</p>
            <p className={`text-xs font-bold flex items-center gap-1 mt-1 ${trendColor}`}>
                <Icon name={trendIcon} className="text-sm" /> {trend}
            </p>
        </div>
    )
}

function DocRow({ name, size, status, statusColor, dict, model, date }) {
    const statusClasses = {
        emerald: "border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400",
        amber: "border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 text-amber-700 dark:text-amber-400",
        blue: "border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 text-marsh-blue dark:text-blue-300",
    }

    const indicatorColor = {
        emerald: "bg-emerald-500",
        amber: "bg-amber-500 animate-pulse",
        blue: "",
    }

    return (
        <tr className="hover:bg-blue-50/30 dark:hover:bg-slate-800/30 transition-colors group">
            <td className="px-6 py-5">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        <Icon name="description" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-marsh-blue dark:text-white">{name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{size}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-5">
                <span className={`inline-flex items-center gap-1.5 py-1 px-2.5 rounded text-xs font-bold border ${statusClasses[statusColor]}`}>
                    {statusColor === 'blue'
                        ? <Icon name="refresh" className="text-xs animate-spin" />
                        : <span className={`size-1.5 rounded-full ${indicatorColor[statusColor]}`}></span>
                    }
                    {status}
                </span>
            </td>
            <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-400 font-medium">{dict}</td>
            <td className="px-6 py-5">
                <span className="text-xs py-1 px-2 border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 rounded text-slate-600 dark:text-slate-400 font-mono">{model}</span>
            </td>
            <td className="px-6 py-5 text-sm text-slate-500">{date}</td>
            <td className="px-6 py-5 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors" title="View">
                        <Icon name="visibility" className="text-xl" />
                    </button>
                    <button className="p-2 hover:bg-marsh-accent/10 hover:text-marsh-accent rounded text-slate-400 transition-colors" title="Re-run">
                        <Icon name="refresh" className="text-xl" />
                    </button>
                    <button className="p-2 hover:bg-rose-100 hover:text-rose-600 rounded text-slate-400 transition-colors" title="Delete">
                        <Icon name="delete" className="text-xl" />
                    </button>
                </div>
            </td>
        </tr>
    )
}
