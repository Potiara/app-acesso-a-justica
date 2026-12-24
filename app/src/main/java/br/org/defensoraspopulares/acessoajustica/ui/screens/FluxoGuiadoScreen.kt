package br.org.defensoraspopulares.acessoajustica.ui.screens

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.LocationManager
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import br.org.defensoraspopulares.acessoajustica.R
import br.org.defensoraspopulares.acessoajustica.ui.components.MapaUnidadesOsm
import br.org.defensoraspopulares.acessoajustica.ui.components.abrirMapa
import br.org.defensoraspopulares.acessoajustica.ui.components.abrirUrl
import br.org.defensoraspopulares.acessoajustica.ui.components.discarTelefone
import br.org.defensoraspopulares.acessoajustica.ui.components.enviarWhatsApp
import br.org.defensoraspopulares.acessoajustica.ui.theme.*
import br.org.defensoraspopulares.acessoajustica.util.PdfSeguroGenerator
import br.org.defensoraspopulares.acessoajustica.viewmodel.TriagemUiState
import br.org.defensoraspopulares.acessoajustica.viewmodel.TriagemViewModel

@Composable
fun FluxoGuiadoScreen(
    state: TriagemUiState,
    viewModel: TriagemViewModel
) {
    Column(modifier = Modifier.fillMaxSize()) {
        if (state.passoAtual > 0) {
            BarraProgressoPassos(
                passoAtual = state.passoAtual,
                onVoltar = { viewModel.voltarPasso() },
                onSelecionarPasso = { viewModel.irParaPasso(it) }
            )
        }

        when (state.passoAtual) {
            0 -> TelaIntroducao(
                totalUnidades = state.unidades.size,
                onIniciar = { viewModel.irParaPasso(1) }
            )
            1 -> Passo1Destinatario(state = state, viewModel = viewModel)
            2 -> Passo2TipoAcao(state = state, viewModel = viewModel)
            3 -> Passo3Localizador(state = state, viewModel = viewModel)
            4 -> Passo4DocumentosERelato(state = state, viewModel = viewModel)
            5 -> Passo5ResultadoFinal(state = state)
        }
    }
}

@Composable
private fun BarraProgressoPassos(
    passoAtual: Int,
    onVoltar: () -> Unit,
    onSelecionarPasso: (Int) -> Unit
) {
    val titulos = listOf(
        1 to "1. Destinatário",
        2 to "2. Ação",
        3 to "3. Unidades",
        4 to "4. Documentos",
        5 to "5. Resultado"
    )
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color.White)
            .padding(horizontal = 12.dp, vertical = 8.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            OutlinedButton(
                onClick = onVoltar,
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                modifier = Modifier.height(32.dp)
            ) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Voltar", fontSize = 12.sp)
            }
            Spacer(modifier = Modifier.width(10.dp))
            Text(
                text = "Passo $passoAtual de 5",
                fontWeight = FontWeight.Bold,
                color = PurpleDeep,
                fontSize = 14.sp
            )
        }
        Spacer(modifier = Modifier.height(6.dp))
        LinearProgressIndicator(
            progress = { passoAtual / 5f },
            modifier = Modifier
                .fillMaxWidth()
                .height(6.dp)
                .clip(RoundedCornerShape(3.dp)),
            color = PurpleMain,
            trackColor = PurpleLight
        )
        Spacer(modifier = Modifier.height(6.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            titulos.forEach { (num, label) ->
                FilterChip(
                    selected = passoAtual == num,
                    onClick = { onSelecionarPasso(num) },
                    label = { Text(label, fontSize = 11.sp) }
                )
            }
        }
    }
}

