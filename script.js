document.getElementById('mapSelector').addEventListener('change', function () {
  const selectedMap = this.value;
  const display = document.getElementById('compDisplay');
  const body = document.body;
  const bgVideo = document.getElementById('bgVideo');

  document.querySelectorAll('.map-card').forEach(card => {
  card.addEventListener('click', () => {
    const selectedMap = card.getAttribute('data-map');
    const dropdown = document.getElementById('mapSelector');
    dropdown.value = selectedMap;

    // Dispara o evento 'change' para ativar scripts já existentes
    const event = new Event('change', { bubbles: true });
dropdown.dispatchEvent(event);

  });
});


  // Se nenhum mapa selecionado ou não existe no compsData, mostra mensagem padrão
  if (!selectedMap || !compsData[selectedMap]) {
    display.innerHTML = "<p>Selecione um mapa para ver a composição recomendada.</p>";
    body.style.backgroundImage = '';
    if (bgVideo) bgVideo.classList.remove('hidden');
    return;
  }

  const comp = compsData[selectedMap];

  // Esconde o vídeo de fundo, se existir
  if (bgVideo) bgVideo.classList.add('hidden');

  // Define o background do body com a imagem do mapa
  const bgImage = `assets/maps/${selectedMap.toLowerCase()}fundo.png`;
  body.style.backgroundImage = `url('${bgImage}')`;
  body.style.backgroundSize = 'cover';
  body.style.backgroundPosition = 'center';

  // Imagem do mapa selecionado
  const mapImage = `assets/maps/${selectedMap.toLowerCase()}.png`;

  // Cria o HTML para cada agente da composição
  const agentsHTML = comp.composition
    .map(agent => `
      <div class="agent">
        <img src="${agent.img}" alt="${agent.name}" data-agent="${agent.name}" />
        <p>${agent.name}</p>
      </div>
    `).join("");

  // Atualiza a área de exibição com informações do mapa e agentes
  display.innerHTML = `
    <h2>${selectedMap}</h2>
    <img src="${mapImage}" alt="${selectedMap}" class="map-img" />
    <p><strong>Taxa de vitória:</strong> ${comp.winRate}</p>
    <p><strong>Descrição:</strong> ${comp.description}</p>
    <div class="agents-container">
      ${agentsHTML}
    </div>
  `;

  // Adiciona evento de clique para abrir o overlay de cada agente
  document.querySelectorAll('.agent img').forEach(img => {
    img.addEventListener('click', () => {
      const agentName = img.getAttribute('data-agent').toLowerCase();
      switch (agentName) {
        case 'jett': showJettOverlay(); break;
        case 'phoenix': showPhoenixOverlay(); break;
        case 'sage': showSageOverlay(); break;
        case 'sova': showSovaOverlay(); break;
        case 'raze': showRazeOverlay(); break;
        case 'breach': showBreachOverlay(); break;
        case 'viper': showViperOverlay(); break;
        case 'cypher': showCypherOverlay(); break;
        case 'omen': showOmenOverlay(); break;
        case 'killjoy': showKilljoyOverlay(); break;
        case 'skye': showSkyeOverlay(); break;
        case 'yoru': showYoruOverlay(); break;
        case 'astra': showAstraOverlay(); break;
        case 'kayo': showKayoOverlay(); break;
        case 'chamber': showChamberOverlay(); break;
        case 'neon': showNeonOverlay(); break;
        case 'fade': showFadeOverlay(); break;
        case 'harbor': showHarborOverlay(); break;
        default:
          alert("Overlay para este agente ainda não está implementado.");
      }
    });
  });
});

// pegue as imagens flutuantes
const jettImg = document.getElementById('jinxFloating');
const hazeImg = document.getElementById('jinxFloating2');

// handler unificado
function onMapSelected(selectedMap) {
  // esconde as duas flutuantes
  jettImg.style.display = 'none';
  hazeImg.style.display = 'none';

  // ... aí vem todo o seu renderComposition(selectedMap) ...
  renderComposition(selectedMap);
}

// select
document.getElementById('mapSelector')
  .addEventListener('change', e => onMapSelected(e.target.value));

// miniaturas
document.querySelectorAll('#mapImages img')
  .forEach(img => img.addEventListener('click', () => {
    onMapSelected(img.dataset.map);
  }));

// === Funções dos Overlays dos Agentes === //

function showJettOverlay() {
  showAgentOverlay('Jett', 'agents/jettgrande.png', [
    ['Q', 'Corrente Ascendente', 'Jett se lança para o alto com um impulso.'],
    ['E', 'Brisa de Impulso', 'Dash rápida na direção do movimento.'],
    ['C', 'Erupção das Brumas', 'Lança uma nuvem que obscurece a visão.'],
    ['X', 'Tormenta de Aço', 'Conjura facas precisas que causam muito dano.']
  ]);
}

