package com.example.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.local.AppDatabase
import com.example.data.model.Customer
import com.example.data.model.FollowUp
import com.example.data.model.Visit
import com.example.data.repository.AppRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class SalesViewModel(application: Application) : AndroidViewModel(application) {
    private val repository: AppRepository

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
        viewModelScope.launch { repository.insertFollowUp(followUp) }
    }
}
