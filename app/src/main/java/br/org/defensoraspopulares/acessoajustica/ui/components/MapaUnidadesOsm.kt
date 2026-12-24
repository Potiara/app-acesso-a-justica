package br.org.defensoraspopulares.acessoajustica.ui.components

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.drawable.BitmapDrawable
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import br.org.defensoraspopulares.acessoajustica.model.UnidadeAtendimento
import org.osmdroid.config.Configuration
import org.osmdroid.events.MapEventsReceiver
import org.osmdroid.tileprovider.tilesource.TileSourceFactory
import org.osmdroid.util.BoundingBox
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.overlay.MapEventsOverlay
import org.osmdroid.views.overlay.Marker
import java.io.File

private fun criarPinDrawable(context: Context, corHex: String, tamanhoPx: Int = 34): BitmapDrawable {
    val bmp = Bitmap.createBitmap(tamanhoPx, tamanhoPx, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bmp)
    val cx = tamanhoPx / 2f
    val cy = tamanhoPx / 2f
    val r = tamanhoPx / 2f - 3f

    val borda = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.WHITE
        style = Paint.Style.FILL
    }
    val preenchimento = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.parseColor(corHex)
        style = Paint.Style.FILL
    }
    val centro = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.WHITE
        style = Paint.Style.FILL
    }
    canvas.drawCircle(cx, cy, r + 2f, borda)
    canvas.drawCircle(cx, cy, r - 1f, preenchimento)
    canvas.drawCircle(cx, cy, r * 0.30f, centro)
    return BitmapDrawable(context.resources, bmp)
}

@Composable
fun MapaUnidadesOsm(
    unidades: List<UnidadeAtendimento>,
    unidadeFocada: UnidadeAtendimento?,
    userLat: Double?,
    userLng: Double?,
    eventoLat: Double?,
    eventoLng: Double?,
    permitirMarcarEvento: Boolean,
    altura: Dp = 280.dp,
    onSelecionarNoMapa: (UnidadeAtendimento) -> Unit,
    onMarcarEventoAmbiental: (Double, Double) -> Unit
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current

    // Configura osmdroid usando cache privado do app (zero permissão de armazenamento)
    remember {
        val cfg = Configuration.getInstance()
        cfg.userAgentValue = context.packageName
        val baseDir = File(context.cacheDir, "osmdroid").apply { mkdirs() }
        cfg.osmdroidBasePath = baseDir
        cfg.osmdroidTileCache = File(baseDir, "tiles").apply { mkdirs() }
        true
    }

    val pinDefensoria = remember { criarPinDrawable(context, "#7E22CE") }
    val pinMp = remember { criarPinDrawable(context, "#1D4ED8") }
    val pinAmbiental = remember { criarPinDrawable(context, "#0F766E") }
    val pinFocado = remember { criarPinDrawable(context, "#3B0764", 44) }
    val pinUsuario = remember { criarPinDrawable(context, "#CA8A04", 38) }
    val pinEvento = remember { criarPinDrawable(context, "#B91C1C", 42) }

    val mapView = remember {
        MapView(context).apply {
            setTileSource(TileSourceFactory.MAPNIK)
            setMultiTouchControls(true)
            controller.setZoom(4.5)
            controller.setCenter(GeoPoint(-14.235, -51.925)) // Centro do Brasil
        }
    }

    DisposableEffect(lifecycleOwner, mapView) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_RESUME -> mapView.onResume()
                Lifecycle.Event.ON_PAUSE -> mapView.onPause()
                else -> Unit
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose {
            lifecycleOwner.lifecycle.removeObserver(observer)
            mapView.onDetach()
        }
    }

    AndroidView(
        modifier = Modifier
            .fillMaxWidth()
            .height(altura)
            .clip(RoundedCornerShape(14.dp)),
        factory = { mapView },
        update = { mv ->
            mv.overlays.clear()

            // Toque longo para marcar Local do Evento Ambiental (quando aplicável)
            if (permitirMarcarEvento) {
                mv.overlays.add(
                    MapEventsOverlay(object : MapEventsReceiver {
                        override fun singleTapConfirmedHelper(p: GeoPoint?): Boolean = false
                        override fun longPressHelper(p: GeoPoint?): Boolean {
                            if (p != null) {
                                onMarcarEventoAmbiental(p.latitude, p.longitude)
                                return true
                            }
                            return false
                        }
                    })
                )
            }

            // Marcadores das unidades filtradas com coordenadas válidas
            val validas = unidades.filter { it.lat != 0.0 && it.lng != 0.0 }
            for (u in validas) {
                val m = Marker(mv).apply {
                    position = GeoPoint(u.lat, u.lng)
                    title = u.nome
                    snippet = "${u.tipo} • ${u.cidade}/${u.uf}"
                    setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                    icon = when {
                        unidadeFocada == u -> pinFocado
                        u.tipo.contains("Ambiental", ignoreCase = true) -> pinAmbiental
                        u.tipo.contains("Ministério Público", ignoreCase = true) -> pinMp
                        else -> pinDefensoria
                    }
                    setOnMarkerClickListener { _, _ ->
                        onSelecionarNoMapa(u)
                        true
                    }
                }
                mv.overlays.add(m)
            }

            // Pino da localização opcional do usuário
            if (userLat != null && userLng != null) {
                mv.overlays.add(
                    Marker(mv).apply {
                        position = GeoPoint(userLat, userLng)
                        title = "Sua localização aproximada (GPS)"
                        setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                        icon = pinUsuario
                    }
                )
            }

            // Pino separado do Local do Evento Ambiental
            if (eventoLat != null && eventoLng != null) {
                mv.overlays.add(
                    Marker(mv).apply {
                        position = GeoPoint(eventoLat, eventoLng)
                        title = "Local do Evento Ambiental"
                        setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                        icon = pinEvento
                    }
                )
            }

            // Enquadramento inteligente
            when {
                unidadeFocada != null && unidadeFocada.lat != 0.0 && unidadeFocada.lng != 0.0 -> {
                    mv.controller.animateTo(GeoPoint(unidadeFocada.lat, unidadeFocada.lng))
                    mv.controller.setZoom(14.0)
                }
                eventoLat != null && eventoLng != null -> {
                    mv.controller.animateTo(GeoPoint(eventoLat, eventoLng))
                    mv.controller.setZoom(12.0)
                }
                userLat != null && userLng != null -> {
                    mv.controller.animateTo(GeoPoint(userLat, userLng))
                    mv.controller.setZoom(11.0)
                }
                validas.size == 1 -> {
                    mv.controller.setCenter(GeoPoint(validas[0].lat, validas[0].lng))
                    mv.controller.setZoom(13.0)
                }
                validas.size in 2..80 -> {
                    val north = validas.maxOf { it.lat }
                    val south = validas.minOf { it.lat }
                    val east = validas.maxOf { it.lng }
                    val west = validas.minOf { it.lng }
                    if (north > south && east > west) {
                        mv.post {
                            runCatching {
                                mv.zoomToBoundingBox(BoundingBox(north + 0.25, east + 0.25, south - 0.25, west - 0.25), true)
                            }
                        }
                    }
                }
            }

            mv.invalidate()
        }
    )
}
