package dev.mobileui.components

import androidx.compose.foundation.border
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun DashboardFoodDeliveryComponent(
    modifier: Modifier = Modifier,
    variant: String = "default"
) {
    Box(
        modifier = modifier
            .background(Tokens.Surface, shape = RoundedCornerShape(Tokens.RadiusMd))
            .border(1.dp, Tokens.Border, shape = RoundedCornerShape(Tokens.RadiusMd))
            .padding(16.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = "DashboardFoodDelivery Component",
            color = Tokens.Text
        )
    }
}
