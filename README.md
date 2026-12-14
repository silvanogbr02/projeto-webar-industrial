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
```

---

## Como a Solução Funciona (Passo a Passo)

1. **Renderização 3D Interativa:** Ao acessar a página, o componente `<model-viewer>` carrega o modelo tridimensional do motor (`assets/motor.glb`) com iluminação neutra, sombras e rotação automática.
2. **Hotspots Técnicos Numerados (1 a 4):** Quatro marcadores posicionados sobre regiões estratégicas do equipamento permitem inspecionar:
   * **1. Caixa de Ligação:** Conexões de média tensão (6,6 kV), torqueamento e isoladores.
   * **2. Sistema de Refrigeração:** Trocador de calor ar-ar e limpeza dos dutos de ventilação.
   * **3. Mancais e Eixo:** Relubrificação, análise de vibração (RMS) e alinhamento a laser.
   * **4. Norma NR-10 / LOTO:** Protocolo obrigatório de bloqueio e etiquetagem antes de intervenções.
3. **Foco Automático de Câmera:** Ao clicar em qualquer *hotspot*, a câmera 3D se reposiciona automaticamente para o ângulo da peça selecionada e exibe o *checklist* de manutenção preventiva no painel lateral.
4. **Monitoramento IoT Simulado:** O painel exibe leituras periódicas de temperatura do enrolamento, rotação (RPM), vibração e corrente elétrica, contando com um botão para simular alertas críticos de operação.
5. **Modo Realidade Aumentada (AR):** Em smartphones compatíveis, o botão **Visualizar no Ambiente (AR)** projeta o motor em escala no ambiente físico através da câmera do aparelho.

---

## Instruções de Uso

### No Computador (Desktop)
1. Acesse o link publicado no **GitHub Pages**.
2. Arraste com o botão esquerdo do mouse para rotacionar o motor em 360 graus e utilize o *scroll* para aplicar zoom.
3. Clique nos botões numerados (**1 a 4**) sobre o modelo 3D para abrir os procedimentos técnicos no painel lateral.
4. Utilize o botão **Simular Alerta** para testar a resposta visual do painel diante de uma falha de sobreaquecimento e vibração.

### No Celular (Modo Realidade Aumentada)
1. Abra o link do **GitHub Pages** no navegador do smartphone (Google Chrome no Android ou Safari no iOS).
2. Toque no botão **Visualizar no Ambiente (AR)** no canto inferior direito do visualizador.
3. Aponte a câmera do celular para uma superfície plana (chão ou bancada) e aguarde o posicionamento do modelo 3D no ambiente.

---

## Divisão de Tarefas (Grupo 3 | Turma MA77)

| Integrante | Responsabilidades | Entregáveis no Repositório |
| :--- | :--- | :--- |
| **Gabriel Silvano da Silva** | Arquitetura WebAR (`<model-viewer>`), estruturação dos *hotspots*, lógica de interatividade, controle de câmera e simulação de telemetria IoT. | `index.html` e `script.js` |
| **Henrique Schorck** | Estilização da interface HUD industrial (tema escuro), responsividade mobile e layout dos painéis informativos. | `style.css` |
| **Igor Jose Munczeski** | Curadoria e otimização do modelo 3D (`.glb`), ajuste das coordenadas dos *hotspots* e levantamento das especificações técnicas. | `assets/motor.glb` e dados técnicos |
| **Jean Vitor Dias Rachor** | Estruturação e redação da documentação técnica em Markdown, testes funcionais em dispositivos móveis (modo AR) e validação final do deploy. | `README.md` e validação no GitHub Pages |
