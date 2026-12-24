package br.org.defensoraspopulares.acessoajustica.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// Paleta oficial Defensoras Populares + acentos institucionais
val PurpleDeep = Color(0xFF3B0764)
val PurpleMain = Color(0xFF7E22CE)
val PurpleLight = Color(0xFFF5F3FF)
val YellowHighlight = Color(0xFFFDE047)
val TealAccent = Color(0xFF0F766E)
val TealLight = Color(0xFFF0FDFA)
val BlueAccent = Color(0xFF1D4ED8)
val DangerRed = Color(0xFFB91C1C)
val WarmWhite = Color(0xFFFCFAFF)
val TextDark = Color(0xFF1E293B)
val TextMuted = Color(0xFF64748B)

private val AppColorScheme = lightColorScheme(
    primary = PurpleMain,
    onPrimary = Color.White,
    primaryContainer = PurpleLight,
    onPrimaryContainer = PurpleDeep,
    secondary = TealAccent,
    onSecondary = Color.White,
    secondaryContainer = TealLight,
    onSecondaryContainer = TealAccent,
    tertiary = YellowHighlight,
    onTertiary = PurpleDeep,
    background = WarmWhite,
    onBackground = TextDark,
    surface = Color.White,
    onSurface = TextDark,
    surfaceVariant = PurpleLight,
    onSurfaceVariant = TextMuted
)

@Composable
fun AcessoAJusticaTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AppColorScheme,
        content = content
    )
}
