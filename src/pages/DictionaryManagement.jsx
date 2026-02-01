import React, { useState } from 'react';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export default function DictionaryManagement() {
  const [activeDictionary, setActiveDictionary] = useState('Property Policy');

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark bg-primary dark:bg-background-dark px-6 py-3 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center size-8 rounded bg-white/10 text-white">
            <Icon name="description" />
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex items-center gap-2">
            <span className="font-extrabold">MARSH</span>
            <span className="w-px h-5 bg-white/30 mx-1"></span>
            <span className="font-normal text-white/90">DocIngest</span>
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-white/70 hover:text-white transition-colors">
            <Icon name="settings" size="24px" />
          </button>
          <button className="text-white/70 hover:text-white transition-colors">
            <Icon name="notifications" size="24px" />
          </button>
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full size-9 border border-white/20 cursor-pointer"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDzY-O7r3ZTi9PcFN4E6P2FmwdXGh4rSjxCkwdxbfJsgnP_pQyPAIABWtoCgqMau7jxilwYjKmSvL4wwZ3WsVTcMHA0qqxPL4L-p7WE2EULQFIvK1VrTF0PsSib-GGMND32UcedNVrBbjnoGTkTFPT2ZDlwYQTPodK4nzYgDCnVJWzQMbCv1Q7IneMqPypqyI7fnkgGYgrNPM7AOvcjjwxxgo5Xz4qhP79ej4FONm4M3LbN2kkdA9F9WrLB2wkRho0Iin44BPruiL8")' }}
          >
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 lg:w-96 flex flex-col bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark z-10">
          <div className="p-4 border-b border-border-light dark:border-border-dark space-y-4">
            <Button className="w-full gap-2 font-bold" variant="primary">
              <Icon name="add" size="20px" />
              <span>Create New Dictionary</span>
            </Button>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Icon name="search" size="20px" />
              </div>
              <input
                className="block w-full p-2.5 pl-10 text-sm text-slate-900 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-accent dark:text-white dark:placeholder-slate-400 placeholder:text-slate-400 outline-none"
                placeholder="Search dictionaries..."
                type="text"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            <DictionaryItem
                title="Property Policy"
                meta="v2.1 • Updated 2h ago"
                icon="book"
                active={activeDictionary === 'Property Policy'}
                onClick={() => setActiveDictionary('Property Policy')}
            />
            <DictionaryItem
                title="Casualty Claims"
                meta="v1.0 • Updated Yesterday"
                icon="folder"
                active={activeDictionary === 'Casualty Claims'}
                onClick={() => setActiveDictionary('Casualty Claims')}
            />
            <DictionaryItem
                title="Reinsurance Slip"
                meta="v3.4 • Updated Oct 24"
                icon="folder"
                active={activeDictionary === 'Reinsurance Slip'}
                onClick={() => setActiveDictionary('Reinsurance Slip')}
            />
            <DictionaryItem
                title="Cargo Manifest"
                meta="v1.2 • Updated Sep 12"
                icon="folder"
                active={activeDictionary === 'Cargo Manifest'}
                onClick={() => setActiveDictionary('Cargo Manifest')}
            />
          </div>
          <div className="p-4 border-t border-border-light dark:border-border-dark">
            <p className="text-xs text-center text-slate-400 dark:text-slate-600">Showing 4 of 28 dictionaries</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-y-auto">
            {/* Page Header */}
            <div className="bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark px-8 py-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{activeDictionary}</h1>
                            <Badge variant="success">Published</Badge>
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
                        <Button variant="secondary" className="gap-2">
                            <Icon name="edit_document" size="18px" />
                            Edit Metadata
                        </Button>
                        <Button variant="danger" className="gap-2">
                            <Icon name="delete" size="18px" />
                            Delete
                        </Button>
                    </div>
                </div>
            </div>

            {/* Schema Fields */}
            <div className="px-8 py-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Schema Fields <span className="text-slate-400 font-normal ml-1">(14)</span></h3>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                <Icon name="filter_list" size="18px" />
                            </span>
                            <input
                                className="pl-9 pr-4 py-1.5 text-sm bg-white dark:bg-slate-800 border border-border-light dark:border-border-dark rounded-md focus:border-accent focus:ring-1 focus:ring-accent w-48 transition-colors outline-none text-slate-700 dark:text-slate-200"
                                placeholder="Filter fields..."
                                type="text"
                            />
                        </div>
                        <Button variant="primary" size="sm" className="font-bold gap-1">
                            <Icon name="add" size="20px" />
                            Add Field
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border-light dark:divide-border-dark text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Field Name</th>
                                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Data Type</th>
                                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Description</th>
                                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-light dark:divide-border-dark bg-white dark:bg-slate-900">
                                <FieldRow
                                    icon="key"
                                    name="Policy Number"
                                    type="String"
                                    typeVariant="info"
                                    desc="Unique alphanumeric identifier for the policy."
                                />
                                <FieldRow
                                    icon="person"
                                    name="Insured Name"
                                    type="String"
                                    typeVariant="info"
                                    desc="Legal name of the insured entity."
                                />
                                <FieldRow
                                    icon="payments"
                                    name="Premium Amount"
                                    type="Currency"
                                    typeVariant="success"
                                    desc="Total premium value before tax."
                                />
                                <FieldRow
                                    icon="calendar_today"
                                    name="Effective Date"
                                    type="Date"
                                    typeVariant="purple"
                                    desc="Start date of the policy coverage period."
                                />
                                <FieldRow
                                    icon="calendar_today"
                                    name="Expiration Date"
                                    type="Date"
                                    typeVariant="purple"
                                    desc="End date of the policy coverage period."
                                />
                                <FieldRow
                                    icon="domain"
                                    name="Underwriter"
                                    type="String"
                                    typeVariant="info"
                                    desc="Name of the underwriter or carrier."
                                />
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Showing 1-6 of 14 fields</span>
                        <div className="flex gap-2">
                            <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-50" disabled>
                                <Icon name="chevron_left" size="20px" />
                            </button>
                            <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
                                <Icon name="chevron_right" size="20px" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
      </div>
    </div>
  );
}

