package com.example.data.repository

import com.example.data.local.AppDao
import com.example.data.model.Contact
import com.example.data.model.Customer
import com.example.data.model.FollowUp
import com.example.data.model.Visit
import kotlinx.coroutines.flow.Flow

class AppRepository(private val appDao: AppDao) {
    val allCustomers: Flow<List<Customer>> = appDao.getAllCustomers()
    val allVisits: Flow<List<Visit>> = appDao.getAllVisits()
    val allFollowUps: Flow<List<FollowUp>> = appDao.getAllFollowUps()

    suspend fun insertCustomer(customer: Customer): Long {
        return appDao.insertCustomer(customer)
    }

    fun getContactsForCustomer(customerId: Int): Flow<List<Contact>> {
        return appDao.getContactsForCustomer(customerId)
    }

    suspend fun insertContact(contact: Contact) {
        appDao.insertContact(contact)
    }

    suspend fun insertVisit(visit: Visit) {
        appDao.insertVisit(visit)
    }

    suspend fun insertFollowUp(followUp: FollowUp) {
        appDao.insertFollowUp(followUp)
    }
}