@Composable
private fun TelaIntroducao(
    totalUnidades: Int,
    onIniciar: () -> Unit
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Image(
                            painter = painterResource(id = R.drawable.emblema_oficial),
                            contentDescription = "Emblema Acesso à Justiça",
                            modifier = Modifier
                                .size(72.dp)
                                .clip(RoundedCornerShape(12.dp))
                        )
                        Spacer(modifier = Modifier.width(14.dp))
                        Column {
                            Text(
                                text = "Acesso à Justiça",
                                fontSize = 24.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = PurpleDeep
                            )
                            Text(
                                text = "Orientação jurídica gratuita, rede de proteção e defesa ambiental",
                                fontSize = 13.sp,
                                color = TextMuted
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(14.dp))
                    Text(
                        text = "Um guia passo a passo, 100% offline e sem coleta de dados (LGPD), para orientar você sobre seus direitos, a rede de proteção (CRAS, CREAS e Casa da Mulher Brasileira), o atendimento gratuito nas Defensorias Públicas — sempre a primeira escolha quando disponível — e a defesa da Natureza.",
                        fontSize = 14.sp,
                        color = TextDark,
                        lineHeight = 20.sp
                    )

                    Spacer(modifier = Modifier.height(16.dp))
                    Button(
                        onClick = onIniciar,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(50.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = TealAccent),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Iniciar Triagem Gratuita →", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = PurpleLight)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        "Como funciona (5 passos simples):",
                        fontWeight = FontWeight.Bold,
                        color = PurpleDeep,
                        fontSize = 15.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    val passos = listOf(
                        "1. Escolha o público-alvo ou o módulo Natureza (22 perfis).",
                        "2. Veja os tipos de ação priorizados com base legal e rede de apoio.",
                        "3. Localize entre $totalUnidades unidades offline nas 27 UFs (Defensorias, MPs e Órgãos Ambientais).",
                        "4. Separe os documentos no checklist e escreva o rascunho do seu relato.",
                        "5. Envie tudo para seu WhatsApp ou gere um PDF Seguro direto no celular."
                    )
                    passos.forEach { p ->
                        Text(p, fontSize = 13.sp, color = TextDark, modifier = Modifier.padding(vertical = 2.dp))
                    }
                }
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = TealLight)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        "Protótipo Privado em Desenvolvimento",
                        fontWeight = FontWeight.Bold,
                        color = TealAccent,
                        fontSize = 13.sp
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        "Iniciativa educativa e comunitária desenvolvida no âmbito formativo do curso Defensoras Populares (SAJU/MJSP, Fiocruz/IFF, SUS, Ministério da Saúde e Governo do Brasil). Não constitui portal oficial do Ministério da Justiça.",
                        fontSize = 12.sp,
                        color = TextDark
                    )
                }
            }
        }
    }
}

@Composable
private fun Passo1Destinatario(
    state: TriagemUiState,
    viewModel: TriagemViewModel
) {
    val natureza = state.perfis.filter { it.categoria == "natureza" }
    val sociais = state.perfis.filter { it.categoria != "natureza" }.sortedBy { it.titulo }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text(
                "A quem se destina a orientação jurídica?",
                fontSize = 20.sp,
                fontWeight = FontWeight.ExtraBold,
                color = PurpleDeep
            )
            Text(
                "Selecione o público ou a natureza, para quem busca orientação jurídica e/ou canal de denúncia:",
                fontSize = 13.sp,
                color = TextMuted
            )
        }

        item {
            Text("🌿 Proteção à Natureza (CF/88 art. 225)", fontWeight = FontWeight.Bold, color = TealAccent, fontSize = 15.sp)
        }
        items(natureza) { perfil ->
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.selecionarPerfil(perfil) },
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = TealLight)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text("${perfil.icone} ${perfil.titulo}", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = TealAccent)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(perfil.descricao, fontSize = 12.5.sp, color = TextDark)
                }
            }
        }

        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text("👥 Pessoas, Famílias e Grupos Sociais (A–Z)", fontWeight = FontWeight.Bold, color = PurpleMain, fontSize = 15.sp)
        }
        items(sociais) { perfil ->
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.selecionarPerfil(perfil) },
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text("${perfil.icone} ${perfil.titulo}", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = PurpleDeep)
                    if (perfil.descricao.isNotBlank()) {
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(perfil.descricao, fontSize = 12.5.sp, color = TextMuted)
                    }
                }
            }
        }
    }
}

