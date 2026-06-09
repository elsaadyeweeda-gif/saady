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
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavController
import com.example.data.model.Visit
import com.example.viewmodel.SalesViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AddVisitScreen(navController: NavController, viewModel: SalesViewModel) {
    val customers by viewModel.customers.collectAsStateWithLifecycle()
    
    // Simplification for demo: Use text inputs or pickers
    var notes by remember { mutableStateOf("") }
    var type by remember { mutableStateOf("متابعة") } // زيارة أولى، متابعة، عرض، تفاوض
    var outcome by remember { mutableStateOf("") }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("تسجيل زيارة") },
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
            if (customers.isEmpty()) {
                Text("الرجاء إضافة عميل أولاً قبل تسجيل زيارة.", color = MaterialTheme.colorScheme.error)
            } else {
                Text("جاري استهداف العميل: ${customers.first().name}", style = MaterialTheme.typography.labelLarge)
                
                OutlinedTextField(
                    value = type,
                    onValueChange = { type = it },
                    label = { Text("نوع الزيارة (أولى، متابعة، عرض...)") },
                    modifier = Modifier.fillMaxWidth().testTag("visit_type")
                )
                
                OutlinedTextField(
                    value = outcome,
                    onValueChange = { outcome = it },
                    label = { Text("نتيجة الزيارة") },
                    modifier = Modifier.fillMaxWidth()
                )
                
                OutlinedTextField(
                    value = notes,
                    onValueChange = { notes = it },
                    label = { Text("ملاحظات") },
                    modifier = Modifier.fillMaxWidth().height(120.dp),
                    maxLines = 4
                )

                Button(
                    onClick = {
                        viewModel.addVisit(
                            Visit(
                                customerId = customers.first().id,
                                dateMs = System.currentTimeMillis(),
                                type = type,
                                outcome = outcome,
                                notes = notes
                            )
                        )
                        navController.popBackStack()
                    },
                    modifier = Modifier.fillMaxWidth().height(48.dp).testTag("save_visit_button")
                ) {
                    Text("حفظ الزيارة")
                }
            }
        }
    }
}
