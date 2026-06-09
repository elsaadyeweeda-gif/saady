package com.example.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "customers")
data class Customer(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val activityType: String,
    val address: String,
    val city: String,
    val status: String
)

@Entity(tableName = "contacts")
data class Contact(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val customerId: Int,
    val name: String,
    val jobTitle: String,
    val phone: String,
    val email: String
)

@Entity(tableName = "visits")
data class Visit(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val customerId: Int,
    val dateMs: Long,
    val type: String,
    val outcome: String,
    val notes: String
)

@Entity(tableName = "follow_ups")
data class FollowUp(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val customerId: Int,
    val nextDateMs: Long,
    val notes: String,
    val priority: String 
)
