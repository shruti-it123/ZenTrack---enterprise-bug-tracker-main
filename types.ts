
export enum UserRole {
  ADMIN = 'Admin',
  DEVELOPER = 'Developer',
  VIEWER = 'Viewer'
}

export enum TicketStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  REVIEW = 'Review',
  DONE = 'Done'
}

export enum TicketType {
  BUG = 'Bug',
  TASK = 'Task',
  FEATURE = 'Feature'
}

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  URGENT = 'Urgent'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
}

export interface Ticket {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TicketStatus;
  type: TicketType;
  priority: Priority;
  assigneeId: string;
  reporterId: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  attachments: Attachment[];
}

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  ownerId: string;
  teamIds: string[];
}
