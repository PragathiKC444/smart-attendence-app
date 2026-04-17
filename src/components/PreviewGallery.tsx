import React from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import MarkAttendance from './MarkAttendance';
import AttendanceList from './AttendanceList';

const PreviewGallery = () => {
  return (
    <div className="min-h-screen bg-bg-main p-8 space-y-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-text-main">Component Preview Gallery</h1>
        <p className="text-text-sub">Live previews of all application screens for rapid development.</p>
      </header>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-2">Login Screen</h2>
        <div className="border border-border-main rounded-3xl overflow-hidden shadow-sleek bg-white max-w-md mx-auto h-[600px] relative">
          <div className="absolute inset-0 overflow-auto">
            <Login />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-2">Dashboard (Teacher)</h2>
        <div className="border border-border-main rounded-3xl overflow-hidden shadow-sleek bg-white h-[600px] relative">
          <div className="absolute inset-0 overflow-auto">
            <Dashboard />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-2">Mark Attendance</h2>
        <div className="border border-border-main rounded-3xl overflow-hidden shadow-sleek bg-white max-w-2xl mx-auto h-[600px] relative">
          <div className="absolute inset-0 overflow-auto">
            <MarkAttendance />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-2">Attendance Records</h2>
        <div className="border border-border-main rounded-3xl overflow-hidden shadow-sleek bg-white max-w-4xl mx-auto h-[600px] relative">
          <div className="absolute inset-0 overflow-auto">
            <AttendanceList />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PreviewGallery;
