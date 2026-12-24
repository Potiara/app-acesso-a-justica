package br.org.defensoraspopulares.acessoajustica.ui.screens

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import br.org.defensoraspopulares.acessoajustica.model.ObservatorioItem
import br.org.defensoraspopulares.acessoajustica.model.ObservatoriosData
import br.org.defensoraspopulares.acessoajustica.ui.components.abrirUrl
import br.org.defensoraspopulares.acessoajustica.ui.theme.*

@Composable
fun ObservatoriosScreen(data: ObservatoriosData) {
    var abaAmbiental by remember { mutableStateOf(true) }
    val context = LocalContext.current

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text("Observatórios e Monitoramento", fontSize = 21.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Spacer(modifier = Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(
                    selected = abaAmbiental,
                    onClick = { abaAmbiental = true },
                    label = { Text("🛰️ Ambiental (${data.ambientais.size + data.satelites.size})") }
                )
                FilterChip(
                    selected = !abaAmbiental,
                    onClick = { abaAmbiental = false },
                    label = { Text("⚖️ Direitos Humanos (${data.direitosHumanos.size})") }
                )
            }
        }

        if (abaAmbiental) {
            item { Text("Observatórios Ambientais", fontWeight = FontWeight.Bold, color = TealAccent, fontSize = 15.sp) }
            items(data.ambientais) { item ->
                ObservatorioCard(item = item, onAbrir = { abrirUrl(context, item.url) })
            }
            item {
                Spacer(modifier = Modifier.height(4.dp))
                Text("Sistemas de Monitoramento por Satélite", fontWeight = FontWeight.Bold, color = PurpleMain, fontSize = 15.sp)
            }
            items(data.satelites) { item ->
                ObservatorioCard(item = item, onAbrir = { abrirUrl(context, item.url) })
            }
        } else {
            items(data.direitosHumanos) { item ->
                ObservatorioCard(item = item, onAbrir = { abrirUrl(context, item.url) })
            }
        }
    }
}

@Composable
private fun ObservatorioCard(item: ObservatorioItem, onAbrir: () -> Unit) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(enabled = item.url.isNotBlank()) { onAbrir() },
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(modifier = Modifier.weight(1f)) {
                Text(item.nome, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = PurpleDeep)
                if (item.descricao.isNotBlank()) {
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(item.descricao, fontSize = 12.sp, color = TextMuted)
                }
            }
            if (item.url.isNotBlank()) {
                Icon(Icons.Default.OpenInNew, contentDescription = "Abrir", tint = TealAccent)
            }
        }
    }
}
