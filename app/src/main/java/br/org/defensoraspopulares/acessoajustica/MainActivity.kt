package br.org.defensoraspopulares.acessoajustica

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Balance
import androidx.compose.material.icons.filled.Explore
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Public
import androidx.compose.material3.*
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import br.org.defensoraspopulares.acessoajustica.ui.components.TopUtilityBar
import br.org.defensoraspopulares.acessoajustica.ui.screens.DireitosScreen
import br.org.defensoraspopulares.acessoajustica.ui.screens.FluxoGuiadoScreen
import br.org.defensoraspopulares.acessoajustica.ui.screens.ObservatoriosScreen
import br.org.defensoraspopulares.acessoajustica.ui.screens.SobreScreen
import br.org.defensoraspopulares.acessoajustica.ui.theme.AcessoAJusticaTheme
import br.org.defensoraspopulares.acessoajustica.viewmodel.TriagemViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            AcessoAJusticaTheme {
                val vm: TriagemViewModel = viewModel()
                val state by vm.uiState.collectAsState()

                BackHandler(enabled = state.abaPrincipal != 0 || state.passoAtual > 0) {
                    vm.voltarPasso()
                }

                Scaffold(
                    topBar = {
                        TopUtilityBar(
                            telefones = state.telefones,
                            onLimparRastros = { vm.limparRastros() },
                            onSairRapido = {
                                vm.limparRastros()
                                finishAndRemoveTask()
                            }
                        )
                    },
                    bottomBar = {
                        NavigationBar {
                            NavigationBarItem(
                                selected = state.abaPrincipal == 0,
                                onClick = { vm.selecionarAba(0) },
                                icon = { Icon(Icons.Default.Explore, contentDescription = null) },
                                label = { Text("Fluxo") }
                            )
                            NavigationBarItem(
                                selected = state.abaPrincipal == 1,
                                onClick = { vm.selecionarAba(1) },
                                icon = { Icon(Icons.Default.Balance, contentDescription = null) },
                                label = { Text("Direitos") }
                            )
                            NavigationBarItem(
                                selected = state.abaPrincipal == 2,
                                onClick = { vm.selecionarAba(2) },
                                icon = { Icon(Icons.Default.Public, contentDescription = null) },
                                label = { Text("Observ.") }
                            )
                            NavigationBarItem(
                                selected = state.abaPrincipal == 3,
                                onClick = { vm.selecionarAba(3) },
                                icon = { Icon(Icons.Default.Info, contentDescription = null) },
                                label = { Text("Sobre") }
                            )
                        }
                    }
                ) { innerPadding ->
                    Box(modifier = Modifier.padding(innerPadding)) {
                        when (state.abaPrincipal) {
                            0 -> FluxoGuiadoScreen(state = state, viewModel = vm)
                            1 -> DireitosScreen(guias = state.guiasDireitos)
                            2 -> ObservatoriosScreen(data = state.observatorios)
                            else -> SobreScreen(ods = state.ods)
                        }
                    }
                }
            }
        }
    }
}
