/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, AttendanceRecord, Student } from '../lib/db';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Calendar, 
  User,
  CheckCircle2,
  XCircle,
  Camera
} from 'lucide-react';

export default function AttendanceList() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<Student | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('current_user');
    if (userStr) {
      const currentUser = JSON.parse(userStr);
      setUser(currentUser);
      const data = db.getAttendance(currentUser.role === 'student' ? currentUser.id : undefined);
      setRecords(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const filteredRecords = records.filter(r => 
    r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    new Date(r.date).toLocaleDateString().includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-bg-main">
      <header className="bg-sidebar-bg border-b border-border-main sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 -ml-2 text-text-sub hover:bg-bg-main rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-bold text-text-main">Attendance Records</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Search and Filter */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-sub" />
            </div>
            <input
              type="text"
              placeholder="Search by name or date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-border-main rounded-2xl bg-card-bg text-text-main focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-sm placeholder-text-sub/50"
            />
          </div>
          <button className="p-3 bg-card-bg border border-border-main rounded-2xl text-text-sub hover:bg-bg-main transition-colors shadow-sm">
            <Filter className="w-6 h-6" />
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-card-bg p-4 rounded-2xl border border-border-main shadow-sleek">
            <p className="text-[10px] font-bold text-text-sub uppercase tracking-widest mb-1">Total Present</p>
            <p className="text-2xl font-bold text-success-main">{records.filter(r => r.status === 'Present').length}</p>
          </div>
          <div className="bg-card-bg p-4 rounded-2xl border border-border-main shadow-sleek">
            <p className="text-[10px] font-bold text-text-sub uppercase tracking-widest mb-1">Total Absent</p>
            <p className="text-2xl font-bold text-danger-main">{records.filter(r => r.status === 'Absent').length}</p>
          </div>
        </div>

        {/* List */}
        <div className="bg-card-bg rounded-2xl border border-border-main shadow-sleek overflow-hidden">
          {filteredRecords.length > 0 ? (
            <div className="divide-y divide-border-main">
              {filteredRecords.map((record) => (
                <div 
                  key={record.id}
                  className="p-4 flex items-center justify-between group hover:bg-primary-light/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-bg-main rounded-xl flex items-center justify-center overflow-hidden border border-border-main">
                        {record.photoUrl ? (
                          <img src={record.photoUrl} alt="Face" className="w-full h-full object-cover" />
                        ) : (
                          <User className="text-text-sub/30 w-6 h-6" />
                        )}
                      </div>
                      {record.photoUrl && (
                        <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1 border-2 border-card-bg">
                          <Camera className="text-white w-2 h-2" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main text-sm">{record.studentName}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-text-sub font-medium">
                        <Calendar className="w-3 h-3" />
                        {new Date(record.date).toLocaleDateString()}
                        <span>•</span>
                        {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-md text-[10px] font-bold uppercase ${
                    record.status === 'Present' 
                      ? 'bg-success-main/10 text-success-main' 
                      : 'bg-danger-main/10 text-danger-main'
                  }`}>
                    {record.status === 'Present' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {record.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ClipboardCheck className="w-12 h-12 text-text-sub/20 mx-auto mb-3" />
              <p className="text-text-sub font-medium">No records found</p>
              <p className="text-xs text-text-sub/60 mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function ClipboardCheck({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
      <path d="m9 14 2 2 4-4"/>
    </svg>
  );
}
