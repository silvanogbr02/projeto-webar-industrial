# Inspeção Técnica WebAR: Motor Elétrico Industrial

Protótipo funcional em Realidade Aumentada na Web (WebAR) desenvolvido para a Unidade Curricular de **Realidade Virtual aplicada à Simulação Industrial** (Turma **MA77**, Grupo 3).

---

## Objetivo do Projeto

Desenvolver uma solução digital web interativa com suporte a **Realidade Aumentada (WebAR)** aplicada à manutenção e inspeção industrial. A aplicação permite que técnicos e operadores visualizem um motor elétrico industrial trifásico em 3D diretamente no navegador ou projetado no ambiente físico via smartphone, consultando pontos críticos de manutenção, procedimentos de segurança (NR-10 e LOTO) e telemetria IoT simulada em tempo real.

---

## Tecnologias Utilizadas

* **HTML5 e CSS3:** Estrutura semântica e interface responsiva em estilo HUD industrial (tema escuro).
* **JavaScript (ES6+):** Controle de câmera 3D, interatividade dos *hotspots* e simulação dinâmica de sensores IoT.
* **Google `<model-viewer>` (v3.5.0):** Renderização de modelos 3D (`.glb`) com suporte nativo a WebXR, Android Scene Viewer e Apple AR Quick Look.
* **GitHub Pages:** Hospedagem estática online para acesso direto em dispositivos móveis.

---

## Estrutura de Arquivos

```text
/
├── index.html       # Estrutura principal da aplicação WebAR e hotspots 3D
├── style.css        # Estilização da interface industrial e responsividade mobile
├── script.js        # Lógica de interatividade, controle de câmera e telemetria IoT
├── README.md        # Documentação técnica do projeto
└── assets/
    └── motor.glb    # Modelo 3D do motor elétrico industrial