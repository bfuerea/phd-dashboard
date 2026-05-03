import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Clock, 
  Database, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Calendar,
  Zap,
  Target,
  FlaskConical,
  ShieldAlert,
  Search,
  Check
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Tasks with Subtasks and Failsafes
  const initialTasks = [
    { 
      id: 1, 
      category: 'Thesis', 
      title: 'Part 1 Re-reading & Citations', 
      detail: 'Add in-line citations and expand references list across Part I.', 
      status: 'In Progress', 
      priority: 'High',
      deadline: 'May 15',
      subtasks: [
        'Batch 1: First 30 pages citation check (2 days)',
        'Batch 2: Remaining pages (2 days)',
        'Reference Audit: Check for missing DOI/links (1 day)'
      ],
      failsafe: 'Zotero CSL is marked "PERFECT". Do not edit XML/CSS styles again. Use current output.'
    },
    { 
      id: 2, 
      category: 'Thesis', 
      title: 'Part 2 Finalization & Database Stats', 
      detail: 'Finish drafting from published articles. Add database statistics and standardization struggles across Part II. Mandatory before upload.', 
      status: 'In Progress', 
      priority: 'High',
      deadline: 'May 18',
      subtasks: [
        'Integrate existing text from published articles (1 day)',
        'Draft Database Statistics interpretation chapter (2 days)',
        'Document MongoDB/archive standardization struggles (1 day)',
        'Send to supervisor for mandatory review (1 day)'
      ],
      failsafe: 'If advanced statistical analysis takes too long, stick to basic descriptive stats (e.g., top 10 species/organs) and heavily emphasize the qualitative journey of cleaning archive data.'
    },
    { 
      id: 4, 
      category: 'Digital Lab', 
      title: 'MongoDB Standardization', 
      detail: 'Create collections for Species, Breeds, Organs using GBIF/CoL.', 
      status: 'In Progress', 
      priority: 'High',
      deadline: 'May 10',
      subtasks: [
        'Map current fields to GBIF backbone (1 day)',
        'Upsert Species/Breeds collections (1 day)',
        'Verify with vet-taxonomy-demo (1 day)'
      ],
      failsafe: 'If taxonomy-demo takes >4 hours more, pivot to documenting the "Mapping Obstacles" as a thesis chapter.'
    },
    { 
      id: 6, 
      category: 'Digital Lab', 
      title: 'OpenSeadragon Optimization', 
      detail: 'Current SVS to DZI local conversion works perfectly. Direct .szi unzipping on NAS is a future enhancement.', 
      status: 'Backlog', 
      priority: 'Low',
      deadline: 'No Deadline (Nice-to-have)',
      subtasks: [
        'Document current SVS -> DZI workflow in thesis as the stable baseline.',
        'Optional: Test .szi unzipping on NAS only if extra time permits.'
      ],
      failsafe: 'Stick to the working SVS -> DZI local conversion pipeline. Do not overwork the NAS compute resources.'
    }
  ];

  const focusQuestions = [
    "Does this specific subtask help digitize a pathology slide or record?",
    "Am I fixing a bug that 90% of the committee won't notice?",
    "Could this 'deep dive' be replaced by a single paragraph explaining the limitation?",
    "Is the Zotero CSL 'Good Enough' for USAMV standards? (Yes, stop touching it)."
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 italic">MVT: Minimum Viable Thesis</h1>
            <p className="text-rose-600 font-bold mt-1 animate-pulse flex items-center gap-2">
              <ShieldAlert size={18} />
              WARNING: Avoid Technical Rabbit Holes!
            </p>
          </div>
          <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm self-start">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Priority Sprints
            </button>
            <button 
              onClick={() => setActiveTab('timelines')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'timelines' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Strict Deadlines
            </button>
          </div>
        </div>

        {activeTab === 'overview' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Task List */}
            <div className="lg:col-span-2 space-y-6">
              {initialTasks.map(task => (
                <div key={task.id} className={`bg-white rounded-xl shadow-sm border overflow-hidden border-l-4 ${task.priority === 'High' ? 'border-slate-200 border-l-rose-500' : 'border-slate-200 border-l-slate-400 opacity-80'}`}>
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target size={18} className={task.priority === 'High' ? 'text-rose-600' : 'text-slate-500'} />
                      <h3 className="font-bold text-slate-800 uppercase tracking-tight">{task.category}: {task.title}</h3>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${task.priority === 'High' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 bg-slate-100'}`}>
                      {task.deadline === 'No Deadline (Nice-to-have)' ? 'NICE-TO-HAVE' : `DEADLINE: ${task.deadline}`}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-slate-600 mb-4">{task.detail}</p>
                    <div className="space-y-2 mb-4">
                      {task.subtasks.map((sub, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-slate-700 bg-slate-50 p-2 rounded border border-slate-100">
                          <Check size={14} className="text-slate-300" />
                          {sub}
                        </div>
                      ))}
                    </div>
                    <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg flex items-start gap-3">
                      <Zap size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-amber-800 uppercase">Pivot Command:</p>
                        <p className="text-xs text-amber-700 font-medium">{task.failsafe}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Scope Guard Sidebar */}
            <div className="space-y-6">
              <div className="bg-rose-900 rounded-xl p-6 text-white shadow-lg border-2 border-rose-400">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <ShieldAlert size={20} className="text-rose-300" />
                  Scope Guard
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <p className="text-xs font-bold text-rose-200 uppercase mb-2">The Zotero Rule</p>
                    <p className="text-sm">CSL is "Almost Perfect". Editing it further is <strong>zero-value</strong> for your doctorate. Lock the file now.</p>
                  </div>
                  
                  <div className="p-3 bg-white/10 rounded-lg border border-rose-500">
                    <p className="text-xs font-bold text-rose-200 uppercase mb-2">Relevance Filter</p>
                    <ul className="space-y-2">
                      {focusQuestions.map((q, i) => (
                        <li key={i} className="text-xs flex items-start gap-2">
                          <div className="mt-1 w-1 h-1 rounded-full bg-rose-300 flex-shrink-0" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Search size={18} className="text-indigo-500" />
                  Digitalization Focus
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Does your technical struggle contribute to the field of <strong>Digital Pathology</strong>?
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Database Interoperability (GBIF)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Virtual Slide Accessibility (OSD)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 line-through">
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                    <span>Infinite UI polishing (Taxonomy Demo)</span>
                  </div>
                </div>
              </div>

              {/* New: Thesis Volume MVT Tracker */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-emerald-500" />
                  MVT Page Volume Tracker
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Target: Max 150 pages (USAMV Norm 1.3). Ensure Part II outweighs Part I. 
                  <br/><span className="italic text-slate-400">Update values using the Python extraction script.</span>
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-700">Part I (Lit. Review)</span>
                      <span className="text-slate-500">~45 Pages (Est.)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-400 h-full rounded-full" style={{ width: '30%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-700">Part II (Personal Research)</span>
                      <span className="text-slate-500">~85 Pages (Est.)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '56%' }} />
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">Total Body Volume</span>
                    <span className="text-sm font-black text-indigo-600">~130 / 150</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ) : (
          /* Timelines Tab */
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
             <h2 className="text-xl font-bold text-slate-800 mb-6">Countdown to Defense (Working Backwards)</h2>
             <div className="space-y-4">
               {[
                 { stage: 'Public Submission', time: 'Min 25 days', detail: 'Must have a "Good Enough" draft ready.' },
                 { stage: 'Public Announcement', time: 'Min 20 days', detail: 'Thesis title and summary become unchangeable.' },
                 { stage: 'Public Defense', time: 'Day 0', detail: 'The goal: Becoming Dr. [Your Name].' }
               ].map((d, i) => (
                 <div key={i} className="flex gap-4 p-4 border rounded-lg border-slate-100">
                   <div className="text-rose-600 font-black text-xl italic">{d.time}</div>
                   <div>
                     <p className="font-bold text-slate-800">{d.stage}</p>
                     <p className="text-sm text-slate-500">{d.detail}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;