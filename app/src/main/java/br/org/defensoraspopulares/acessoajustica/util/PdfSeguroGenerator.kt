package br.org.defensoraspopulares.acessoajustica.util

import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import androidx.core.content.FileProvider
import java.io.File
import java.io.FileOutputStream

/**
 * Gerador de PDF Seguro 100% nativo em Kotlin (android.graphics.pdf.PdfDocument):
 * - Gerado integralmente no aparelho (zero servidor externo)
 * - Zero metadados rastreáveis de autor/URL/dispositivo
 * - Nome neutro (documento-resumo.pdf) salvo em cache privado e compartilhado via FileProvider
 *   sem exigir permissão de armazenamento amplo.
 */
object PdfSeguroGenerator {

    private const val PAGE_WIDTH = 595   // A4 em pontos
    private const val PAGE_HEIGHT = 842
    private const val MARGIN_X = 44f
    private const val MARGIN_TOP = 52f
    private const val MARGIN_BOTTOM = 52f
    private const val MAX_TEXT_WIDTH = PAGE_WIDTH - 88f

    fun gerarECompartilhar(context: Context, resumoTexto: String): File {
        val pdf = PdfDocument()
        var pageNumber = 1
        var pageInfo = PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create()
        var page = pdf.startPage(pageInfo)
        var canvas = page.canvas

        val titlePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.parseColor("#3B0764")
            textSize = 15f
            typeface = Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD)
        }
        val subtitlePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.parseColor("#0F766E")
            textSize = 9.5f
            typeface = Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD)
        }
        val bodyPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.parseColor("#1E293B")
            textSize = 10.5f
            typeface = Typeface.create(Typeface.SANS_SERIF, Typeface.NORMAL)
        }
        val linePaint = Paint().apply {
            color = Color.parseColor("#7E22CE")
            strokeWidth = 1.5f
        }

        // Cabeçalho institucional limpo
        var y = MARGIN_TOP
        canvas.drawText("Resumo para Atendimento — Acesso à Justiça", MARGIN_X, y, titlePaint)
        y += 16f
        canvas.drawText(
            "Protótipo Acadêmico/Comunitário • Curso Defensoras Populares • Disque 129 (Gratuito)",
            MARGIN_X,
            y,
            subtitlePaint
        )
        y += 10f
        canvas.drawLine(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y, linePaint)
        y += 20f

        val paragrafos = resumoTexto.lines()
        for (paragrafo in paragrafos) {
            val limpo = sanitizarTexto(paragrafo)
            val wrapped = quebrarLinha(limpo, bodyPaint, MAX_TEXT_WIDTH)
            for (linha in wrapped) {
                if (y > PAGE_HEIGHT - MARGIN_BOTTOM) {
                    pdf.finishPage(page)
                    pageNumber++
                    pageInfo = PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create()
                    page = pdf.startPage(pageInfo)
                    canvas = page.canvas
                    y = MARGIN_TOP
                }
                canvas.drawText(linha, MARGIN_X, y, bodyPaint)
                y += 15f
            }
        }

        pdf.finishPage(page)

        val pdfDir = File(context.cacheDir, "pdfs").apply { mkdirs() }
        val outFile = File(pdfDir, "documento-resumo.pdf")
        FileOutputStream(outFile).use { fos ->
            pdf.writeTo(fos)
        }
        pdf.close()

        val uri = FileProvider.getUriForFile(
            context,
            "${context.packageName}.fileprovider",
            outFile
        )
        val shareIntent = Intent(Intent.ACTION_SEND).apply {
            type = "application/pdf"
            putExtra(Intent.EXTRA_STREAM, uri)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        context.startActivity(Intent.createChooser(shareIntent, "Salvar ou compartilhar PDF Seguro"))
        return outFile
    }

    private fun sanitizarTexto(texto: String): String =
        texto.replace(Regex("[^\\u0020-\\u00FF]"), "").trimEnd()

    private fun quebrarLinha(texto: String, paint: Paint, maxWidth: Float): List<String> {
        if (texto.isBlank()) return listOf("")
        val palavras = texto.split(" ")
        val linhas = mutableListOf<String>()
        var atual = StringBuilder()
        for (palavra in palavras) {
            val candidato = if (atual.isEmpty()) palavra else "$atual $palavra"
            if (paint.measureText(candidato) <= maxWidth) {
                atual = StringBuilder(candidato)
            } else {
                if (atual.isNotEmpty()) linhas.add(atual.toString())
                atual = StringBuilder(palavra)
            }
        }
        if (atual.isNotEmpty()) linhas.add(atual.toString())
        return linhas
    }
}