function DictionaryItem({ title, meta, icon, active, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 rounded-lg px-3 py-3 cursor-pointer group transition-all relative overflow-hidden ${
                active
                ? 'bg-accent/10 border border-accent/20 dark:border-accent/30'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent hover:border-border-light dark:hover:border-border-dark'
            }`}
        >
            {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent"></div>}

            <div className={`flex items-center justify-center rounded-lg shrink-0 size-10 border ${
                active
                ? 'text-accent bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 shadow-sm'
                : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 bg-slate-50 dark:bg-slate-800 border-transparent dark:border-slate-700'
            }`}>
                <Icon name={icon} size="20px" />
            </div>

            <div className="flex flex-col flex-1 min-w-0">
                <p className={`text-sm font-bold leading-normal truncate ${
                    active ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white'
                }`}>
                    {title}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-normal truncate">
                    {meta}
                </p>
            </div>

            {active && (
                <div className="shrink-0 text-accent opacity-100">
                    <Icon name="arrow_forward_ios" size="18px" />
                </div>
            )}
        </div>
    )
}

function FieldRow({ icon, name, type, typeVariant, desc }) {
    return (
        <tr className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors group">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <Icon name={icon} className="text-slate-400 mr-3" size="20px" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{name}</span>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <Badge variant={typeVariant}>{type}</Badge>
            </td>
            <td className="px-6 py-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-xs">{desc}</p>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-slate-400 hover:text-accent transition-colors p-1" title="Edit">
                        <Icon name="edit" size="20px" />
                    </button>
                    <button className="text-slate-400 hover:text-red-500 transition-colors p-1" title="Delete">
                        <Icon name="delete" size="20px" />
                    </button>
                </div>
            </td>
        </tr>
    )
}
