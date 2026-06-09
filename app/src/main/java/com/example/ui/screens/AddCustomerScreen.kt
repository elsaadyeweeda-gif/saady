package com.example.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.example.data.model.Customer
import com.example.viewmodel.SalesViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AddCustomerScreen(navController: NavController, viewModel: SalesViewModel) {
    var name by remember { mutableStateOf("") }
    var activityType by remember { mutableStateOf("") }
    var address by remember { mutableStateOf("") }
    var city by remember { mutableStateOf("") }
    var status by remember { mutableStateOf("محتمل") } // محتمل، نشط، غير نشط

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("إضافة عميل جديد") },
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "رجوع")
                    }
                }
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(16.dp)
                .verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            OutlinedTextField(
                value = name,
                onValueChange = { name = it },
                label = { Text("اسم العميل") },
                modifier = Modifier.fillMaxWidth().testTag("add_customer_name")
            )
            
            OutlinedTextField(
                value = activityType,
                onValueChange = { activityType = it },
                label = { Text("نوع النشاط") },
                modifier = Modifier.fillMaxWidth()
            )
            
            OutlinedTextField(
                value = city,
                onValueChange = { city = it },
                label = { Text("المحافظة / المدينة") },
                modifier = Modifier.fillMaxWidth()
            )
            
            OutlinedTextField(
                value = address,
                onValueChange = { address = it },
                label = { Text("العنوان بالتفصيل") },
                modifier = Modifier.fillMaxWidth()
            )
            
            // Status Dropdown placeholder (simulated with Segmenteded-style or just text field for now, keeping it simple)
            OutlinedTextField(
                value = status,
                onValueChange = { status = it },
                label = { Text("الحالة (محتمل، نشط، غير نشط)") },
                modifier = Modifier.fillMaxWidth()
            )

            Button(
                onClick = {
                    if (name.isNotBlank()) {
                        viewModel.addCustomer(
                            Customer(
                                name = name,
                                activityType = activityType,
                                address = address,
                                city = city,
                                status = status
                            )
                        )
                        navController.popBackStack()
                    }
                },
                modifier = Modifier.fillMaxWidth().height(48.dp).testTag("save_customer_button")
            ) {
                Text("حفظ العميل")
            }
        }
    }
}
