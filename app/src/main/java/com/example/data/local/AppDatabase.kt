package com.example.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import com.example.data.model.Contact
import com.example.data.model.Customer
import com.example.data.model.FollowUp
import com.example.data.model.Visit

@Database(
    entities = [Customer::class, Contact::class, Visit::class, FollowUp::class],
    version = 1,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun appDao(): AppDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null

        fun getDatabase(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    AppDatabase::class.java,
                    "sales_crm_database"
                ).build()
                INSTANCE = instance
                instance
            }
        }
    }
}
