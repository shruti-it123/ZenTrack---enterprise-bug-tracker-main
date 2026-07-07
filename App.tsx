
import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import KanbanBoard from './components/KanbanBoard';
import TicketModal from './components/TicketModal';
import { mockTickets, mockProjects, mockUsers } from './store';
import { Ticket, TicketStatus, UserRole, User } from './types';
import { Icons } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(mockUsers[0]);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [activeProjectId, setActiveProjectId] = useState<string>(mockProjects[0].id);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [filterType, setFilterType] = useState<string>('All');

  const filteredTickets = useMemo(() => {
    let t = tickets.filter(t => t.projectId === activeProjectId);
    if (filterType !== 'All') {
      t = t.filter(ticket => ticket.type === filterType);
    }
    return t;
  }, [tickets, activeProjectId, filterType]);

  const stats = useMemo(() => {
    const projectTickets = tickets.filter(t => t.projectId === activeProjectId);
    return {
      total: projectTickets.length,
      bugs: projectTickets.filter(t => t.type === 'Bug').length,
      todo: projectTickets.filter(t => t.status === TicketStatus.TODO).length,
      done: projectTickets.filter(t => t.status === TicketStatus.DONE).length,
    };
  }, [tickets, activeProjectId]);

  const handleMoveTicket = (id: string, newStatus: TicketStatus) => {
    if (currentUser.role === UserRole.VIEWER) return;
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t));
  };

  const handleSaveTicket = (updated: Ticket) => {
    if (updated.id === 'new') {
      const newId = `t-${Math.floor(Math.random() * 1000)}`;
      setTickets(prev => [...prev, { ...updated, id: newId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }]);
    } else {
      setTickets(prev => prev.map(t => t.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : t));
    }
    setSelectedTicket(null);
  };

  const handleDeleteTicket = (id: string) => {
    setTickets(prev => prev.filter(t => t.id !== id));
    setSelectedTicket(null);
  };

  const handleCreateTicket = () => {
    const newTicket: Ticket = {
      id: 'new',
      projectId: activeProjectId,
      title: '',
      description: '',
      status: TicketStatus.TODO,
      type: 'Task' as any,
      priority: 'Medium' as any,
      assigneeId: currentUser.id,
      reporterId: currentUser.id,
      createdAt: '',
      updatedAt: '',
      comments: [],
      attachments: []
    };
    setSelectedTicket(newTicket);
  };

  const handleUserSwitch = (role: string) => {
    const user = mockUsers.find(u => u.role === role) || mockUsers[0];
    setCurrentUser(user);
  };

  const activeProject = mockProjects.find(p => p.id === activeProjectId);

  return (
    <Layout activeUser={currentUser} onLogout={() => alert('Logged out')} onUserSwitch={handleUserSwitch}>
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Project Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
             <div className="flex items-center space-x-2 text-blue-600">
                <Icons.Shield />
                <span className="text-xs font-bold uppercase tracking-widest">{activeProject?.key} Board</span>
             </div>
             <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{activeProject?.name}</h1>
             <p className="text-gray-500 max-w-xl text-sm leading-relaxed">{activeProject?.description}</p>
          </div>
          <div className="flex items-center space-x-3">
             <div className="flex -space-x-2">
               {mockUsers.map(u => (
                 <img key={u.id} src={u.avatar} className="w-9 h-9 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-100" title={u.name} />
               ))}
               <button className="w-9 h-9 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors shadow-sm ring-1 ring-gray-100">
                 <Icons.Plus />
               </button>
             </div>
             <button 
                onClick={handleCreateTicket}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-blue-200 transition-all hover:-translate-y-0.5"
             >
                <Icons.Plus />
                <span>Create Ticket</span>
             </button>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Tasks', val: stats.total, color: 'blue' },
            { label: 'Open Bugs', val: stats.bugs, color: 'red' },
            { label: 'In Progress', val: stats.todo, color: 'amber' },
            { label: 'Completed', val: stats.done, color: 'emerald' },
          ].map(s => (
            <div key={s.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{s.label}</span>
              <span className={`text-3xl font-black text-${s.color}-600`}>{s.val}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 border-y border-gray-100">
           <div className="flex items-center bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
             {['All', 'Bug', 'Feature', 'Task'].map(f => (
               <button 
                 key={f}
                 onClick={() => setFilterType(f)}
                 className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterType === f ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
               >
                 {f}
               </button>
             ))}
           </div>
           
           <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-400">
                 <span>Sort by:</span>
                 <select className="bg-transparent text-gray-700 outline-none">
                   <option>Priority</option>
                   <option>Newest</option>
                   <option>Assigned</option>
                 </select>
              </div>
           </div>
        </div>

        {/* Kanban Board Area */}
        <div className="relative">
          <div className="h-[calc(100vh-28rem)] overflow-x-auto overflow-y-hidden">
            <KanbanBoard 
              tickets={filteredTickets} 
              users={mockUsers} 
              onTicketClick={setSelectedTicket}
              onMoveTicket={handleMoveTicket}
            />
          </div>
        </div>
      </div>

      {/* Ticket Modal */}
      {selectedTicket && (
        <TicketModal 
          ticket={selectedTicket} 
          users={mockUsers} 
          userRole={currentUser.role}
          onClose={() => setSelectedTicket(null)}
          onSave={handleSaveTicket}
          onDelete={handleDeleteTicket}
        />
      )}
    </Layout>
  );
};

export default App;
