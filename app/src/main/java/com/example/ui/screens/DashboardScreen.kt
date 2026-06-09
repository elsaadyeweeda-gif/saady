package com.example.ui.screens

import androidx.compose.foundation.clickable
import android.Manifest
import android.os.Build
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Person
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavController
import com.example.viewmodel.SalesViewModel
import com.google.accompanist.permissions.ExperimentalPermissionsApi
import com.google.accompanist.permissions.isGranted
import com.google.accompanist.permissions.rememberPermissionState

@OptIn(ExperimentalMaterial3Api::class, ExperimentalPermissionsApi::class)
@Composable
fun DashboardScreen(navController: NavController, viewModel: SalesViewModel) {
    val customers by viewModel.customers.collectAsStateWithLifecycle()
    val visits by viewModel.visits.collectAsStateWithLifecycle()
    val followUps by viewModel.followUps.collectAsStateWithLifecycle()

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        val permissionState = rememberPermissionState(permission = Manifest.permission.POST_NOTIFICATIONS)
        LaunchedEffect(Unit) {
            if (!permissionState.status.isGranted) {
                permissionState.launchPermissionRequest()
            }
        }
    }

    Scaffold(
        topBar = { 
            TopAppBar(
                title = { Text("لوحة القيادة") },
                actions = {
                    IconButton(onClick = { navController.navigate("customers") }) {
                        Icon(Icons.Default.Person, contentDescription = "العملاء")
                    }
                }
            ) 
        },
        floatingActionButton = {
            FloatingActionButton(
                onClick = { navController.navigate("add_visit") },
                modifier = Modifier.testTag("add_visit_fab")
            ) {
                Icon(Icons.Default.Add, contentDescription = "إضافة زيارة")
            }
        }
    ) { padding ->
        LazyColumn(
            modifier = Modifier.fillMaxSize().padding(padding).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    DashboardCard("إجمالي العملاء", customers.size.toString(), Modifier.weight(1f))
                    DashboardCard("زيارات اليوم", visits.size.toString(), Modifier.weight(1f))
                }
            }
            item {
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    DashboardCard("متابعات قادمة", followUps.size.toString(), Modifier.weight(1f))
                }
            }
            item {
                Text(
                    text = "الإجراءات السريعة",
                    style = MaterialTheme.typography.titleMedium,
                    modifier = Modifier.padding(top = 16.dp)
                )
            }
            item {
                Button(
                    onClick = { navController.navigate("customers") },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("إدارة العملاء")
                }
            }
            item {
                Button(
                    onClick = { navController.navigate("add_customer") },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("إضافة عميل جديد")
                }
            }
        }
    }
}

@Composable
fun DashboardCard(title: String, value: String, modifier: Modifier = Modifier) {
    Card(
        modifier = modifier,
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)
    ) {
        Column(
            modifier = Modifier.padding(16.dp).fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(text = title, style = MaterialTheme.typography.bodyMedium)
            Spacer(modifier = Modifier.height(8.dp))
            Text(text = value, style = MaterialTheme.typography.headlineMedium)
        }
    }
}
