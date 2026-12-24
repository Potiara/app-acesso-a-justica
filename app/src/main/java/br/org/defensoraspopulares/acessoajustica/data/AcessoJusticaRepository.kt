package br.org.defensoraspopulares.acessoajustica.data

import android.content.Context
import br.org.defensoraspopulares.acessoajustica.model.*
import org.json.JSONArray
import org.json.JSONObject

class AcessoJusticaRepository(private val context: Context) {

    fun carregarPerfis(): List<PerfilPublico> {
        val raw = lerAsset("perfis.json")
        val arr = JSONArray(raw)
        return List(arr.length()) { i ->
            val o = arr.getJSONObject(i)
            PerfilPublico(
                id = o.optString("id"),
                titulo = o.optString("titulo"),
                icone = o.optString("icone", "⚖️"),
                descricao = o.optString("descricao"),
                categoria = o.optString("categoria", "social"),
                redeProtecao = o.optString("redeProtecao"),
                prioridades = o.optJSONArray("prioridades").toStringList()
            )
        }
    }

    fun carregarAcoes(): List<TipoAcao> {
        val raw = lerAsset("acoes.json")
        val arr = JSONArray(raw)
        return List(arr.length()) { i ->
            val o = arr.getJSONObject(i)
            TipoAcao(
                id = o.optString("id"),
                titulo = o.optString("titulo"),
                area = o.optString("area"),
                resumo = o.optString("resumo"),
                esfera = o.optString("esfera"),
                competencia = o.optString("competencia"),
                baseLegal = o.optString("baseLegal"),
                liminar = o.optBoolean("liminar", false),
                jusPostulandi = o.optBoolean("jusPostulandi", false),
                exigeComprovacaoRenda = o.optBoolean("exigeComprovacaoRenda", true),
                publicos = o.optJSONArray("publicos").toStringList(),
                documentos = o.optJSONArray("documentos").toStringList()
            )
        }
    }

    fun carregarUnidades(): List<UnidadeAtendimento> {
        val raw = lerAsset("unidades.json")
        val arr = JSONArray(raw)
        return List(arr.length()) { i ->
            val o = arr.getJSONObject(i)
            UnidadeAtendimento(
                nome = o.optString("nome"),
                tipo = o.optString("tipo"),
                uf = o.optString("uf"),
                cidade = o.optString("cidade"),
                endereco = o.optString("endereco"),
                telefone = o.optString("telefone"),
                site = o.optString("site"),
                lat = o.optDouble("lat", 0.0),
                lng = o.optDouble("lng", 0.0)
            )
        }
    }

    fun carregarObservatorios(): ObservatoriosData {
        val o = JSONObject(lerAsset("observatorios.json"))
        fun parseList(key: String): List<ObservatorioItem> {
            val arr = o.optJSONArray(key) ?: return emptyList()
            return List(arr.length()) { i ->
                val item = arr.getJSONObject(i)
                ObservatorioItem(
                    nome = item.optString("nome"),
                    descricao = item.optString("descricao"),
                    url = item.optString("url")
                )
            }
        }
        return ObservatoriosData(
            ambientais = parseList("ambientais"),
            satelites = parseList("satelites"),
            direitosHumanos = parseList("direitosHumanos")
        )
    }

