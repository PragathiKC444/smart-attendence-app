package com.example.myapplicationsmartattendanceapp.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "students")
data class Student(
    @PrimaryKey val id: String,
    val name: String,
    val rollNumber: String,
    val role: String // "teacher" or "student"
)