@Composable
private fun Passo2TipoAcao(
    state: TriagemUiState,
    viewModel: TriagemViewModel
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text("Escolha o tipo de ação ou situação", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            state.perfilSelecionado?.let { p ->
                Spacer(modifier = Modifier.height(6.dp))
                Card(colors = CardDefaults.cardColors(containerColor = PurpleLight), shape = RoundedCornerShape(12.dp)) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text("Destinatário: ${p.icone} ${p.titulo}", fontWeight = FontWeight.Bold, color = PurpleDeep, fontSize = 13.sp)
                        if (p.redeProtecao.isNotBlank()) {
                            Spacer(modifier = Modifier.height(4.dp))
                            Text("Rede de Proteção (CRAS/CREAS): ${p.redeProtecao}", fontSize = 12.sp, color = TextDark)
                        }
                    }
                }
            }
            Spacer(modifier = Modifier.height(8.dp))
            OutlinedTextField(
                value = state.buscaAcao,
                onValueChange = { viewModel.atualizarBuscaAcao(it) },
                label = { Text("Filtrar por palavra-chave (ex.: pensão, BPC, garimpo, despejo)") },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )
        }

        items(state.acoesFiltradas) { acao ->
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.selecionarAcao(acao) },
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        if (acao.esfera.isNotBlank()) {
                            SuggestionChip(onClick = {}, label = { Text(acao.esfera, fontSize = 10.sp) })
                        }
                        if (acao.liminar) {
                            SuggestionChip(onClick = {}, label = { Text("⚡ Liminar de Urgência", fontSize = 10.sp) })
                        }
                    }
                    Text(acao.titulo, fontWeight = FontWeight.Bold, fontSize = 15.sp, color = PurpleDeep)
                    if (acao.competencia.isNotBlank()) {
                        Text("Competência: ${acao.competencia}", fontSize = 11.5.sp, color = TealAccent, fontWeight = FontWeight.SemiBold)
                    }
                    if (acao.resumo.isNotBlank()) {
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(acao.resumo, fontSize = 12.5.sp, color = TextDark)
                    }
                    if (acao.baseLegal.isNotBlank()) {
                        Spacer(modifier = Modifier.height(6.dp))
                        Text("⚖️ Base Legal: ${acao.baseLegal}", fontSize = 11.5.sp, color = TextMuted)
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Button(
                        onClick = { viewModel.selecionarAcao(acao) },
                        colors = ButtonDefaults.buttonColors(containerColor = TealAccent),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Selecionar ação e localizar unidade →", fontSize = 13.sp)
                    }
                }
            }
        }
    }
}

@SuppressLint("MissingPermission")
private fun obterUltimaLocalizacao(context: Context): Pair<Double, Double>? {
    val lm = context.getSystemService(Context.LOCATION_SERVICE) as? LocationManager ?: return null
    val providers = listOf(LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER, LocationManager.PASSIVE_PROVIDER)
    for (p in providers) {
        val loc = runCatching { lm.getLastKnownLocation(p) }.getOrNull()
        if (loc != null) return loc.latitude to loc.longitude
    }
    return null
}

