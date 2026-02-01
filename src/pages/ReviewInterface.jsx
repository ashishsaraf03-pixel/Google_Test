import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { useData } from '../context/DataContext';

export default function ReviewInterface() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { extractions, updateExtraction } = useData();

  const extraction = extractions.find(e => e.id === id) || extractions[0];

  const handleUpdateField = (index, value) => {
    const newFields = [...extraction.fields];
    newFields[index] = { ...newFields[index], value };
    updateExtraction(extraction.id, { fields: newFields });
  };

  const handleToggleVerified = (index) => {
    const newFields = [...extraction.fields];
    newFields[index] = { ...newFields[index], verified: !newFields[index].verified };
    updateExtraction(extraction.id, { fields: newFields });
  };

  const handleConfirm = () => {
    updateExtraction(extraction.id, { status: 'Completed', statusColor: 'emerald' });
    navigate('/dashboard');
  };

  const handleMarkAllReviewed = () => {
    const newFields = extraction.fields.map(f => ({ ...f, verified: true }));
    updateExtraction(extraction.id, { fields: newFields });
  };

  const verifiedCount = extraction.fields.filter(f => f.verified).length;
  const needsReviewCount = extraction.fields.length - verifiedCount;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light text-slate-900 font-display antialiased">
      {/* Header */}
      <header className="flex-none z-30 bg-white border-b border-slate-200 shadow-sm relative">
        <div className="px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <div className="size-9 bg-[#002060] rounded-lg flex items-center justify-center text-white shadow-sm">
                        <Icon name="description" size="20px" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="flex items-baseline gap-1.5">
                            <h1 className="text-[#002060] text-lg font-extrabold leading-none tracking-wide uppercase">MARSH</h1>
                            <span className="text-slate-500 text-lg font-medium leading-none tracking-tight">DocIngest</span>
                        </div>
                        <span className="text-slate-400 text-[10px] font-semibold mt-1 tracking-wide uppercase">Extraction Review</span>
                    </div>
                </div>
                <div className="h-8 w-px bg-slate-200"></div>
                <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                        <span className="text-slate-900 font-bold text-sm">{extraction.name}</span>
                        <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border ${
                            extraction.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                            : 'bg-[#005BEA]/10 text-[#005BEA] border-[#005BEA]/20'
                        }`}>
                            {extraction.status}
                        </span>
                    </div>
                    <span className="text-slate-500 text-xs">ID: #{extraction.id}</span>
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
                <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#002060] transition-colors">
                    <Icon name="settings" size="20px" />
                </button>
                <div className="h-6 w-px bg-slate-200 mx-1"></div>
                <button
                    className="flex h-9 items-center justify-center gap-2 rounded-lg bg-[#005BEA] hover:bg-[#0046B5] text-white px-5 text-sm font-bold shadow-sm transition-all hover:shadow-md transform active:scale-95"
                    onClick={handleConfirm}
                >
                    <Icon name="check_circle" size="20px" />
                    Confirm & Export
                </button>
            </div>
        </div>
      </header>

      {/* Main Split Layout */}
      <main className="flex-1 flex flex-row overflow-hidden relative">
        {/* Left Pane: Viewer */}
        <section className="w-1/2 lg:w-7/12 bg-slate-100 flex flex-col relative border-r border-slate-200 group/viewer select-none overflow-hidden">
            {/* Toolbar */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 glass-panel border border-slate-200/60 rounded-full px-2 py-1.5 shadow-floating transition-opacity duration-300">
                <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                    <Icon name="remove" size="20px" />
                </button>
                <div className="text-xs font-bold text-slate-700 w-12 text-center tabular-nums">100%</div>
                <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                    <Icon name="add" size="20px" />
                </button>
                <div className="h-4 w-px bg-slate-200 mx-1"></div>
                <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                    <Icon name="crop_free" size="20px" />
                </button>
            </div>

            {/* Document Image Area */}
            <div className="flex-1 overflow-auto p-8 flex justify-center items-start bg-slate-200/50">
                <div className="relative shadow-2xl ring-1 ring-slate-900/5 bg-white w-[800px] min-h-[1100px]">
                    <img
                        alt="Document Page 1"
                        className="w-full h-auto opacity-95 pointer-events-none select-none"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuANX9WSKvIgaPoVmon8RJu0KzSCwZbx5AQ6rIpz5P8cOMAv5TYKLaUEyIFKaLNbUzDtSWEoomobx9MFEhoN4SIamEKSQ1ltV17FfMq0Pj0RvyWuK4LZeFfxRKjbUACsTC9cehBYemBP9-gdX8c0O7EDSYRCg53riCn7cnSzI44FyJLcKf21VRnL_0LMJ0szCLOzEuciJJ4H_Nk2K1v8rVBp9Z2oEECffzdn4TDlOulbNkIxosmshmsEQKPayb8jumCzaS5W3-Feaoo"
                    />

                    {/* Bounding Box 1 */}
                    <div className="absolute top-[14.2%] left-[62%] w-[20%] h-[2.2%] border-2 border-[#005BEA] bg-[#005BEA]/10 cursor-pointer z-10 rounded-[2px] animate-[pulse-border_2s_infinite]">
                        <div className="absolute -top-8 left-0 bg-[#002060] text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap flex items-center gap-1">
                            <Icon name="tag" size="10px" /> Policy Number
                        </div>
                    </div>

                    {/* Bounding Box 2 */}
                    <div className="absolute top-[55%] left-[10%] w-[80%] h-[15%] border-2 border-dashed border-slate-300 bg-slate-400/5 hover:border-[#005BEA] hover:bg-[#005BEA]/5 transition-colors cursor-pointer rounded-[2px]">
                        <div className="absolute -top-6 left-0 bg-white text-slate-500 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                            Description of Operations
                        </div>
                    </div>
                </div>
            </div>

            {/* Pagination */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel border border-slate-200 rounded-full px-4 py-2 flex items-center gap-4 shadow-floating">
                <button className="text-slate-400 hover:text-slate-700 disabled:opacity-50"><Icon name="chevron_left" size="18px" /></button>
                <span className="text-xs font-bold text-slate-700 tracking-wide">PAGE 1 OF 12</span>
                <button className="text-slate-700 hover:text-[#005BEA]"><Icon name="chevron_right" size="18px" /></button>
            </div>
        </section>

        {/* Right Pane: Form */}
        <section className="w-1/2 lg:w-5/12 bg-white flex flex-col z-10 shadow-xl border-l border-slate-200">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between flex-none bg-white">
                <div>
                    <h2 className="text-[#002060] text-xl font-bold tracking-tight">Extracted Data</h2>
                    <p className="text-slate-500 text-xs mt-1">Review and verify the extracted fields below.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-slate-700">Confidence</span>
                        <span className="text-[10px] text-slate-400">Average Score</span>
                    </div>
                    <div className={`h-10 w-10 rounded-full border-4 ${extraction.confidence > 90 ? 'border-green-500 bg-green-50' : 'border-yellow-500 bg-yellow-50'} flex items-center justify-center text-[10px] font-bold text-[#002060]`}>
                        {extraction.confidence}%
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
                        {extraction.fields.length > 0 ? (
                            extraction.fields.map((field, index) => (
                                <ReviewRow
                                    key={index}
                                    label={field.name}
                                    value={field.value}
                                    score={field.score}
                                    verified={field.verified}
                                    isTextArea={field.type === 'textarea'}
                                    onChange={(val) => handleUpdateField(index, val)}
                                    onToggle={() => handleToggleVerified(index)}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-5 py-8 text-center text-slate-500 text-sm">
                                    No fields extracted for this document yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div className="p-8 flex flex-col items-center justify-center text-slate-400 gap-2 opacity-60">
                    <Icon name="check_circle_outline" className="text-4xl" />
                    <span className="text-sm font-medium">End of extracted fields</span>
                </div>
                <div className="h-10"></div>
            </div>

            {/* Footer Actions */}
            <div className="flex-none p-4 bg-white border-t border-slate-200 z-20 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between">
                    <div className="text-[10px] text-slate-400 flex items-center gap-4 font-semibold uppercase tracking-wider">
                        <span className="flex items-center gap-1">{verifiedCount} Verified</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className={`flex items-center gap-1 ${needsReviewCount > 0 ? 'text-orange-500' : 'text-green-500'}`}>
                            {needsReviewCount} Needs Review
                        </span>
                    </div>
                    <button
                        className="flex items-center justify-center rounded-lg bg-[#002060] text-white px-6 py-2.5 text-sm font-bold shadow-lg shadow-[#002060]/20 hover:bg-slate-800 transition-all hover:-translate-y-0.5"
                        onClick={handleMarkAllReviewed}
                    >
                        Mark All as Reviewed
                    </button>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}

function ReviewRow({
    label, subLabel, value, isTextArea,
    score, verified, onChange, onToggle,
    className = "group hover:bg-slate-50 transition-colors"
}) {
    const scoreColor = score > 80 ? "text-green-600" : score > 50 ? "text-yellow-600" : "text-orange-600";
    const barColor = score > 80 ? "bg-green-500" : score > 50 ? "bg-yellow-400" : "bg-orange-500";
    const barBg = "bg-slate-100";

    return (
        <tr className={className}>
            <td className="px-5 py-4 align-top">
                <span className="text-xs font-bold text-[#002060] block">{label}</span>
                {subLabel && <span className="text-[10px] text-slate-400">{subLabel}</span>}
            </td>
            <td className="px-5 py-4 align-top">
                {isTextArea ? (
                    <div className="relative w-full">
                        <textarea
                            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-[#005BEA] focus:ring focus:ring-[#005BEA]/20 sm:text-xs text-slate-700 leading-relaxed scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent resize-y outline-none p-2 border"
                            rows="5"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                        ></textarea>
                        <div className="absolute bottom-2 right-2 pointer-events-none text-slate-400">
                            <Icon name="drag_handle" size="14px" />
                        </div>
                    </div>
                ) : (
                    <input
                        className={`w-full text-sm font-medium text-slate-900 border-slate-200 rounded focus:border-[#005BEA] focus:ring-1 focus:ring-[#005BEA]/50 transition-shadow outline-none p-1 border`}
                        type="text"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                    />
                )}
            </td>
            <td className="px-5 py-4 align-top pt-5">
                <div className="flex items-center gap-2">
                    <div className={`w-12 h-1.5 ${barBg} rounded-full overflow-hidden`}>
                        <div className={`${barColor} h-full`} style={{ width: `${score}%` }}></div>
                    </div>
                    <span className={`text-[10px] font-bold ${scoreColor}`}>{score}%</span>
                </div>
            </td>
            <td className="px-5 py-4 align-top pt-4 text-right">
                <label className="relative inline-flex items-center cursor-pointer">
                    <input className="sr-only peer" type="checkbox" checked={verified} onChange={onToggle} />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#005BEA]"></div>
                </label>
            </td>
        </tr>
    )
}
