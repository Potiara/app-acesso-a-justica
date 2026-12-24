package br.org.defensoraspopulares.acessoajustica.model

data class PerfilPublico(
    val id: String,
    val titulo: String,
    val icone: String,
    val descricao: String,
    val categoria: String, // "social" | "natureza"
    val redeProtecao: String,
    val prioridades: List<String>
)

data class TipoAcao(
    val id: String,
    val titulo: String,
    val area: String,
    val resumo: String,
    val esfera: String,
    val competencia: String,
    val baseLegal: String,
    val liminar: Boolean,
    val jusPostulandi: Boolean,
    val exigeComprovacaoRenda: Boolean = true,
    val publicos: List<String>,
    val documentos: List<String>
)

data class UnidadeAtendimento(
    val nome: String,
    val tipo: String,
    val uf: String,
    val cidade: String,
    val endereco: String,
    val telefone: String,
    val site: String,
    val lat: Double,
    val lng: Double
)

data class ObservatorioItem(
    val nome: String,
    val descricao: String,
    val url: String
)

data class ObservatoriosData(
    val ambientais: List<ObservatorioItem>,
    val satelites: List<ObservatorioItem>,
    val direitosHumanos: List<ObservatorioItem>
)

data class TelefonePublico(
    val numero: String,
    val titulo: String,
    val detalhe: String,
    val emergencia: Boolean
)

data class GuiaDireito(
    val numero: Int,
    val titulo: String,
    val resumo: String,
    val pontos: List<String>
)

data class OdsItem(
    val numero: Int,
    val titulo: String,
    val descricao: String
)