function showPhoenixOverlay() {
  showAgentOverlay('Phoenix', 'agents/phoenixgrande.png', [
    ['Q', 'Bola de Fogo', 'Lança uma bola de fogo que causa dano e pode curar Phoenix.'],
    ['E', 'Parede de Fogo', 'Cria uma parede de fogo que bloqueia visão e causa dano.'],
    ['C', 'Curveball', 'Flash que curva em uma direção para cegar inimigos.'],
    ['X', 'Run it Back', 'Marca sua posição; se morrer durante o efeito, renasce.']
  ]);
}

function showSageOverlay() {
  showAgentOverlay('Sage', 'agents/sagegrande.png', [
    ['Q', 'Orbe de Lentidão', 'Cria uma zona que diminui inimigos.'],
    ['E', 'Orbe de Cura', 'Cura um aliado ou a si mesma.'],
    ['C', 'Orbe de Barreira', 'Cria uma parede sólida para bloqueio.'],
    ['X', 'Resurreição', 'Ressuscita um aliado morto.']
  ]);
}

function showSovaOverlay() {
  showAgentOverlay('Sova', 'agents/sovagrande.png', [
    ['Q', 'Flecha Recon', 'Flecha que revela inimigos em área.'],
    ['E', 'Flecha Explosiva', 'Flecha que explode e causa dano.'],
    ['C', 'Drone Corvo', 'Drone para localizar inimigos.'],
    ['X', 'Flechas Hunter', 'Dispara flechas poderosas que perfuram paredes.']
  ]);
}

function showRazeOverlay() {
  showAgentOverlay('Raze', 'agents/razegrande.png', [
    ['Q', 'Blast Pack', 'Explosivos que causam dano e impulsionam.'],
    ['E', 'Paint Shells', 'Granadas que explodem e causam dano em área.'],
    ['C', 'Boom Bot', 'Robô que persegue inimigos e explode.'],
    ['X', 'Showstopper', 'Lança um lança-foguetes devastador.']
  ]);
}

function showBreachOverlay() {
  showAgentOverlay('Breach', 'agents/breachgrande.png', [
    ['Q', 'Flashpoint', 'Flash que cega inimigos atrás de paredes.'],
    ['E', 'Fault Line', 'Abala o chão causando atordoamento.'],
    ['C', 'Aftershock', 'Dispara explosão que atravessa paredes.'],
    ['X', 'Rolling Thunder', 'Abala uma grande área, atordoando inimigos.']
  ]);
}

function showViperOverlay() {
  showAgentOverlay('Viper', 'agents/vipergrande.png', [
    ['Q', 'Nuvem Tóxica', 'Nuvem venenosa que pode ser ativada/desativada.'],
    ['E', 'Poça Ácida', 'Cria poça que danifica inimigos.'],
    ['C', 'Cortina Ácida', 'Cria cortina que bloqueia visão e causa dano.'],
    ['X', 'Vórtice Tóxico', 'Nuvem gigante que causa dano e reduz visão.']
  ]);
}

function showCypherOverlay() {
  showAgentOverlay('Cypher', 'agents/cyphergrande.png', [
    ['Q', 'Câmera Cibernética', 'Câmera para vigiar áreas.'],
    ['E', 'Armadilha de Fios', 'Armadilhas que imobilizam inimigos.'],
    ['C', 'Armadilha Sensorial', 'Revela inimigos próximos.'],
    ['X', 'Cadeia de Vigilância', 'Habilidade suprema que revela toda área.']
  ]);
}

function showOmenOverlay() {
  showAgentOverlay('Omen', 'agents/owengrande.png', [
    ['Q', 'Sombra Assassina', 'Projétil que cega inimigos.'],
    ['E', 'Passagem Sombria', 'Teleporte para outra área.'],
    ['C', 'Máscara das Trevas', 'Fica invisível por curto tempo.'],
    ['X', 'Paranoia', 'Projétil que reduz visão e audição dos inimigos.']
  ]);
}

function showKilljoyOverlay() {
  showAgentOverlay('Killjoy', 'agents/killjoygrande.png', [
    ['Q', 'Torres de Alarme', 'Torres que alertam inimigos.'],
    ['E', 'Granada Nanoswarm', 'Granada que causa dano em área.'],
    ['C', 'Barrera de Bloqueio', 'Cria barreira para bloquear passagem.'],
    ['X', 'Lockdown', 'Prende inimigos em área após ativação.']
  ]);
}

function showSkyeOverlay() {
  showAgentOverlay('Skye', 'agents/skyegrande.png', [
    ['Q', 'Guia Feral', 'Leva um tigre para caçar inimigos.'],
    ['E', 'Renascimento', 'Cura aliados próximos.'],
    ['C', 'Chama Guiada', 'Lança flash cegante.'],
    ['X', 'Truque da Natureza', 'Invoca um animal para buscar inimigos.']
  ]);
}

function showYoruOverlay() {
  showAgentOverlay('Yoru', 'agents/yorugrande.png', [
    ['Q', 'Teleportar', 'Teleporta-se para um local.'],
    ['E', 'Flash Cego', 'Flash que cega inimigos.'],
    ['C', 'Falso Passo', 'Cria som falso para distração.'],
    ['X', 'Dimensão Paralela', 'Cria portal para mobilidade.']
  ]);
}

