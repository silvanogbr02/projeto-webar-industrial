/**
 * Script de Interatividade WebAR, Controle de Câmera e Telemetria IoT
 * Projeto: Inspeção Técnica de Motor Elétrico WEG W22 IR3 Premium (7,5 cv)
 * Equipe: Grupo 3 (Turma MA77)
 */

// Base de dados técnica vinculada a cada ponto de inspeção (Hotspots 1 a 4)
const technicalData = {
  "caixa-ligacao": {
    title: "1. Caixa de Ligação (Baixa Tensão: 220/380 V)",
    description: "Compartimento com 6 terminais para fechamento em triângulo (220 V / 20,2 A) ou estrela (380 V / 11,7 A), equipado com sistema de isolamento WISE.",
    checklist: [
      "Conferir fechamento dos bornes conforme tensão da rede (220 V ou 380 V).",
      "Inspecionar integridade do anel de vedação da tampa (Grau IP55).",
      "Medir resistência de isolamento do estator com megôhmetro (500 V CC)."
    ],
    cameraOrbit: "35deg 65deg 2.2m"
  },
  "ventilacao": {
    title: "2. Sistema de Ventilação IC411 (TFVE)",
    description: "Motor Totalmente Fechado com Ventilação Externa (TFVE). A tampa defletora direciona o fluxo de ar sobre as aletas da carcaça L112M para dissipação térmica.",
    checklist: [
      "Remover poeira e obstruções da grade da tampa defletora e das aletas.",
      "Verificar fixação da ventoinha no eixo traseiro e ausência de atrito.",
      "Conferir nível de ruído nominal (aproximadamente 56 dB(A))."
    ],
    cameraOrbit: "-45deg 60deg 2.4m"
  },
  "mancais": {
    title: "3. Mancais de Rolamento e Ponta de Eixo",
    description: "Rolamentos rígidos de esferas blindados (ZZ) projetados para suportar cargas radiais e axiais na carcaça 112M em regime contínuo (S1).",
    checklist: [
      "Monitorar temperatura externa das tampas dianteira e traseira.",
      "Analisar espectro de vibração global (limite recomendado: 1,8 mm/s RMS).",
      "Verificar alinhamento da polia ou acoplamento na ponta de eixo."
    ],
    cameraOrbit: "85deg 75deg 2.0m"
  },
  "seguranca": {
    title: "4. Procedimento de Segurança (NR-10 e LOTO)",
    description: "Protocolo obrigatório de Bloqueio e Etiquetagem (Lockout/Tagout) antes de qualquer intervenção elétrica ou mecânica no motor.",
    checklist: [
      "Desligar disjuntor motor/contator no painel e instalar cadeado LOTO.",
      "Testar ausência de tensão entre fases (L1, L2, L3) e terra na caixa de ligação.",
      "Aguardar parada completa do rotor antes de remover a tampa defletora."
    ],
    cameraOrbit: "0deg 80deg 2.3m"
  }
};

// Mapeamento dos elementos da interface (DOM)
const modelViewer = document.getElementById("motor-viewer");
const hotspots = document.querySelectorAll(".hotspot");
const partTitle = document.getElementById("part-title");
const partDescription = document.getElementById("part-description");
const partChecklist = document.getElementById("part-checklist");

const btnToggleRotate = document.getElementById("btn-toggle-rotate");
const btnResetCamera = document.getElementById("btn-reset-camera");
const btnSimulateFault = document.getElementById("btn-simulate-fault");

// Estados de controle da visualização 3D e da simulação IoT
let isRotating = true;
let isAlertMode = false;

/**
 * Exibe os detalhes técnicos do hotspot selecionado no painel lateral
 * e reposiciona a câmera 3D para o ângulo correspondente.
 */