@Composable
private fun Passo3Localizador(
    state: TriagemUiState,
    viewModel: TriagemViewModel
) {
    val context = LocalContext.current
    val ehAmbiental = state.perfilSelecionado?.categoria == "natureza"
    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestMultiplePermissions()
    ) { grants ->
        val granted = grants[Manifest.permission.ACCESS_FINE_LOCATION] == true ||
            grants[Manifest.permission.ACCESS_COARSE_LOCATION] == true
        if (granted) {
            val pos = obterUltimaLocalizacao(context)
            if (pos != null) {
                viewModel.definirLocalizacaoUsuario(pos.first, pos.second)
                Toast.makeText(context, "Unidades ordenadas pela sua localização!", Toast.LENGTH_SHORT).show()
            } else {
                Toast.makeText(context, "GPS sem sinal no momento. Use o filtro por UF ou cidade.", Toast.LENGTH_SHORT).show()
            }
        } else {
            Toast.makeText(context, "Sem problema! Você pode buscar por UF ou cidade.", Toast.LENGTH_SHORT).show()
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text("Mapa e Localizador (${state.unidades.size} unidades)", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Text("Toque nos pinos do mapa ou filtre por UF/cidade para selecionar a Defensoria, MP ou Órgão Ambiental:", fontSize = 13.sp, color = TextMuted)
            Spacer(modifier = Modifier.height(8.dp))

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(
                    onClick = { viewModel.alternarMapaVisivel() },
                    modifier = Modifier.weight(1f)
                ) {
                    Text(if (state.mapaVisivel) "🗺️ Ocultar Mapa" else "🗺️ Mostrar Mapa", fontSize = 12.sp)
                }
                Button(
                    onClick = {
                        val hasFine = ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                        val hasCoarse = ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED
                        if (hasFine || hasCoarse) {
                            val pos = obterUltimaLocalizacao(context)
                            if (pos != null) {
                                viewModel.definirLocalizacaoUsuario(pos.first, pos.second)
                                Toast.makeText(context, "Unidades ordenadas pela sua localização!", Toast.LENGTH_SHORT).show()
                            } else {
                                Toast.makeText(context, "GPS sem sinal no momento. Use o filtro por UF ou cidade.", Toast.LENGTH_SHORT).show()
                            }
                        } else {
                            permissionLauncher.launch(
                                arrayOf(Manifest.permission.ACCESS_COARSE_LOCATION, Manifest.permission.ACCESS_FINE_LOCATION)
                            )
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = PurpleMain),
                    modifier = Modifier.weight(1f)
                ) {
                    Text("📍 Usar meu GPS", fontSize = 12.sp)
                }
            }

            if (state.mapaVisivel) {
                Spacer(modifier = Modifier.height(8.dp))
                MapaUnidadesOsm(
                    unidades = state.unidadesFiltradas,
                    unidadeFocada = state.unidadeFocadaNoMapa,
                    userLat = state.userLat,
                    userLng = state.userLng,
                    eventoLat = state.eventoLat,
                    eventoLng = state.eventoLng,
                    permitirMarcarEvento = ehAmbiental,
                    altura = 270.dp,
                    onSelecionarNoMapa = { viewModel.focarUnidadeNoMapa(it) },
                    onMarcarEventoAmbiental = { lat, lng ->
                        viewModel.definirLocalEventoAmbiental(lat, lng)
                        Toast.makeText(context, "Local do evento ambiental marcado no mapa!", Toast.LENGTH_SHORT).show()
                    }
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = if (ehAmbiental) {
                        "🟣 Defensoria  •  🔵 MP  •  🟢 Ambiental  •  🔴 Segure no mapa para marcar o Local do Evento"
                    } else {
                        "🟣 Defensoria Pública  •  🔵 Ministério Público  •  Toque em um pino para ver detalhes"
                    },
                    fontSize = 11.sp,
                    color = TextMuted
                )

                if (state.eventoLat != null && state.eventoLng != null) {
                    Spacer(modifier = Modifier.height(6.dp))
                    Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFFEF2F2)), shape = RoundedCornerShape(10.dp)) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 10.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "🔴 Evento Ambiental: %.4f, %.4f".format(state.eventoLat, state.eventoLng),
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = DangerRed,
                                modifier = Modifier.weight(1f)
                            )
                            TextButton(onClick = { viewModel.limparLocalEventoAmbiental() }) {
                                Text("Limpar", fontSize = 11.sp)
                            }
                        }
                    }
                }

                state.unidadeFocadaNoMapa?.let { focada ->
                    Spacer(modifier = Modifier.height(8.dp))
                    Card(
                        shape = RoundedCornerShape(12.dp),
                        colors = CardDefaults.cardColors(containerColor = PurpleLight)
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Text("📍 Selecionada no mapa:", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = PurpleMain)
                            Text(focada.nome, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = PurpleDeep)
                            Text("${focada.tipo} • ${focada.cidade.ifBlank { "Sede" }} / ${focada.uf}", fontSize = 12.sp, color = TealAccent)
                            if (focada.endereco.isNotBlank()) {
                                Text(focada.endereco, fontSize = 12.sp, color = TextDark)
                            }
                            Spacer(modifier = Modifier.height(8.dp))
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                Button(
                                    onClick = { viewModel.selecionarUnidade(focada) },
                                    colors = ButtonDefaults.buttonColors(containerColor = TealAccent),
                                    modifier = Modifier.weight(1f)
                                ) {
                                    Text("✅ Usar esta Unidade", fontSize = 12.sp)
                                }
                                OutlinedButton(onClick = { abrirMapa(context, focada.lat, focada.lng, focada.nome) }) {
                                    Text("Rota", fontSize = 12.sp)
                                }
                            }
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(8.dp))
            OutlinedTextField(
                value = state.buscaUnidade,
                onValueChange = { viewModel.atualizarBuscaUnidade(it) },
                label = { Text("Buscar por cidade, órgão ou nome (ex.: Belo Horizonte, DPU, IBAMA)") },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(8.dp))
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                state.ufsDisponiveis.forEach { uf ->
                    FilterChip(
                        selected = state.ufFiltro == uf,
                        onClick = { viewModel.atualizarUfFiltro(uf) },
                        label = { Text(uf, fontSize = 12.sp) }
                    )
                }
            }
            Spacer(modifier = Modifier.height(6.dp))
            OutlinedButton(
                onClick = { viewModel.irParaPasso(4) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Pular escolha de unidade e ir para 4. Documentos →")
            }
        }

        items(state.unidadesFiltradas) { u ->
            val selecionada = state.unidadeSelecionada == u
            val distKm = state.distanciaParaUnidadeKm(u)
            Card(
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = if (selecionada) PurpleLight else Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(u.nome, fontWeight = FontWeight.Bold, fontSize = 14.5.sp, color = PurpleDeep)
                    val distLabel = if (distKm != null) " • %.1f km".format(distKm) else ""
                    Text("${u.tipo} • ${u.cidade.ifBlank { "Sede" }} / ${u.uf}$distLabel", fontSize = 12.sp, color = TealAccent, fontWeight = FontWeight.SemiBold)
                    if (u.endereco.isNotBlank()) {
                        Text(u.endereco, fontSize = 12.sp, color = TextDark, modifier = Modifier.padding(top = 4.dp))
                    }
                    if (u.telefone.isNotBlank()) {
                        Text("📞 ${u.telefone}", fontSize = 12.sp, color = TextMuted)
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Button(
                            onClick = { viewModel.selecionarUnidade(u) },
                            colors = ButtonDefaults.buttonColors(containerColor = TealAccent),
                            modifier = Modifier.weight(1f)
                        ) {
                            Text("✅ Selecionar", fontSize = 12.sp)
                        }
                        if (u.lat != 0.0 && u.lng != 0.0) {
                            OutlinedButton(onClick = { viewModel.focarUnidadeNoMapa(u) }) {
                                Text("🎯 Mapa", fontSize = 11.sp)
                            }
                        }
                        if (u.telefone.isNotBlank()) {
                            OutlinedButton(onClick = { discarTelefone(context, u.telefone) }) {
                                Icon(Icons.Default.Call, contentDescription = "Ligar", modifier = Modifier.size(16.dp))
                            }
                        }
                        OutlinedButton(onClick = { abrirMapa(context, u.lat, u.lng, "${u.nome} ${u.cidade} ${u.uf}") }) {
                            Icon(Icons.Default.Directions, contentDescription = "Rota", modifier = Modifier.size(16.dp))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Passo4DocumentosERelato(
    state: TriagemUiState,
    viewModel: TriagemViewModel
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text("Checklist de Documentos e Relato", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Text("Marque os documentos que você já separou:", fontSize = 13.sp, color = TextMuted)
            if (state.acaoSelecionada?.exigeComprovacaoRenda == false) {
                Spacer(modifier = Modifier.height(8.dp))
                Card(
                    shape = RoundedCornerShape(12.dp),
                    colors = CardDefaults.cardColors(containerColor = TealLight)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(
                            "✅ Denúncia não exige comprovação de renda nem CadÚnico",
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            color = TealAccent
                        )
                        Spacer(modifier = Modifier.height(3.dp))
                        Text(
                            "Para denunciar na Defensoria Pública, Ministério Público, Polícia ou Órgãos Ambientais, não é necessário comprovar baixa renda. A comprovação de renda só é pedida se você precisar mover ação judicial individual gratuita pela Defensoria.",
                            fontSize = 12.sp,
                            color = TextDark
                        )
                    }
                }
            }
        }

        items(state.checklistAtual) { doc ->
            val checked = doc in state.documentosMarcados
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.alternarDocumento(doc) },
                colors = CardDefaults.cardColors(containerColor = if (checked) TealLight else Color.White)
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Checkbox(checked = checked, onCheckedChange = { viewModel.alternarDocumento(doc) })
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(doc, fontSize = 13.sp, color = TextDark)
                }
            }
        }

        item {
            Spacer(modifier = Modifier.height(6.dp))
            Text("Rascunho opcional do seu relato:", fontWeight = FontWeight.Bold, color = PurpleDeep, fontSize = 14.sp)
            Text(
                "Escreva datas, fatos principais e pense também em possíveis soluções para agilizar o atendimento sem ignorar o que importar.",
                fontSize = 12.sp,
                color = TextMuted
            )
            Spacer(modifier = Modifier.height(6.dp))
            OutlinedTextField(
                value = state.relatoUsuario,
                onValueChange = { viewModel.atualizarRelato(it) },
                placeholder = { Text("Ex.: Em 10/11 ocorreu... Gostaria de solicitar...") },
                minLines = 4,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(12.dp))
            Button(
                onClick = { viewModel.irParaPasso(5) },
                colors = ButtonDefaults.buttonColors(containerColor = PurpleMain),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp),
                shape = RoundedCornerShape(12.dp)
            ) {
                Text("Avançar para 5. Ver Resultado Final →", fontWeight = FontWeight.Bold, fontSize = 15.sp)
            }
        }
    }
}