    fun carregarTelefones(): List<TelefonePublico> = listOf(
        // 15 números gratuitos de Emergência e Segurança Pública
        TelefonePublico("180", "Central de Atendimento à Mulher", "Denúncias e apoio contra violência (24h, gratuito)", true),
        TelefonePublico("190", "Polícia Militar", "Emergências policiais e flagrantes (24h, gratuito)", true),
        TelefonePublico("192", "SAMU", "Atendimento médico de urgência (24h, gratuito)", true),
        TelefonePublico("193", "Corpo de Bombeiros", "Incêndios, resgates e salvamentos (24h, gratuito)", true),
        TelefonePublico("197", "Polícia Civil", "Investigação e denúncias criminais (gratuito)", true),
        TelefonePublico("188", "CVV — Valorização da Vida", "Apoio emocional e prevenção ao suicídio (24h, gratuito)", true),
        TelefonePublico("100", "Disque Direitos Humanos", "Violações contra crianças, idosos, PcD e grupos vulneráveis (gratuito)", true),
        TelefonePublico("181", "Disque-Denúncia", "Denúncias anônimas de crimes (gratuito)", true),
        TelefonePublico("199", "Defesa Civil", "Desastres, enchentes e deslizamentos (gratuito)", true),
        TelefonePublico("153", "Guarda Municipal", "Segurança pública municipal (gratuito)", true),
        TelefonePublico("191", "Polícia Rodoviária Federal (PRF)", "Emergências em rodovias federais (gratuito)", true),
        TelefonePublico("194", "Polícia Federal", "Crimes federais e ambientais em áreas da União (gratuito)", true),
        TelefonePublico("198", "Polícia Rodoviária Estadual", "Emergências em rodovias estaduais (gratuito)", true),
        TelefonePublico("185", "Marinha do Brasil", "Emergências marítimas e fluviais (gratuito)", true),
        TelefonePublico("128", "Emergência no Mercosul", "Serviços de emergência em fronteiras (gratuito)", true),
        // Principais números de Utilidade Pública
        TelefonePublico("129", "Defensoria Pública (Disque 129)", "Canal gratuito para orientações iniciais, agendamentos e endereços (atende em diversos estados: AL, AM, BA, CE, DF, ES, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RS, SC, SE, SP, TO em horários específicos)", false),
        TelefonePublico("127", "Ministério Público", "Denúncias e atendimento ao cidadão", false),
        TelefonePublico("152", "IBAMA (Linha Verde)", "Denúncias ambientais federais", false),
        TelefonePublico("135", "Previdência Social (INSS)", "Benefícios, BPC/LOAS e aposentadorias", false),
        TelefonePublico("136", "Disque Saúde (SUS)", "Informações e ouvidoria do SUS", false),
        TelefonePublico("151", "Procon", "Defesa do consumidor", false),
        TelefonePublico("156", "Serviço Municipal", "Atendimento das prefeituras (poda urbana, ruído, lixo)", false),
        TelefonePublico("158", "Trabalho e Emprego", "Superintendências Regionais do Trabalho", false),
        TelefonePublico("162", "Ouvidorias Públicas", "Reclamações e denúncias em órgãos públicos", false),
        TelefonePublico("142", "Central de Intermediação (PcD)", "Acessibilidade para pessoas com deficiência auditiva ou de fala", false)
    )

