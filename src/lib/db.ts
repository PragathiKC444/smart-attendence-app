/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  role: 'student' | 'teacher';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: 'Present' | 'Absent';
  photoUrl?: string;
}

class MockDB {
  private students: Student[] = [
    { id: '1', name: 'John Doe', rollNumber: 'S001', role: 'student' },
    { id: '2', name: 'Jane Smith', rollNumber: 'S002', role: 'student' },
    { id: '3', name: 'Alice Brown', rollNumber: 'S003', role: 'student' },
    { id: 'teacher1', name: 'Prof. Anderson', rollNumber: 'T001', role: 'teacher' },
  ];

  private attendance: AttendanceRecord[] = [];

  constructor() {
    const saved = localStorage.getItem('smart_attendance_data');
    if (saved) {
      this.attendance = JSON.parse(saved);
    }
  }

  private save() {
    localStorage.setItem('smart_attendance_data', JSON.stringify(this.attendance));
  }

  getStudents() {
    return this.students.filter(s => s.role === 'student');
  }

  getAttendance(studentId?: string) {
    if (studentId) {
      return this.attendance.filter(a => a.studentId === studentId);
    }
    return this.attendance;
  }

  addAttendance(record: Omit<AttendanceRecord, 'id'>) {
    const newRecord = { ...record, id: Math.random().toString(36).substr(2, 9) };
    this.attendance.push(newRecord);
    this.save();
    return newRecord;
  }

  login(rollNumber: string) {
    return this.students.find(s => s.rollNumber === rollNumber);
  }
}

export const db = new MockDB();
