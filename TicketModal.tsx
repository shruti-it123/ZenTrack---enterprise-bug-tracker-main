
import React, { useState } from 'react';
import { Ticket, TicketStatus, TicketType, Priority, User, UserRole } from '../types';
import { Icons } from '../constants';
import { generateTicketDescription } from '../services/gemini';

interface TicketModalProps {
  ticket: Ticket | null;
  users: User[];
  userRole: UserRole;
  onClose: () => void;
  onSave: (ticket: Ticket) => void;
  onDelete: (id: string) => void;
}

const TicketModal: React.FC<TicketModalProps> = ({ ticket, users, userRole, onClose, onSave, onDelete }) => {
  if (!ticket) return null;

  const [formData, setFormData] = useState<Ticket>({...ticket});
  const [isGenerating, setIsGenerating] = useState(false);
  const isEditable = userRole !== UserRole.VIEWER;

  const handleSmartSuggest = async () => {
    if (!formData.title) return;
    setIsGenerating(true);
    const suggestion = await generateTicketDescription(formData.title, formData.type);
    setFormData(prev => ({ ...prev, description: suggestion }));
    setIsGenerating(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <header className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0">
          <div className="flex items-center space-x-3">
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Icons.CheckSquare />
             </div>
             <div>
               <h2 className="text-xl font-bold text-gray-900">{ticket.id ? `Edit Ticket ${ticket.id}` : 'Create New Ticket'}</h2>
               <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Project Space / Tickets</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </header>

        <div className="flex-1 overflow-auto p-8 grid grid-cols-3 gap-8">
          <div className="col-span-2 space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ticket Title</label>
              <input 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                readOnly={!isEditable}
                className="w-full text-2xl font-bold text-gray-800 bg-transparent border-b-2 border-transparent focus:border-blue-500 outline-none transition-colors py-1"
                placeholder="What needs to be done?"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
                {isEditable && (
                  <button 
                    onClick={handleSmartSuggest}
                    disabled={isGenerating || !formData.title}
                    className="flex items-center space-x-1.5 px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-semibold hover:bg-purple-100 disabled:opacity-50 transition-colors"
                  >
                    <Icons.Sparkles />
                    <span>{isGenerating ? 'Gemini is thinking...' : 'AI Refine'}</span>
                  </button>
                )}
              </div>
              <textarea 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                readOnly={!isEditable}
                rows={8}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 leading-relaxed text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
                placeholder="Describe the issue in detail..."
              />
            </div>

            <div className="pt-6 border-t border-gray-100">
               <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center space-x-2">
                 <Icons.MessageSquare />
                 <span>Comments</span>
               </h3>
               <div className="space-y-4">
                  <div className="flex space-x-3">
                    <img src={users[0].avatar} className="w-8 h-8 rounded-full" />
                    <div className="flex-1">
                      <input 
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" 
                        placeholder="Write a comment..." 
                      />
                    </div>
                  </div>
                  {ticket.comments.map(c => (
                    <div key={c.id} className="flex space-x-3">
                       <img src={users.find(u => u.id === c.userId)?.avatar} className="w-8 h-8 rounded-full" />
                       <div className="flex-1 bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs font-bold text-gray-900 mb-1">{users.find(u => u.id === c.userId)?.name}</p>
                          <p className="text-sm text-gray-700">{c.text}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Properties</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Status</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value as TicketStatus})}
                    disabled={!isEditable}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {Object.values(TicketStatus).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Priority</label>
                  <select 
                    value={formData.priority}
                    onChange={e => setFormData({...formData, priority: e.target.value as Priority})}
                    disabled={!isEditable}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Assignee</label>
                  <select 
                    value={formData.assigneeId}
                    onChange={e => setFormData({...formData, assigneeId: e.target.value})}
                    disabled={!isEditable}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Type</label>
                  <div className="flex gap-2">
                    {Object.values(TicketType).map(type => (
                      <button
                        key={type}
                        onClick={() => isEditable && setFormData({...formData, type})}
                        className={`flex-1 py-2 px-1 rounded-lg border text-[10px] font-bold transition-all ${
                          formData.type === type 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200' 
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
                  <span>Created</span>
                  <span className="text-gray-600">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
                  <span>Updated</span>
                  <span className="text-gray-600">{new Date(ticket.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {isEditable && (
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => onSave(formData)}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
                >
                  Save Changes
                </button>
                {userRole === UserRole.ADMIN && (
                  <button 
                    onClick={() => onDelete(ticket.id)}
                    className="w-full py-3 bg-white text-red-600 border border-red-100 rounded-xl font-bold hover:bg-red-50 transition-all"
                  >
                    Delete Ticket
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
