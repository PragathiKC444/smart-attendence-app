package com.example.myapplicationsmartattendanceapp.data.repository

import com.example.myapplicationsmartattendanceapp.data.db.AttendanceDao
import com.example.myapplicationsmartattendanceapp.data.model.Attendance
import kotlinx.coroutines.flow.Flow

class AttendanceRepository(private val attendanceDao: AttendanceDao) {
    val allAttendance: Flow<List<Attendance>> = attendanceDao.getAllAttendance()

    fun getStudentAttendance(studentId: String): Flow<List<Attendance>> {
        return attendanceDao.getAttendanceByStudent(studentId)
    }

    suspend fun insert(attendance: Attendance) {
        attendanceDao.insertAttendance(attendance)
    }
}
