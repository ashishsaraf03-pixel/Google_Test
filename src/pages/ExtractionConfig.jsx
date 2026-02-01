import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';

export default function ExtractionConfig() {
  const { toggleTheme } = useTheme();
  const { extractions, dictionaries, updateExtraction } = useData();
  const navigate = useNavigate();

  const uploadedDocs = extractions.filter(e => e.status === 'Uploaded');

  const handleSubmit = () => {
    uploadedDocs.forEach(doc => {
      updateExtraction(doc.id, {
        status: 'Needs Review',
        statusColor: 'amber'
      });
    });
    navigate('/dashboard');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center p-4 relative">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"></div>

        {/* Modal */}
        <div className="relative w-full max-w-6xl bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300 border border-slate-100 dark:border-slate-700">
            {/* Header */}
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-white dark:bg-slate-800 z-20">
                <div>
                    <h2 className="text-xl font-bold text-primary dark:text-white flex items-center gap-2.5">
                        <Icon name="cloud_upload" className="text-accent" />
                        Uploaded Documents
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        Configure extraction parameters for your documents. Select the appropriate dictionary, strategy, and AI model. Flag items requiring Human-in-the-Loop (HITL) review if necessary.
                    </p>
                </div>
                <button
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    onClick={() => navigate('/')}
                >
                    <Icon name="close" size="24px" />
                </button>
            </div>

            {/* Table Area */}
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
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-800">
                        {uploadedDocs.length > 0 ? (
                            uploadedDocs.map(doc => (
                                <ConfigRow
                                    key={doc.id}
                                    id={doc.id}
                                    name={doc.name}
                                    meta={`${doc.size} • ${doc.date}`}
                                    dictionaryId={doc.dictionaryId}
                                    strategy={doc.strategy}
                                    model={doc.model}
                                    hitl={doc.hitl}
                                    dictionaries={dictionaries}
                                    updateExtraction={updateExtraction}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                    No new documents to configure.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="px-8 py-5 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 z-20 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-md border border-slate-100 dark:border-slate-700">
                    <Icon name="info" className="text-sm text-accent" size="16px" />
                    <span>Retention Policy: Files are automatically removed after 30 days.</span>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <Button variant="secondary" className="flex-1 md:flex-none" onClick={() => navigate('/')}>Cancel</Button>
                    <Button
                        variant="primary"
                        className="flex-1 md:flex-none shadow-lg shadow-accent/25 hover:shadow-accent/40 gap-2"
                        onClick={handleSubmit}
                        disabled={uploadedDocs.length === 0}
                    >
                        <span>Submit</span>
                        <Icon name="rocket_launch" size="20px" />
                    </Button>
                </div>
            </div>
        </div>

        {/* Floating Theme Toggle (Screen 2 specific) */}
        <div className="fixed bottom-6 right-6 z-50">
            <button
                className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-accent"
                onClick={toggleTheme}
            >
                <span className="material-symbols-outlined block dark:hidden">dark_mode</span>
                <span className="material-symbols-outlined hidden dark:block">light_mode</span>
            </button>
        </div>
    </div>
  );
}

function ConfigRow({ id, name, meta, dictionaryId, strategy, model, hitl, dictionaries, updateExtraction }) {
    return (
        <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0 border border-red-100 dark:border-red-900/30">
                        <Icon name="picture_as_pdf" className="text-red-600 dark:text-red-400 text-xl" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate" title={name}>
                            {name}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">{meta}</span>
                    </div>
                </div>
            </td>
            <td className="px-4 py-4">
                <select
                    className="form-select block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200 outline-none"
                    value={dictionaryId}
                    onChange={(e) => updateExtraction(id, { dictionaryId: e.target.value, dictName: dictionaries.find(d => d.id === e.target.value)?.name })}
                >
                    {dictionaries.map(dict => (
                        <option key={dict.id} value={dict.id}>{dict.name}</option>
                    ))}
                    <option value="Japan_Policy_Test_V2">Japan_Policy_Test_V2</option>
                    <option value="Fire_Specialty_Dict">Fire_Specialty_Dict</option>
                </select>
            </td>
            <td className="px-4 py-4">
                <select
                    className="form-select block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200 outline-none"
                    value={strategy}
                    onChange={(e) => updateExtraction(id, { strategy: e.target.value })}
                >
                    <option>Contextual Extraction - V2</option>
                    <option>Pattern Matching</option>
                    <option>LLM Reasoning Only</option>
                </select>
            </td>
            <td className="px-4 py-4">
                <select
                    className="form-select block w-full rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm shadow-sm focus:border-accent focus:ring focus:ring-accent/20 dark:focus:ring-accent/20 focus:ring-opacity-50 transition-shadow py-2 text-slate-700 dark:text-slate-200 outline-none"
                    value={model}
                    onChange={(e) => updateExtraction(id, { model: e.target.value })}
                >
                    <option>GPT 4o</option>
                    <option>GPT-4 Turbo</option>
                    <option>Claude 3.5 Sonnet</option>
                </select>
            </td>
            <td className="px-4 py-4 text-center">
                <input
                    className="h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent focus:ring-offset-0 cursor-pointer transition-colors accent-accent"
                    type="checkbox"
                    checked={hitl}
                    onChange={(e) => updateExtraction(id, { hitl: e.target.checked })}
                />
            </td>
            <td className="px-4 py-4 text-center">
                <button
                    className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                    onClick={() => updateExtraction(id, { status: 'Deleted' })}
                >
                    <Icon name="delete" size="20px" />
                </button>
            </td>
        </tr>
    )
}
