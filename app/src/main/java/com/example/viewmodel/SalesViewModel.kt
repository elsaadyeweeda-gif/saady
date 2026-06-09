package com.example.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import androidx.work.Data
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import com.example.data.local.AppDatabase
import com.example.data.model.Customer
import com.example.data.model.FollowUp
import com.example.data.model.Visit
import com.example.data.repository.AppRepository
import com.example.worker.NotificationWorker
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit

class SalesViewModel(application: Application) : AndroidViewModel(application) {
    private val repository: AppRepository
    private val workManager = WorkManager.getInstance(application)

    val customers: StateFlow<List<Customer>>
    val visits: StateFlow<List<Visit>>
    val followUps: StateFlow<List<FollowUp>>

    init {
        val database = AppDatabase.getDatabase(application)
        repository = AppRepository(database.appDao())

        customers = repository.allCustomers.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList()
        )

        visits = repository.allVisits.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList()
        )

        followUps = repository.allFollowUps.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList()
        )
    }

    fun addCustomer(customer: Customer) {
        viewModelScope.launch { repository.insertCustomer(customer) }
    }

    fun addVisit(visit: Visit) {
        viewModelScope.launch { repository.insertVisit(visit) }
    }
    
    fun addFollowUp(followUp: FollowUp) {
        viewModelScope.launch { 
            repository.insertFollowUp(followUp) 
            scheduleFollowUpNotification(followUp)
        }
    }

    private fun scheduleFollowUpNotification(followUp: FollowUp) {
        val currentTime = System.currentTimeMillis()
        val reminderTime = followUp.nextDateMs - TimeUnit.MINUTES.toMillis(30)
        
        if (reminderTime > currentTime) {
            val delay = reminderTime - currentTime
            val data = Data.Builder()
                .putString("TITLE", "تذكير بزيارة قادمة")
                .putString("MESSAGE", "لديك زيارة متابعة للعميل بعد 30 دقيقة")
                .build()

            val workRequest = OneTimeWorkRequestBuilder<NotificationWorker>()
                .setInitialDelay(delay, TimeUnit.MILLISECONDS)
                .setInputData(data)
                .build()

            workManager.enqueue(workRequest)
        }
    }
}
