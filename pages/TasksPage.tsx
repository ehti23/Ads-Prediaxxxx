
import React, { useState } from 'react';
import { Task, TaskCategory } from '../types';
import { INITIAL_TASKS } from '../constants';
// Added X to imports to resolve the reference on line 111
import { ExternalLink, CheckCircle, Clock, Image as ImageIcon, RotateCcw, X } from 'lucide-react';

interface TasksPageProps {
  onComplete: (amount: number) => void;
}

const TasksPage: React.FC<TasksPageProps> = ({ onComplete }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'uploading' | 'completed'>('idle');

  const categories = ['All', ...Object.values(TaskCategory)];
  
  const filteredTasks = activeCategory === 'All' 
    ? INITIAL_TASKS 
    : INITIAL_TASKS.filter(t => t.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus('uploading');
    
    // Simulate API delay
    setTimeout(() => {
      setSubmissionStatus('completed');
      if (selectedTask) onComplete(selectedTask.reward);
      
      setTimeout(() => {
        setSelectedTask(null);
        setSubmissionStatus('idle');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Category Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
              activeCategory === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                : 'bg-white text-slate-600 border hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTasks.map(task => (
          <div key={task.id} className="bg-white border rounded-2xl p-5 hover:shadow-lg transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase">
                  {task.category}
                </span>
                <div className="flex items-center text-amber-500 font-bold">
                  <span>{task.reward}</span>
                  <div className="w-3.5 h-3.5 bg-amber-400 rounded-full ml-1"></div>
                </div>
              </div>
              <h3 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                {task.title}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                {task.instructions}
              </p>
            </div>
            
            <button 
              onClick={() => setSelectedTask(task)}
              className="w-full py-2.5 rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all"
            >
              Start Task
            </button>
          </div>
        ))}
        
        {/* Spin & Earn Placeholder Card */}
        { (activeCategory === 'All' || activeCategory === TaskCategory.SPIN) && (
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 border rounded-2xl p-5 text-white flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <RotateCcw size={32} className="animate-spin-slow" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Daily Lucky Spin</h3>
              <p className="text-xs text-amber-50">Spin the wheel and win up to 1000 coins every 24 hours.</p>
            </div>
            <button className="bg-white text-amber-600 px-8 py-2.5 rounded-full font-bold text-sm shadow-xl">
              Spin Now
            </button>
          </div>
        )}
      </div>

      {/* Task Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Task Details</h3>
              <button onClick={() => setSelectedTask(null)} className="p-2 hover:bg-slate-200 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                  <ExternalLink size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{selectedTask.title}</h4>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-slate-400">{selectedTask.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-amber-600 font-bold">{selectedTask.reward} Coins</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl mb-6">
                <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">Instructions</h5>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedTask.instructions}
                </p>
                {selectedTask.link && (
                  <a 
                    href={selectedTask.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center space-x-2 w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-100"
                  >
                    <span>Open Task Link</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Proof of Completion</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-300 transition-colors group">
                    <div className="p-3 bg-slate-100 rounded-full text-slate-400 group-hover:text-indigo-400 transition-colors mb-2">
                      <ImageIcon size={24} />
                    </div>
                    <p className="text-xs text-slate-500 font-medium">Click to upload screenshot</p>
                    <input type="file" className="hidden" />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={submissionStatus !== 'idle'}
                  className={`w-full py-4 rounded-2xl font-bold text-lg shadow-xl transition-all ${
                    submissionStatus === 'idle' 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' 
                      : submissionStatus === 'uploading' 
                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        : 'bg-green-500 text-white shadow-green-100'
                  }`}
                >
                  {submissionStatus === 'idle' && 'Submit Task Proof'}
                  {submissionStatus === 'uploading' && (
                    <span className="flex items-center justify-center">
                      <Clock size={20} className="animate-spin mr-2" />
                      Uploading Proof...
                    </span>
                  )}
                  {submissionStatus === 'completed' && (
                    <span className="flex items-center justify-center">
                      <CheckCircle size={20} className="mr-2" />
                      Success! Coins Pending
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
