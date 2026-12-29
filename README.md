<div align="center">
  <h1>Portfólio 3D Interativo — Sala de Estudo</h1>
  <p><strong>Ambiente 3D interativo em Three.js reunindo projetos Full-Stack, APIs REST, aplicativos Android, soluções IoT e trajetória técnica de Arthur Lima.</strong></p>

  <p>
    <a href="https://arthur-jonathan.github.io/">
      <img src="https://img.shields.io/badge/Acessar_Portf%C3%B3lio_3D_Ao_Vivo-131a29?style=for-the-badge&logo=threedotjs&logoColor=c1f17b" alt="Portfólio 3D" />
    </a>
    <a href="https://arthur-jonathan.github.io/demos/index.html">
      <img src="https://img.shields.io/badge/Central_de_Demos_Interativas-1b2438?style=for-the-badge&logo=googlechrome&logoColor=38bdf8" alt="Central de Demos" />
    </a>
    <a href="https://www.linkedin.com/in/arthur-jonathan-lima/">
      <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
    </a>
  </p>

  <img src="https://raw.githubusercontent.com/Arthur-jonathan/Arthur-jonathan/main/assets/sala-3d.jpg" alt="Sala de Estudo 3D — Arthur Lima" width="100%" />
</div>

---

## Sobre o Projeto

Este repositório hospeda meu portfólio principal em **[arthur-jonathan.github.io](https://arthur-jonathan.github.io/)**, concebido como uma **sala de estudo 3D navegável em tempo real** no navegador (sem dependências de build pesadas, utilizando ES Modules nativos e Three.js).

Além da cena 3D, o projeto conta com uma **[Central de Demos Interativas (`/demos`)](https://arthur-jonathan.github.io/demos/index.html)** que virtualiza no navegador o funcionamento real dos meus projetos em **Java / Spring Boot**, **Android Studio** e **Arduino / IoT** para testes imediatos por recrutadores e equipes técnicas.

## Destaques Técnicos

- **Renderização Física (PBR & IBL):** materiais com rugosidade/metalicidade realistas, texturas procedurais em Canvas 2D, `RoomEnvironment` (PMREM) e mapeamento tonal `ACESFilmicToneMapping`.
- **Pós-processamento & Performance:** pipeline com `EffectComposer` (MSAA 4x + `UnrealBloomPass` seletivo), pausa automática da *render loop* quando a aba fica em segundo plano (`visibilitychange`) e suporte a `prefers-reduced-motion`.
- **3 Modos de Iluminação Dinâmica:** transição suave interpolada entre **Entardecer**, **Noite** e **Dia**, além de controle individual da luminária de mesa e relógio de parede sincronizado com o horário real.
- **6 Estações Interativas + Raycasting:** navegação por clique direto nos objetos 3D, dock inferior ou setas do teclado (`←` / `→` / `Esc`):
  1. **Perfil & Sobre mim**
  2. **PC · Projetos Web & APIs**
  3. **Celular · Aplicativos Mobile Android**
  4. **Bancada · Experiência Industrial & Automação**
  5. **Mural de Diplomas (FATEC & IFSP)**
  6. **Expositor de Certificados**
- **Automação com GitHub Actions:** workflow [`.github/workflows/atualizar-projetos.yml`](.github/workflows/atualizar-projetos.yml) para sincronização automática de novos itens adicionados em `assets/` com o manifesto `projetos.json`.

## Estrutura do Repositório

```text
Arthur-jonathan.github.io/
├── index.html          # Shell principal, Import Map Three.js, SEO/OpenGraph e HUD
├── styles.css          # Design system dark-mode, HUD glassmorphic e painel lateral
├── app.js              # Cena 3D completa, shaders/texturas procedurais, câmera e UI
├── projetos.json       # Catálogo dinâmico de projetos, diplomas e certificados
├── demos/              # Simuladores web interativos (ParkFlow, EcoScan, Smart Garden, Studio Gallery, Quiz)
├── assets/             # Previews SVG/JPG, OpenGraph card e artes das estações
└── .github/workflows/  # Automação CI para atualização do catálogo JSON
```

## Como Executar Localmente

Por utilizar `ES Modules` e `fetch('./projetos.json')`, basta servir a pasta raiz com qualquer servidor HTTP estático:

```bash
git clone https://github.com/Arthur-jonathan/Arthur-jonathan.github.io.git
cd Arthur-jonathan.github.io
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

---

<div align="center">
  <sub>Desenvolvido por <strong>Arthur Lima</strong> · <a href="https://www.linkedin.com/in/arthur-jonathan-lima/">LinkedIn</a> · <a href="https://github.com/Arthur-jonathan">GitHub</a></sub>
</div>
