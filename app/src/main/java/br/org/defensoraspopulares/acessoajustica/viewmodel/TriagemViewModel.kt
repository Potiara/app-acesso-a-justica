package br.org.defensoraspopulares.acessoajustica.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import br.org.defensoraspopulares.acessoajustica.data.AcessoJusticaRepository
import br.org.defensoraspopulares.acessoajustica.model.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import java.text.Normalizer
import kotlin.math.*

data class TriagemUiState(
    val abaPrincipal: Int = 0, // 0=Fluxo, 1=Direitos, 2=Observatórios, 3=Sobre
    val passoAtual: Int = 0,   // 0=Intro, 1..5=Passos
    val perfis: List<PerfilPublico> = emptyList(),
    val acoes: List<TipoAcao> = emptyList(),
    val unidades: List<UnidadeAtendimento> = emptyList(),
    val observatorios: ObservatoriosData = ObservatoriosData(emptyList(), emptyList(), emptyList()),
    val telefones: List<TelefonePublico> = emptyList(),
    val guiasDireitos: List<GuiaDireito> = emptyList(),
    val ods: List<OdsItem> = emptyList(),
    val perfilSelecionado: PerfilPublico? = null,
    val acaoSelecionada: TipoAcao? = null,
    val buscaAcao: String = "",
    val ufFiltro: String = "TODAS",
    val buscaUnidade: String = "",
    val unidadeSelecionada: UnidadeAtendimento? = null,
    val unidadeFocadaNoMapa: UnidadeAtendimento? = null,
    val mapaVisivel: Boolean = true,
    val userLat: Double? = null,
    val userLng: Double? = null,
    val eventoLat: Double? = null,
    val eventoLng: Double? = null,
    val documentosMarcados: Set<String> = emptySet(),
    val relatoUsuario: String = ""
) {
    val ufsDisponiveis: List<String>
        get() = listOf("TODAS") + unidades.map { it.uf }.filter { it.length == 2 }.distinct().sorted()

    val acoesFiltradas: List<TipoAcao>
        get() {
            val perfil = perfilSelecionado
            val termo = normalizar(buscaAcao)
            val base = acoes.filter { a ->
                if (termo.isBlank()) true
                else normalizar("${a.titulo} ${a.area} ${a.resumo} ${a.baseLegal}").contains(termo)
            }
            if (perfil == null) return base
            val prioIndex = perfil.prioridades.withIndex().associate { it.value to it.index }
            return base.sortedWith(
                compareBy<TipoAcao>(
                    { prioIndex[it.id] ?: if (it.publicos.contains(perfil.id)) 100 else 500 },
                    { it.titulo }
                )
            )
        }

    val unidadesFiltradas: List<UnidadeAtendimento>
        get() {
            val ehAmbiental = perfilSelecionado?.categoria == "natureza"
            val termo = normalizar(buscaUnidade)
            val filtradas = unidades.filter { u ->
                val passaTipo = ehAmbiental || !u.tipo.contains("Ambiental", ignoreCase = true)
                val passaUf = ufFiltro == "TODAS" || u.uf.equals(ufFiltro, ignoreCase = true)
                val passaTexto = termo.isBlank() ||
                    normalizar("${u.nome} ${u.cidade} ${u.uf} ${u.tipo} ${u.endereco}").contains(termo)
                passaTipo && passaUf && passaTexto
            }
            val refLat = eventoLat ?: userLat
            val refLng = eventoLng ?: userLng
            val ordenadas = if (refLat != null && refLng != null) {
                filtradas.sortedBy { u ->
                    if (u.lat == 0.0 && u.lng == 0.0) Double.MAX_VALUE
                    else distanciaKm(refLat, refLng, u.lat, u.lng)
                }
            } else {
                filtradas
            }
            return ordenadas.take(60)
        }

    fun distanciaParaUnidadeKm(u: UnidadeAtendimento): Double? {
        val refLat = eventoLat ?: userLat ?: return null
        val refLng = eventoLng ?: userLng ?: return null
        if (u.lat == 0.0 && u.lng == 0.0) return null
        return distanciaKm(refLat, refLng, u.lat, u.lng)
    }

    val checklistAtual: List<String>
        get() {
            val base = acaoSelecionada?.documentos.orEmpty()
            val exigeRenda = acaoSelecionada?.exigeComprovacaoRenda ?: true
            val padrao = buildList {
                add("Documento de identidade com foto (RG, CNH ou CTPS) e CPF")
                add("Comprovante de residência atualizado (ou declaração de residência)")
                if (exigeRenda) {
                    add("Para mover ação judicial individual gratuita na Defensoria: comprovante de renda ou Folha Resumo do CadÚnico (não exigido para fazer denúncias)")
                }
                add("Provas dos fatos (fotos, vídeos, boletins, laudos, protocolos ou mensagens)")
            }
            return (base + padrao).distinct()
        }

    fun montarResumoTexto(): String {
        val sb = StringBuilder()
        sb.appendLine("⚖️ MEU RESUMO PARA ATENDIMENTO — ACESSO À JUSTIÇA")
        sb.appendLine("Atendimento 100% Gratuito (CF/88 art. 5º, LXXIV e art. 134 • Disque 129)")
        sb.appendLine()
        perfilSelecionado?.let {
            sb.appendLine("1. DESTINATÁRIO / PERFIL: ${it.icone} ${it.titulo}")
            if (it.redeProtecao.isNotBlank()) sb.appendLine("   Rede de Apoio: ${it.redeProtecao}")
        }
        acaoSelecionada?.let {
            sb.appendLine("2. TIPO DE AÇÃO: ${it.titulo}")
            if (it.esfera.isNotBlank()) sb.appendLine("   Órgão Indicado: ${it.esfera}")
            if (it.competencia.isNotBlank()) sb.appendLine("   Competência: ${it.competencia}")
            if (it.baseLegal.isNotBlank()) sb.appendLine("   Base Legal: ${it.baseLegal}")
        }
        unidadeSelecionada?.let {
            sb.appendLine()
            sb.appendLine("3. UNIDADE SELECIONADA:")
            sb.appendLine("   ${it.nome} (${it.tipo})")
            if (it.cidade.isNotBlank()) sb.appendLine("   Cidade/UF: ${it.cidade} - ${it.uf}")
            if (it.endereco.isNotBlank()) sb.appendLine("   Endereço: ${it.endereco}")
            if (it.telefone.isNotBlank()) sb.appendLine("   Telefone: ${it.telefone}")
            if (it.site.isNotBlank()) sb.appendLine("   Site: ${it.site}")
        }
        if (eventoLat != null && eventoLng != null) {
            sb.appendLine()
            sb.appendLine("   LOCAL DO EVENTO AMBIENTAL (GPS): %.5f, %.5f".format(eventoLat, eventoLng))
        }
        sb.appendLine()
        sb.appendLine("4. CHECKLIST DE DOCUMENTOS (${documentosMarcados.size}/${checklistAtual.size} prontos):")
        if (acaoSelecionada?.exigeComprovacaoRenda == false) {
            sb.appendLine("   [SEM EXIGÊNCIA DE RENDA] Para denunciar na Defensoria, MP, Polícia ou Órgãos Ambientais, NÃO é necessário comprovar baixa renda nem apresentar CadÚnico.")
        }
        checklistAtual.forEach { doc ->
            val mark = if (doc in documentosMarcados) "[JÁ TENHO]" else "[PROVIDENCIAR]"
            sb.appendLine("   $mark $doc")
        }
        sb.appendLine()
        sb.appendLine("5. RASCUNHO DO RELATO:")
        sb.appendLine(
            relatoUsuario.trim().ifBlank {
                "(Espaço reservado para anotar datas, fatos principais, nomes e dúvidas antes do atendimento.)"
            }
        )
        sb.appendLine()
        sb.appendLine("Nota: Priorize sempre a Defensoria Pública gratuita (Disque 129) quando disponível.")
        return sb.toString()
    }

    companion object {
        fun normalizar(s: String): String =
            Normalizer.normalize(s.lowercase(), Normalizer.Form.NFD)
                .replace(Regex("\\p{InCombiningDiacriticalMarks}+"), "")

        fun distanciaKm(lat1: Double, lng1: Double, lat2: Double, lng2: Double): Double {
            val r = 6371.0
            val dLat = Math.toRadians(lat2 - lat1)
            val dLng = Math.toRadians(lng2 - lng1)
            val a = sin(dLat / 2).pow(2) +
                cos(Math.toRadians(lat1)) * cos(Math.toRadians(lat2)) * sin(dLng / 2).pow(2)
            return 2 * r * atan2(sqrt(a), sqrt(1 - a))
        }
    }
}

