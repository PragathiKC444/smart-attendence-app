package com.example.myapplicationsmartattendanceapp.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "attendance")
data class Attendance(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val studentId: String,
    val studentName: String,
    val date: String,
    val status: String, // "Present" or "Absent"
    val photoPath: String? = null
)
