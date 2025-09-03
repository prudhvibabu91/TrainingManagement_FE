export interface Enrollment {
    id?: number;
    userId: number;
    batchId: number;
    status: 'Requested' | 'Approved' | 'Rejected' | 'Pending';
    managerReason?: string; // mandatory when rejected
  }
  