class TriagemViewModel(application: Application) : AndroidViewModel(application) {
    private val repo = AcessoJusticaRepository(application.applicationContext)

    private val _uiState = MutableStateFlow(
        TriagemUiState(
            perfis = repo.carregarPerfis(),
            acoes = repo.carregarAcoes(),
            unidades = repo.carregarUnidades(),
            observatorios = repo.carregarObservatorios(),
            telefones = repo.carregarTelefones(),
            guiasDireitos = repo.carregarGuiasDireitos(),
            ods = repo.carregarOds()
        )
    )
    val uiState: StateFlow<TriagemUiState> = _uiState.asStateFlow()

    fun selecionarAba(aba: Int) {
        _uiState.update { it.copy(abaPrincipal = aba) }
    }

    fun irParaPasso(passo: Int) {
        _uiState.update { it.copy(abaPrincipal = 0, passoAtual = passo.coerceIn(0, 5)) }
    }

    fun voltarPasso(): Boolean {
        val atual = _uiState.value
        if (atual.abaPrincipal != 0) {
            _uiState.update { it.copy(abaPrincipal = 0) }
            return true
        }
        if (atual.passoAtual > 0) {
            _uiState.update { it.copy(passoAtual = it.passoAtual - 1) }
            return true
        }
        return false
    }