@Composable
private fun Passo5ResultadoFinal(state: TriagemUiState) {
    val context = LocalContext.current
    val resumo = state.montarResumoTexto()

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("Resultado Final — WhatsApp e PDF Seguro", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, color = PurpleDeep)
            Text(
                "Envie este resumo para você mesma(o) no WhatsApp ou gere o PDF Seguro 100% offline no aparelho.",
                fontSize = 13.sp,
                color = TextMuted
            )
        }

        item {
            Card(
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Text(
                    text = resumo,
                    fontSize = 12.5.sp,
                    color = TextDark,
                    lineHeight = 18.sp,
                    modifier = Modifier.padding(14.dp)
                )
            }
        }

        item {
            Button(
                onClick = {
                    runCatching {
                        PdfSeguroGenerator.gerarECompartilhar(context, resumo)
                    }.onFailure {
                        Toast.makeText(context, "Erro ao gerar PDF Seguro.", Toast.LENGTH_SHORT).show()
                    }
                },
                colors = ButtonDefaults.buttonColors(containerColor = TealAccent),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp),
                shape = RoundedCornerShape(12.dp)
            ) {
                Icon(Icons.Default.PictureAsPdf, contentDescription = null)
                Spacer(modifier = Modifier.width(8.dp))
                Text("Baixar / Compartilhar PDF Seguro", fontWeight = FontWeight.Bold, fontSize = 15.sp)
            }

            Spacer(modifier = Modifier.height(8.dp))
            Button(
                onClick = { enviarWhatsApp(context, resumo) },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF15803D)),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp),
                shape = RoundedCornerShape(12.dp)
            ) {
                Icon(Icons.Default.Share, contentDescription = null)
                Spacer(modifier = Modifier.width(8.dp))
                Text("Enviar Resultado no meu WhatsApp", fontWeight = FontWeight.Bold, fontSize = 15.sp)
            }
        }
    }
}
