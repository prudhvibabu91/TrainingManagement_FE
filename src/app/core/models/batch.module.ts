export interface Batch {
    id: number;
    courseId: number;
    startDate: string; // ISO
    endDate: string;
    seats: number;
    enrolledCount?: number;
  }
  