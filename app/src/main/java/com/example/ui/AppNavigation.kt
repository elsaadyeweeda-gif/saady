package com.example.ui

import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.ui.screens.AddCustomerScreen
import com.example.ui.screens.AddVisitScreen
import com.example.ui.screens.CustomersScreen
import com.example.ui.screens.DashboardScreen
import com.example.ui.screens.LoginScreen
import com.example.viewmodel.SalesViewModel

@Composable
fun AppNavigation() {
    val navController = rememberNavController()
    val viewModel: SalesViewModel = viewModel()

    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
        NavHost(navController = navController, startDestination = "login") {
            composable("login") { LoginScreen(navController) }
            composable("dashboard") { DashboardScreen(navController, viewModel) }
            composable("customers") { CustomersScreen(navController, viewModel) }
            composable("add_customer") { AddCustomerScreen(navController, viewModel) }
            composable("add_visit") { AddVisitScreen(navController, viewModel) }
        }
    }
}
