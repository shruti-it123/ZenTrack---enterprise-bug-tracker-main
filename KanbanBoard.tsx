
import React from 'react';
import { Ticket, TicketStatus, TicketType, Priority, User } from '../types';
import { Icons } from '../constants';

interface KanbanBoardProps {
  tickets: Ticket[];
  users: User[];
  onTicketClick: (ticket: Ticket) => void;
  onMoveTicket: (id: string, newStatus: TicketStatus) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tickets, users, onTicketClick, onMoveTicket }) => {
  const columns: TicketStatus[] = [
    TicketStatus.TODO,
    TicketStatus.IN_PROGRESS,
    TicketStatus.REVIEW,
    TicketStatus.DONE
  ];

  const getPriorityColor = (p: Priority) => {
    switch(p) {
      case Priority.URGENT: return 'bg-red-100 text-red-700 border-red-200';
      case Priority.HIGH: return 'bg-orange-100 text-orange-700 border-orange-200';
      case Priority.MEDIUM: return 'bg-blue-100 text-blue-700 border-blue-200';
      case Priority.LOW: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeIcon = (t: TicketType) => {
    switch(t) {
      case TicketType.BUG: return <Icons.Bug />;
      case TicketType.FEATURE: return <Icons.Zap />;
      case TicketType.TASK: return <Icons.FileText />;
    }
  };

  return (
    <div className="flex gap-6 h-full min-w-max pb-4">
      {columns.map(status => {
        const columnTickets = tickets.filter(t => t.status === status);
        return (
          <div key={status} className="w-80 flex flex-col h-full bg-gray-100/50 rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b border-gray-200 bg-white/50 backdrop-blur">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-gray-700 uppercase tracking-wider text-xs">{status}</h3>
                <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {columnTickets.length}
                </span>
              </div>
              <button className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-200">
                <Icons.Plus />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {columnTickets.map(ticket => {
                const assignee = users.find(u => u.id === ticket.assigneeId);
                return (
                  <div 
                    key={ticket.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('ticketId', ticket.id)}
                    onClick={() => onTicketClick(ticket)}
                    className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(ticket.type)}
                        <span className="text-[10px] font-bold text-gray-400 tracking-tighter uppercase">{ticket.id}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                      {ticket.title}
                    </h4>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center text-gray-400 space-x-1">
                           <Icons.MessageSquare />
                           <span className="text-[10px] font-medium">{ticket.comments.length}</span>
                        </div>
                        <div className="flex items-center text-gray-400 space-x-1">
                           <Icons.Paperclip />
                           <span className="text-[10px] font-medium">{ticket.attachments.length}</span>
                        </div>
                      </div>
                      <div className="relative group/avatar">
                        <img src={assignee?.avatar} className="w-6 h-6 rounded-full border border-white shadow-sm ring-1 ring-gray-100" />
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover/avatar:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          {assignee?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              {columnTickets.length === 0 && (
                <div className="h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs italic">
                  No tickets here
                </div>
              )}
            </div>
            
            <div 
              className="h-10 shrink-0 border-t border-gray-200 bg-gray-50/50 hover:bg-gray-100 transition-colors"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const id = e.dataTransfer.getData('ticketId');
                onMoveTicket(id, status);
              }}
            ></div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
