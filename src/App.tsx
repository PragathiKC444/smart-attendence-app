/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import MarkAttendance from './components/MarkAttendance';
import AttendanceList from './components/AttendanceList';
import PreviewGallery from './components/PreviewGallery';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mark-attendance" element={<MarkAttendance />} />
        <Route path="/attendance-list" element={<AttendanceList />} />
        <Route path="/preview" element={<PreviewGallery />} />
      </Routes>
    </Router>
  );
}
