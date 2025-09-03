export interface User {
    id: number;
    username: string;
    firstName?: string;
    lastName?: string;
    role: 'Employee' | 'Manager' | 'Administrator';
    token?: string;
  }
  