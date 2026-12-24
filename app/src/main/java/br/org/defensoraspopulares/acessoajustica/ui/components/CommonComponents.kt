package br.org.defensoraspopulares.acessoajustica.ui.components

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Call
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DeleteSweep
import androidx.compose.material.icons.filled.ExitToApp
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import br.org.defensoraspopulares.acessoajustica.model.TelefonePublico
import br.org.defensoraspopulares.acessoajustica.ui.theme.*

fun discarTelefone(context: Context, numero: String) {
    val limpo = numero.replace(Regex("[^0-9+]"), "")
    if (limpo.isBlank()) return
    runCatching {
        context.startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:$limpo")))
    }.onFailure {
        Toast.makeText(context, "Não foi possível abrir o discador.", Toast.LENGTH_SHORT).show()
    }
}

fun abrirUrl(context: Context, url: String) {
    if (url.isBlank()) return
    val target = if (url.startsWith("http")) url else "https://$url"
    runCatching {
        context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(target)))
    }.onFailure {
        Toast.makeText(context, "Nenhum navegador disponível para abrir o link.", Toast.LENGTH_SHORT).show()
    }
}

fun abrirMapa(context: Context, lat: Double, lng: Double, label: String) {
    val uri = if (lat != 0.0 || lng != 0.0) {
        Uri.parse("geo:$lat,$lng?q=$lat,$lng(${Uri.encode(label)})")
    } else {
        Uri.parse("geo:0,0?q=${Uri.encode(label)}")
    }
    runCatching {
        context.startActivity(Intent(Intent.ACTION_VIEW, uri))
    }.onFailure {
        Toast.makeText(context, "Nenhum aplicativo de mapa disponível.", Toast.LENGTH_SHORT).show()
    }
}

fun enviarWhatsApp(context: Context, texto: String) {
    val url = "https://wa.me/?text=${Uri.encode(texto)}"
    runCatching {
        context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
    }.onFailure {
        val share = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, texto)
        }
        context.startActivity(Intent.createChooser(share, "Enviar resumo"))
    }
}

@Composable
fun TopUtilityBar(
    telefones: List<TelefonePublico>,
    onLimparRastros: () -> Unit,
    onSairRapido: () -> Unit
) {
    var mostrarTelefones by remember { mutableStateOf(false) }
    var apenasEmergencia by remember { mutableStateOf(true) }
    val context = LocalContext.current

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(PurpleDeep)
            .statusBarsPadding()
            .padding(horizontal = 12.dp, vertical = 8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            AssistChip(
                onClick = {
                    apenasEmergencia = true
                    mostrarTelefones = true
                },
                label = { Text("Emergência", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color.White) },
                leadingIcon = {
                    Icon(Icons.Default.Warning, contentDescription = null, tint = YellowHighlight, modifier = Modifier.size(16.dp))
                },
                colors = AssistChipDefaults.assistChipColors(containerColor = DangerRed),
                border = null
            )
            AssistChip(
                onClick = {
                    apenasEmergencia = false
                    mostrarTelefones = true
                },
                label = { Text("Telefones", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color.White) },
                leadingIcon = {
                    Icon(Icons.Default.Call, contentDescription = null, tint = Color.White, modifier = Modifier.size(15.dp))
                },
                colors = AssistChipDefaults.assistChipColors(containerColor = BlueAccent),
                border = null
            )
            Spacer(modifier = Modifier.weight(1f))
            IconButton(
                onClick = {
                    onLimparRastros()
                    Toast.makeText(context, "Rastros em memória apagados.", Toast.LENGTH_SHORT).show()
                },
                modifier = Modifier.size(34.dp)
            ) {
                Icon(Icons.Default.DeleteSweep, contentDescription = "Limpar Rastros", tint = YellowHighlight)
            }
            IconButton(
                onClick = onSairRapido,
                modifier = Modifier.size(34.dp)
            ) {
                Icon(Icons.Default.ExitToApp, contentDescription = "Sair Rápido", tint = Color.White)
            }
        }
    }

    if (mostrarTelefones) {
        AlertDialog(
            onDismissRequest = { mostrarTelefones = false },
            title = {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        if (apenasEmergencia) "Emergência (Gratuitos)" else "Telefones Públicos",
                        fontWeight = FontWeight.Bold,
                        color = PurpleDeep,
                        fontSize = 17.sp
                    )
                    IconButton(onClick = { mostrarTelefones = false }) {
                        Icon(Icons.Default.Close, contentDescription = "Fechar")
                    }
                }
            },
            text = {
                Column {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FilterChip(
                            selected = apenasEmergencia,
                            onClick = { apenasEmergencia = true },
                            label = { Text("Emergência (15)") }
                        )
                        FilterChip(
                            selected = !apenasEmergencia,
                            onClick = { apenasEmergencia = false },
                            label = { Text("Todos") }
                        )
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    val lista = if (apenasEmergencia) telefones.filter { it.emergencia } else telefones
                    LazyColumn(
                        modifier = Modifier.heightIn(max = 380.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        items(lista) { tel ->
                            Card(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { discarTelefone(context, tel.numero) },
                                shape = RoundedCornerShape(10.dp),
                                colors = CardDefaults.cardColors(
                                    containerColor = if (tel.emergencia) Color(0xFFFEF2F2) else PurpleLight
                                )
                            ) {
                                Row(
                                    modifier = Modifier.padding(10.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = tel.numero,
                                        fontWeight = FontWeight.ExtraBold,
                                        fontSize = 18.sp,
                                        color = if (tel.emergencia) DangerRed else PurpleMain,
                                        modifier = Modifier.width(54.dp)
                                    )
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(tel.titulo, fontWeight = FontWeight.Bold, fontSize = 13.sp, color = TextDark)
                                        Text(tel.detalhe, fontSize = 11.sp, color = TextMuted)
                                    }
                                    Icon(Icons.Default.Call, contentDescription = "Ligar", tint = TealAccent)
                                }
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { mostrarTelefones = false }) {
                    Text("Fechar")
                }
            }
        )
    }
}
