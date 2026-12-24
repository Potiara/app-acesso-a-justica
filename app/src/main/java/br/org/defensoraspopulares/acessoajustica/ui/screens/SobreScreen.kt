package br.org.defensoraspopulares.acessoajustica.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import br.org.defensoraspopulares.acessoajustica.model.OdsItem
import br.org.defensoraspopulares.acessoajustica.ui.theme.*

@Composable
fun SobreScreen(ods: List<OdsItem>) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("Sobre o Projeto", fontSize = 21.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Spacer(modifier = Modifier.height(6.dp))
            Card(shape = RoundedCornerShape(14.dp), colors = CardDefaults.cardColors(containerColor = PurpleLight)) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text("Protótipo Privado em Desenvolvimento", fontWeight = FontWeight.Bold, color = PurpleDeep, fontSize = 15.sp)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        "Aplicativo Android nativo desenvolvido em Kotlin e Jetpack Compose no âmbito formativo do curso Defensoras Populares (Antes que Aconteça, Fiocruz/Cooperação Social e IFF, SUS, Ministério da Saúde, SAJU/MJSP e Governo do Brasil). Não constitui portal oficial do Ministério da Justiça.",
                        fontSize = 13.sp,
                        color = TextDark
                    )
                }
            }
        }

        item {
            Text("Alinhamento às 7 ODS da ONU (Ordem Numérica)", fontWeight = FontWeight.Bold, color = TealAccent, fontSize = 15.sp)
        }
        items(ods) { item ->
            Card(shape = RoundedCornerShape(12.dp), colors = CardDefaults.cardColors(containerColor = Color.White)) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Text("ODS ${item.numero} — ${item.titulo}", fontWeight = FontWeight.Bold, color = PurpleDeep, fontSize = 13.5.sp)
                    Text(item.descricao, fontSize = 12.sp, color = TextMuted)
                }
            }
        }

        item {
            Card(shape = RoundedCornerShape(14.dp), colors = CardDefaults.cardColors(containerColor = TealLight)) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text("Tecnologia, Licenças e Privacidade (LGPD)", fontWeight = FontWeight.Bold, color = TealAccent, fontSize = 15.sp)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        "• 100% Kotlin + Jetpack Compose (Material 3) com arquitetura MVVM e StateFlow.\n" +
                            "• Zero cadastro, zero login, zero cookies, zero banco externo e allowBackup=\"false\".\n" +
                            "• Bases offline embarcadas (809 unidades, 22 perfis, 32 ações e observatórios).\n" +
                            "• PDF Seguro gerado nativamente no aparelho via PdfDocument e compartilhado via FileProvider.",
                        fontSize = 12.5.sp,
                        color = TextDark,
                        lineHeight = 18.sp
                    )
                }
            }
        }
    }
}