    fun selecionarPerfil(perfil: PerfilPublico) {
        _uiState.update {
            it.copy(
                perfilSelecionado = perfil,
                acaoSelecionada = null,
                buscaAcao = "",
                passoAtual = 2
            )
        }
    }

    fun atualizarBuscaAcao(texto: String) {
        _uiState.update { it.copy(buscaAcao = texto) }
    }

    fun selecionarAcao(acao: TipoAcao) {
        _uiState.update { it.copy(acaoSelecionada = acao, passoAtual = 3) }
    }

    fun atualizarUfFiltro(uf: String) {
        _uiState.update { it.copy(ufFiltro = uf, unidadeFocadaNoMapa = null) }
    }

    fun atualizarBuscaUnidade(texto: String) {
        _uiState.update { it.copy(buscaUnidade = texto, unidadeFocadaNoMapa = null) }
    }

    fun focarUnidadeNoMapa(unidade: UnidadeAtendimento?) {
        _uiState.update { it.copy(unidadeFocadaNoMapa = unidade, mapaVisivel = true) }
    }

    fun alternarMapaVisivel() {
        _uiState.update { it.copy(mapaVisivel = !it.mapaVisivel) }
    }

    fun definirLocalizacaoUsuario(lat: Double, lng: Double) {
        _uiState.update { it.copy(userLat = lat, userLng = lng, unidadeFocadaNoMapa = null) }
    }

    fun definirLocalEventoAmbiental(lat: Double, lng: Double) {
        _uiState.update { it.copy(eventoLat = lat, eventoLng = lng, unidadeFocadaNoMapa = null) }
    }

    fun limparLocalEventoAmbiental() {
        _uiState.update { it.copy(eventoLat = null, eventoLng = null) }
    }

    fun selecionarUnidade(unidade: UnidadeAtendimento) {
        _uiState.update { it.copy(unidadeSelecionada = unidade, unidadeFocadaNoMapa = unidade, passoAtual = 4) }
    }

    fun alternarDocumento(doc: String) {
        _uiState.update { st ->
            val novo = st.documentosMarcados.toMutableSet()
            if (!novo.add(doc)) novo.remove(doc)
            st.copy(documentosMarcados = novo)
        }
    }

    fun atualizarRelato(texto: String) {
        _uiState.update { it.copy(relatoUsuario = texto) }
    }

    fun limparRastros() {
        _uiState.update {
            it.copy(
                abaPrincipal = 0,
                passoAtual = 0,
                perfilSelecionado = null,
                acaoSelecionada = null,
                buscaAcao = "",
                ufFiltro = "TODAS",
                buscaUnidade = "",
                unidadeSelecionada = null,
                unidadeFocadaNoMapa = null,
                userLat = null,
                userLng = null,
                eventoLat = null,
                eventoLng = null,
                documentosMarcados = emptySet(),
                relatoUsuario = ""
            )
        }
    }
}