    fun carregarGuiasDireitos(): List<GuiaDireito> = listOf(
        GuiaDireito(
            1,
            "Rede de Proteção Social (CRAS, CREAS e Casa da Mulher Brasileira)",
            "Atendimento socioassistencial gratuito que caminha junto com a Defensoria Pública.",
            listOf(
                "CRAS: porta de entrada para CadÚnico, Bolsa Família, BPC/LOAS e apoio familiar.",
                "CREAS / Centro POP: acolhimento em situações de violência, violação de direitos ou situação de rua.",
                "Casa da Mulher Brasileira: acolhimento integrado para mulheres cis, trans e travestis (psicossocial, delegacia, Defensoria e abrigo)."
            )
        ),
        GuiaDireito(
            2,
            "Juizados Especiais (Pequenas Causas)",
            "Quando é válido procurar o JEC, JEF ou JEFP para causas simples e rápidas.",
            listOf(
                "JEC (Estadual): até 20 salários mínimos sem advogado; de 20 a 40 com advogado ou Defensoria.",
                "JEF (Federal — INSS/Caixa): até 60 salários mínimos.",
                "JEFP (Fazenda Pública — Município/Estado): até 60 salários mínimos.",
                "Priorize sempre a Defensoria Pública gratuita (Disque 129) antes de agir sozinha(o)."
            )
        ),
        GuiaDireito(
            3,
            "Situações em que a lei permite postular sem advogado",
            "Exceções legais previstas para causas específicas e urgentes.",
            listOf(
                "Juizado Especial Cível até 20 salários mínimos (1º grau).",
                "Juizado Especial Federal (causas previdenciárias/assistenciais simples).",
                "Justiça do Trabalho (CLT art. 791, em 1º e 2º graus) e Habeas Corpus."
            )
        ),
        GuiaDireito(
            4,
            "Jus Postulandi, Sistemas Digitais (PJe, eproc, e-SAJ, PROJUDI) e Riscos",
            "Alternativa complementar apenas em causas simples — conheça os riscos reais.",
            listOf(
                "A Defensoria Pública gratuita deve ser sempre a primeira escolha quando disponível.",
                "Riscos de atuar sem defesa técnica: indeferimento da petição inicial, perda de prazos processuais e derrota definitiva (coisa julgada).",
                "Certificado digital (ICP-Brasil): cada tribunal define se exige e-CPF ou cadastro presencial para peticionar no PJe, eproc, e-SAJ ou PROJUDI."
            )
        ),
        GuiaDireito(
            5,
            "Limite de Renda Familiar: DPE × DPU, Comarcas sem Sede e CadÚnico",
            "Como funciona a gratuidade integral na Defensoria Pública.",
            listOf(
                "DPU (União — INSS, SUS federal, indígenas, quilombolas): referência de renda familiar mensal de até R$ 2.000 (com deduções por dependentes e saúde).",
                "DPEs (Estados/DF): geralmente até 3 salários mínimos (varia por estado; casos de violência doméstica e urgências podem ter atendimento imediato).",
                "CadÚnico: levar a Folha Resumo agiliza a comprovação de hipossuficiência ao mover ação judicial individual na Defensoria.",
                "Denúncias não exigem comprovação de renda: para denunciar na Defensoria, MP, Polícia ou Órgãos Ambientais, NÃO é necessário comprovar baixa renda nem apresentar CadÚnico.",
                "Comarca sem prédio da Defensoria: atendimento remoto estadual ou advogado dativo via convênio OAB/Estado."
            )
        ),
        GuiaDireito(
            6,
            "Litigância de Má-Fé: Uso Responsável do Acesso à Justiça",
            "A gratuidade exige boa-fé e fatos verdadeiros (CPC arts. 80, 81 e 98 §4º).",
            listOf(
                "Alterar a verdade dos fatos ou usar o processo para prejudicar alguém gera multa de 1% a 10% sobre o valor da causa.",
                "A Justiça Gratuita NÃO isenta o pagamento de multas por litigância de má-fé (CPC art. 98, §4º)."
            )
        ),
        GuiaDireito(
            7,
            "Mediação e Conciliação Gratuita nos Tribunais (CEJUSCs)",
            "Solução consensual gratuita antes ou durante o processo.",
            listOf(
                "Os CEJUSCs (Centros Judiciários de Solução de Conflitos) oferecem mediação gratuita em família, vizinhança, dívidas e consumo.",
                "O acordo homologado por juiz tem força de sentença judicial."
            )
        )
    )

    fun carregarOds(): List<OdsItem> = listOf(
        OdsItem(5, "Igualdade de Gênero", "Proteção interseccional a mulheres cis, trans e travestis."),
        OdsItem(6, "Água Potável e Saneamento", "Tutela de rios, nascentes, aquíferos e combate a efluentes irregulares."),
        OdsItem(10, "Redução das Desigualdades", "Inclusão de povos indígenas, quilombolas, catadores e grupos excluídos."),
        OdsItem(13, "Ação Contra a Mudança Global do Clima", "Enfrentamento a queimadas, emissões e litigância climática."),
        OdsItem(14, "Vida na Água", "Defesa de oceanos, manguezais, pesca sustentável e combate à poluição marinha."),
        OdsItem(15, "Vida Terrestre", "Proteção de florestas, biomas, solo, fauna silvestre e corredores ecológicos."),
        OdsItem(16, "Paz, Justiça e Instituições Eficazes", "Núcleo central: democratização do acesso à justiça e transparência.")
    )

    private fun lerAsset(nome: String): String =
        context.assets.open(nome).bufferedReader(Charsets.UTF_8).use { it.readText() }

    private fun JSONArray?.toStringList(): List<String> {
        if (this == null) return emptyList()
        return List(length()) { optString(it) }.filter { it.isNotBlank() }
    }
}
