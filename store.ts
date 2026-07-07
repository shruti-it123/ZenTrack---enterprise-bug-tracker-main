
import { Ticket, Project, User, UserRole, TicketStatus, TicketType, Priority } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alex Rivera', email: 'alex@zentrack.com', avatar: 'https://picsum.photos/seed/u1/100', role: UserRole.ADMIN },
  { id: 'u2', name: 'Sarah Chen', email: 'sarah@zentrack.com', avatar: 'https://picsum.photos/seed/u2/100', role: UserRole.DEVELOPER },
  { id: 'u3', name: 'Jordan Smith', email: 'jordan@zentrack.com', avatar: 'https://picsum.photos/seed/u3/100', role: UserRole.VIEWER },
];

export const mockProjects: Project[] = [
  { id: 'p1', name: 'Project Phoenix', key: 'PHX', description: 'Next-gen cloud infrastructure overhaul', ownerId: 'u1', teamIds: ['u1', 'u2', 'u3'] },
  { id: 'p2', name: 'Lumina Dashboard', key: 'LUM', description: 'Data visualization platform for retail', ownerId: 'u2', teamIds: ['u1', 'u2'] },
];

export const mockTickets: Ticket[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Fix authentication race condition',
    description: 'Sporadic failure during token refresh on concurrent requests.',
    status: TicketStatus.IN_PROGRESS,
    type: TicketType.BUG,
    priority: Priority.HIGH,
    assigneeId: 'u2',
    reporterId: 'u1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
    attachments: []
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Implement Dark Mode support',
    description: 'Design system updates and theme switching logic.',
    status: TicketStatus.TODO,
    type: TicketType.FEATURE,
    priority: Priority.MEDIUM,
    assigneeId: 'u2',
    reporterId: 'u2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
    attachments: []
  },
  {
    id: 't3',
    projectId: 'p2',
    title: 'Add CSV export to analytics',
    description: 'Allow users to download raw data points.',
    status: TicketStatus.DONE,
    type: TicketType.TASK,
    priority: Priority.LOW,
    assigneeId: 'u1',
    reporterId: 'u2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
    attachments: []
  }
];