function showAstraOverlay() {
  showAgentOverlay('Astra', 'agents/astraggrande.png', [
    ['Q', 'Estrela', 'Coloca estrelas no mapa para habilidades.'],
    ['E', 'Nebulosa', 'Cria nuvem que bloqueia visão.'],
    ['C', 'Pulso Gravitacional', 'Atrai inimigos para área.'],
    ['X', 'Cosmo', 'Habilidade suprema que controla o mapa.']
  ]);
}

function showKayoOverlay() {
  showAgentOverlay('Kayo', 'agents/kayoggrande.png', [
    ['Q', 'Drone de Combate', 'Drone que ataca inimigos.'],
    ['E', 'Granada de Estouro', 'Granada explosiva que cega inimigos.'],
    ['C', 'Campo de Energia', 'Campo que cura aliados.'],
    ['X', 'Tempestade', 'Habilidade suprema de alto dano em área.']
  ]);
}

function showChamberOverlay() {
  showAgentOverlay('Chamber', 'agents/chambergrande.png', [
    ['Q', 'Cinto de Balas', 'Lança arma que pode ser teleportada.'],
    ['E', 'Campo de Tensão', 'Coloca armadilhas que retardam inimigos.'],
    ['C', 'Mira Precisão', 'Arma poderosa para ataques.'],
    ['X', 'Ressurreição', 'Marca posição para reaparecer.']
  ]);
}

function showNeonOverlay() {
  showAgentOverlay('Neon', 'agents/neongrande.png', [
    ['Q', 'Raio Elétrico', 'Dispara um raio rápido que atordoa.'],
    ['E', 'Corrente Rápida', 'Acelera a movimentação de Neon.'],
    ['C', 'Carga de Choque', 'Dispara uma carga elétrica que causa dano.'],
    ['X', 'Tempestade de Raios', 'Ataque supremo com vários raios.']
  ]);
}

function showFadeOverlay() {
  showAgentOverlay('Fade', 'agents/fadegrande.png', [
    ['Q', 'Olhos da Escuridão', 'Revela inimigos na área.'],
    ['E', 'Corrente de Terror', 'Atordoa inimigos ao toque.'],
    ['C', 'Garras do Medo', 'Cria áreas de dano e lentidão.'],
    ['X', 'Pânico', 'Grande habilidade suprema de controle.']
  ]);
}

function showHarborOverlay() {
  showAgentOverlay('Harbor', 'agents/harborgrande.png', [
    ['Q', 'Muralha de Maré', 'Cria parede de água para bloquear visão.'],
    ['E', 'Ressaca', 'Empurra inimigos para trás.'],
    ['C', 'Onda Cortante', 'Ataque em linha reta que causa dano.'],
    ['X', 'Maré Alta', 'Supremo que domina área grande.']
  ]);
}

// === Função genérica para mostrar overlay === //

function showAgentOverlay(name, imgSrc, abilities) {
  // Remove overlay anterior, se existir
  const existingOverlay = document.getElementById('agentOverlay');
  if (existingOverlay) existingOverlay.remove();

  // Cria container do overlay
  let overlay = document.createElement('div');
  overlay.id = 'agentOverlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '50%';
  overlay.style.left = '50%';
  overlay.style.transform = 'translate(-50%, -50%)';
  overlay.style.background = 'rgba(0, 0, 0, 0.9)';
  overlay.style.color = 'white';
  overlay.style.padding = '20px';
  overlay.style.borderRadius = '10px';
  overlay.style.zIndex = 9999;
  overlay.style.maxWidth = '90vw';
  overlay.style.maxHeight = '90vh';
  overlay.style.overflowY = 'auto';
  overlay.style.boxShadow = '0 0 15px #00f';

  // Conteúdo do overlay
  overlay.innerHTML = `
    <h2 style="text-align:center; margin-bottom: 10px;">${name}</h2>
    <img src="${imgSrc}" alt="${name}" style="display:block; margin: 0 auto 15px; max-width: 300px; border-radius: 10px; box-shadow: 0 0 10px #0ff;">
    <div style="font-size: 1rem;">
      ${abilities.map(([key, title, desc]) => `
        <div style="margin-bottom: 10px;">
          <strong>${key} - ${title}</strong>
          <p style="margin: 5px 0 0;">${desc}</p>
        </div>
      `).join('')}
    </div>
    <button id="closeOverlay" style="
      margin-top: 15px; 
      display: block; 
      margin-left: auto; 
      background-color: #00f; 
      color: white; 
      border: none; 
      padding: 8px 15px; 
      border-radius: 5px; 
      cursor: pointer;
      font-size: 1rem;
    ">Fechar</button>
  `;

  document.body.appendChild(overlay);

  // Evento para fechar o overlay
  document.getElementById('closeOverlay').addEventListener('click', () => {
    overlay.remove();
  });
}
