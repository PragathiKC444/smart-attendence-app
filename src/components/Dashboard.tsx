/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useNavigate, Link } from 'react-router-dom';
import { db, Student } from '../lib/db';
import { 
  LogOut, 
  User, 
  Calendar, 
  ClipboardCheck, 
  List, 
  ChevronRight,
  Bell,
  LayoutDashboard,
  Users,
  FileText,
  Settings
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('current_user');
  if (!userStr) {
    navigate('/');
    return null;
  }

  const user: Student = JSON.parse(userStr);
  const isTeacher = user.role === 'teacher';

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-bg-main md:flex">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-64 bg-sidebar-bg border-r border-border-main flex-col p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            SA
          </div>
          <span className="text-xl font-bold text-text-main">SmartAttend</span>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary-light text-primary font-semibold cursor-pointer">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </div>
          <Link to="/mark-attendance" className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-sub hover:bg-bg-main transition-colors cursor-pointer">
            <ClipboardCheck className="w-5 h-5" />
            <span>Mark Attendance</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-sub hover:bg-bg-main transition-colors cursor-pointer">
            <Users className="w-5 h-5" />
            <span>Students</span>
          </div>
          <Link to="/attendance-list" className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-sub hover:bg-bg-main transition-colors cursor-pointer">
            <FileText className="w-5 h-5" />
            <span>Reports</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-sub hover:bg-bg-main transition-colors cursor-pointer">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </div>
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-lg text-danger-main hover:bg-danger-main/10 transition-colors cursor-pointer font-semibold"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-sidebar-bg border-b border-border-main sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3 md:hidden">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                SA
              </div>
              <h1 className="font-bold text-text-main">SmartAttend</h1>
            </div>
            
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-text-main">{isTeacher ? 'Teacher Dashboard' : 'Student Dashboard'}</h1>
              <p className="text-xs text-text-sub">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-text-sub hover:text-text-main transition-colors relative">
                <Bell className="w-6 h-6" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-danger-main rounded-full border-2 border-sidebar-bg"></span>
              </button>
              <div className="flex items-center gap-3 bg-bg-main px-3 py-1.5 rounded-full border border-border-main">
                <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                  <User className="w-full h-full p-1.5 text-gray-400" />
                </div>
                <span className="text-sm font-semibold text-text-main hidden sm:block">{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="md:hidden p-2 text-danger-main hover:bg-danger-main/10 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto w-full p-6 space-y-8">
          {/* Stats Row */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-card-bg p-6 rounded-2xl border border-border-main shadow-sleek">
              <p className="text-xs font-bold text-text-sub uppercase tracking-wider mb-2">Total Students</p>
              <p className="text-3xl font-bold text-text-main">42</p>
            </div>
            <div className="bg-card-bg p-6 rounded-2xl border border-border-main shadow-sleek">
              <p className="text-xs font-bold text-text-sub uppercase tracking-wider mb-2">Present Today</p>
              <p className="text-3xl font-bold text-success-main">38</p>
            </div>
            <div className="bg-card-bg p-6 rounded-2xl border border-border-main shadow-sleek">
              <p className="text-xs font-bold text-text-sub uppercase tracking-wider mb-2">Absent Today</p>
              <p className="text-3xl font-bold text-danger-main">04</p>
            </div>
          </section>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Attendance Log */}
            <div className="lg:col-span-7 bg-card-bg rounded-2xl border border-border-main shadow-sleek flex flex-col overflow-hidden">
              <div className="p-5 border-b border-border-main flex justify-between items-center">
                <h2 className="font-bold text-text-main">Recent Attendance Log</h2>
                <Link to="/attendance-list" className="text-primary text-sm font-semibold hover:underline">View All</Link>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  {[
                    { name: 'Alex Murphy', time: '09:02 AM', status: 'Present' },
                    { name: 'Beth Watson', time: '09:05 AM', status: 'Present' },
                    { name: 'Caleb King', time: '09:12 AM', status: 'Absent' },
                    { name: 'Diana Prince', time: '09:15 AM', status: 'Present' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border-main last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-text-sub text-xs">
                          {item.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-text-main">{item.name}</p>
                          <p className="text-xs text-text-sub">{item.time}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                        item.status === 'Present' ? 'bg-success-main/10 text-success-main' : 'bg-danger-main/10 text-danger-main'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions / Capture */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card-bg p-6 rounded-2xl border border-border-main shadow-sleek">
                <h2 className="font-bold text-text-main mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 gap-3">
                  {isTeacher ? (
                    <>
                      <Link 
                        to="/mark-attendance"
                        className="flex items-center justify-between p-4 rounded-xl border border-border-main hover:border-primary hover:bg-primary-light transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <ClipboardCheck className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-text-main">Mark Attendance</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-text-sub group-hover:text-primary" />
                      </Link>
                      <Link 
                        to="/attendance-list"
                        className="flex items-center justify-between p-4 rounded-xl border border-border-main hover:border-primary hover:bg-primary-light transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <List className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-text-main">View Reports</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-text-sub group-hover:text-primary" />
                      </Link>
                    </>
                  ) : (
                    <Link 
                      to="/attendance-list"
                      className="flex items-center justify-between p-4 rounded-xl border border-border-main hover:border-primary hover:bg-primary-light transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-text-main">My Attendance</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-text-sub group-hover:text-primary" />
                    </Link>
                  )}
                </div>
              </div>

              <div className="bg-primary p-6 rounded-2xl text-white shadow-lg shadow-primary/20">
                <h3 className="font-bold mb-2">Smart Insights</h3>
                <p className="text-sm text-primary-light opacity-90">Attendance is up by 12% compared to last week. Keep it up!</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