function selectPart(partKey, clickedButton) {
  const info = technicalData[partKey];
  if (!info) return;

  // Destaca visualmente apenas o botão clicado
  hotspots.forEach((btn) => btn.classList.remove("active"));
  clickedButton.classList.add("active");

  // Atualiza título, descrição e lista de verificação no card lateral
  partTitle.textContent = info.title;
  partDescription.textContent = info.description;

  const listItems = info.checklist.map((item) => `<li>${item}</li>`).join("");
  partChecklist.innerHTML = `<ul>${listItems}</ul>`;

  // Pausa a rotação automática e direciona a câmera para a peça
  modelViewer.autoRotate = false;
  isRotating = false;
  btnToggleRotate.textContent = "Retomar Rotação";
  modelViewer.cameraOrbit = info.cameraOrbit;
}

// Registra o evento de clique em cada hotspot 3D
hotspots.forEach((button) => {
  button.addEventListener("click", () => {
    const partKey = button.getAttribute("data-part");
    selectPart(partKey, button);
  });
});

// Alterna entre pausar e retomar a rotação automática do motor
btnToggleRotate.addEventListener("click", () => {
  isRotating = !isRotating;
  modelViewer.autoRotate = isRotating;
  btnToggleRotate.textContent = isRotating ? "Pausar Rotação" : "Retomar Rotação";
});

// Restaura a posição inicial da câmera e limpa a seleção ativa
btnResetCamera.addEventListener("click", () => {
  hotspots.forEach((btn) => btn.classList.remove("active"));
  modelViewer.cameraOrbit = "0deg 75deg auto";
  modelViewer.autoRotate = true;
  isRotating = true;
  btnToggleRotate.textContent = "Pausar Rotação";
});

/**
 * Atualiza periodicamente os valores simulados dos sensores IoT (WEGscan)
 */
function updateTelemetry() {
  const tempEl = document.getElementById("val-temp");
  const rpmEl = document.getElementById("val-rpm");
  const vibEl = document.getElementById("val-vib");
  const currEl = document.getElementById("val-curr");

  if (!isAlertMode) {
    // Leitura em condição normal de operação para W22 7,5 cv 4P (1750 RPM / 20,2 A)
    const temp = (63.5 + Math.random() * 1.5).toFixed(1);
    const rpm = Math.floor(1748 + Math.random() * 5);
    const vib = (1.0 + Math.random() * 0.3).toFixed(1);
    const curr = (19.8 + Math.random() * 0.7).toFixed(1);

    tempEl.textContent = `${temp} °C`;
    tempEl.style.color = "#f8fafc";
    rpmEl.textContent = `${rpm} RPM`;
    vibEl.textContent = `${vib} mm/s`;
    vibEl.style.color = "#f8fafc";
    currEl.textContent = `${curr} A`;
    currEl.style.color = "#f8fafc";
  } else {
    // Leitura simulando sobrecarga e alta vibração no mancal
    tempEl.textContent = "108.5 °C (CRÍTICO)";
    tempEl.style.color = "#ef4444";
    rpmEl.textContent = "1712 RPM";
    vibEl.textContent = "4.2 mm/s (ALTO)";
    vibEl.style.color = "#ef4444";
    currEl.textContent = "25.4 A (SOBRECARGA)";
    currEl.style.color = "#ef4444";
  }
}

// Alterna entre operação normal e modo de alerta IoT
btnSimulateFault.addEventListener("click", () => {
  isAlertMode = !isAlertMode;
  const statusDot = document.getElementById("status-dot");
  const statusText = document.getElementById("status-text");

  if (isAlertMode) {
    statusDot.classList.add("dot-alert");
    statusText.textContent = "Alerta: Sobrecarga / Vibração";
    btnSimulateFault.textContent = "Normalizar Sistema";
  } else {
    statusDot.classList.remove("dot-alert");
    statusText.textContent = "Sistema Operacional (Normal)";
    btnSimulateFault.textContent = "Simular Alerta";
  }
  updateTelemetry();
});

// Tratamento de erro caso o arquivo assets/motor.glb ainda não tenha sido carregado
modelViewer.addEventListener("error", () => {
  partTitle.textContent = "Aguardando Modelo 3D (assets/motor.glb)";
  partDescription.textContent = "Verifique se o arquivo motor.glb foi adicionado dentro da pasta assets/ do repositório no GitHub.";
});

// Executa a atualização da telemetria a cada 2,5 segundos
setInterval(updateTelemetry, 2500);