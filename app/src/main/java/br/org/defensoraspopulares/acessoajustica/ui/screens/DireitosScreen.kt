package br.org.defensoraspopulares.acessoajustica.ui.screens

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ExpandLess
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import br.org.defensoraspopulares.acessoajustica.model.GuiaDireito
import br.org.defensoraspopulares.acessoajustica.ui.theme.*

@Composable
fun DireitosScreen(guias: List<GuiaDireito>) {
    var expandido by remember { mutableStateOf<Int?>(1) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text("Entender meus direitos", fontSize = 21.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Text(
                "7 guias práticos com prioridade à Defensoria Pública gratuita (Disque 129) e transparência sobre riscos processuais.",
                fontSize = 13.sp,
                color = TextMuted
            )
        }

        items(guias) { guia ->
            val aberto = expandido == guia.numero
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { expandido = if (aberto) null else guia.numero },
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = if (aberto) PurpleLight else Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "${guia.numero}. ${guia.titulo}",
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.5.sp,
                            color = PurpleDeep,
                            modifier = Modifier.weight(1f)
                        )
                        Icon(
                            imageVector = if (aberto) Icons.Default.ExpandLess else Icons.Default.ExpandMore,
                            contentDescription = null,
                            tint = PurpleMain
                        )
                    }
                    if (aberto) {
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(guia.resumo, fontSize = 12.5.sp, color = TealAccent, fontWeight = FontWeight.SemiBold)
                        Spacer(modifier = Modifier.height(6.dp))
                        guia.pontos.forEach { ponto ->
                            Text("▸ $ponto", fontSize = 12.5.sp, color = TextDark, modifier = Modifier.padding(vertical = 2.dp))
                        }
                    }
                }
            }
        }
    }
}
