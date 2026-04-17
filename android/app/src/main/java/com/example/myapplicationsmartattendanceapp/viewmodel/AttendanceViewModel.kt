package com.example.myapplicationsmartattendanceapp.viewmodel

import android.app.Application
import androidx.lifecycle.*
import com.example.myapplicationsmartattendanceapp.data.db.AppDatabase
import com.example.myapplicationsmartattendanceapp.data.model.Attendance
import com.example.myapplicationsmartattendanceapp.data.repository.AttendanceRepository
import kotlinx.coroutines.launch

class AttendanceViewModel(application: Application) : AndroidViewModel(application) {
    private val repository: AttendanceRepository
    val allAttendance: LiveData<List<Attendance>>

    init {
        val attendanceDao = AppDatabase.getDatabase(application).attendanceDao()
        repository = AttendanceRepository(attendanceDao)
        allAttendance = repository.allAttendance.asLiveData()
    }

    fun getStudentAttendance(studentId: String): LiveData<List<Attendance>> {
        return repository.getStudentAttendance(studentId).asLiveData()
    }

    fun insert(attendance: Attendance) = viewModelScope.launch {
        repository.insert(attendance)
    }
}
