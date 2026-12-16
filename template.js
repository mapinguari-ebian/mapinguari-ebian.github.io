// Estrutura comum das páginas
(() => {
  const main = document.querySelector("#conteudo");

  // Capa e menu de produtos
  main.insertAdjacentHTML(
    "beforebegin",
    `
<div class="capa" id="inicio">
<header>
<img class="mascote" src="imagens/mascote.png" alt="Mapinguari com medalhão de rede neural e um holograma da América do Sul na mão">
<h1><img src="imagens/logo.png" alt="MAPINGUARI — Ecossistema Brasileiro de Inteligência Artificial para o Nheengatu"></h1>
</header>
<footer>
<nav id="produtos" aria-label="Produtos do MAPINGUARI">

<a href="mp-mt.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M3 8h19M12 4v4M18 8Q16 20 4 25M8 13q3 7 10 10M18 32l7-18 7 18M21 26h8"/></svg><b>MAPINGUARI-MT</b><span>Tradução Automática</span></a>
<a href="mp-corpus.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M5 8a13 5 0 1 0 26 0a13 5 0 1 0 -26 0v20a13 5 0 0 0 26 0V8M5 18a13 5 0 0 0 26 0"/></svg><b>MAPINGUARI</b><span>Corpus</span></a>
<a href="mp-slm.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M7 7H29V29H7ZM12 12h12v12H12ZM12 3v4M12 29v4M3 12h4M29 12h4M18 3v4M18 29v4M3 18h4M29 18h4M24 3v4M24 29v4M3 24h4M29 24h4"/></svg><b>MAPINGUARI-SLM</b><span>Modelos Compactos</span><span>de Linguagem</span></a>
<a href="mp-llm.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M18 9C17 1 7 3 8 10Q1 12 5 19Q0 26 9 28C10 35 18 33 18 28V9C19 1 29 3 28 10Q35 12 31 19Q36 26 27 28C26 35 18 33 18 28M8 10q6 0 5 6M5 19q8-1 8 6M28 10q-6 0-5 6M31 19q-8-1-8 6"/></svg><b>MAPINGUARI-LLM</b><span>Grandes Modelos</span><span>de Linguagem</span></a>
<a href="mp-bench.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M4 31h28M7 26v-6h3v6zM16 26V16h3v10zM25 26V12h3v14zM4 15l9-8 6 4 11-9h-6M30 2v6"/></svg><b>MAPINGUARI-Bench</b><span>Avaliação de Modelos</span></a>
<a href="mp-lex.html#projeto"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M18 9Q12 5 3 6v23q9-1 15 3 6-4 15-3V6Q24 5 18 9v23M8 12l5 1M8 17l5 1M8 22l5 1M23 13l5-1M23 18l5-1M23 23l5-1"/></svg><b>MAPINGUARI-Lex</b><span>Recursos Lexicais</span></a>

</nav>
<p>Inteligência Artificial • Soberania Linguística </p>
</footer>
</div>
`,
  );

  // Acesso rápido, pesquisadores e contato
  main.insertAdjacentHTML(
    "beforeend",
    `
<section id="acesso-rapido" aria-labelledby="titulo-acesso">
  <h2 id="titulo-acesso">Acesso Rápido</h2>
  <div class="atalhos">
    <a class="atalho" href="index.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>
      <div><strong>Página principal</strong></div>
    </a>
    <a class="atalho" href="mp-blog.html#blog">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4H3v17h17v-9M8 16l1-4L19 2l3 3-10 10zM16 5l3 3"/></svg>
      <div><strong>Blog</strong></div>
    </a>
    <a href="mp-publicacoes.html" class="atalho">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M5 9l4 1M5 13l4 1M15 10l4-1M15 14l4-1"/></svg>
      <div><strong>Publicações</strong></div>
    </a>
    <a class="atalho" href="mp-ferramentas.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6
        a1 1 0 0 0 1.4 0l3.77-3.77
        a6 6 0 0 1-7.94 7.94l-7 7
        a2.12 2.12 0 0 1-3-3l7-7
        a6 6 0 0 1 7.94-7.94z"/></svg>
      <div><strong>Ferramentas</strong></div>
    </a>
  </div>
</section>

<section id="pesquisadores" aria-labelledby="titulo">
<h2 id="titulo">Pesquisadores</h2>
<div id="perfis"></div>
</section>
<section id="contato" aria-labelledby="titulo-contato">
  <h2 id="titulo-contato">Contato</h2>
  <address>
    <div>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>
      <div><strong>E-mail</strong><span id="email-projeto"></span></div>
    </div>
    <div>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 2C10 21 3 14 2 6q0-3 2-3Z"/></svg>
      <div><strong>Telefone</strong><span id="telefone-projeto"></span></div>
    </div>
  </address>
</section>
`,
  );
  main.insertAdjacentHTML(
    "afterend",
    `
<template id="perfil">
<article>
<svg class="foto" viewBox="0 0 40 40" aria-label="Foto a inserir" role="img"><circle cx="20" cy="13" r="7"/><path d="M6 34c1-15 27-15 28 0"/></svg>
<h3></h3><div class="instituicao"></div><div class="contato"></div><div class="cv"></div>
</article>
</template>`,
  );
  if (
    location.pathname.endsWith("/index.html") ||
    location.pathname.endsWith("/")
  ) {
    document.querySelector(".atalhos a").href = "#inicio";
  }

  function campo(el, texto, url) {
    if (!url) {
      el.textContent = texto;
      return;
    }
    const link = document.createElement("a");
    link.href = url;
    link.textContent = texto;
    if (url.startsWith("https:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    el.append(link);
  }
  equipe.forEach(({ nome, foto, email, instituicao, lattes }, i) => {
    const card = document
      .querySelector("#perfil")
      .content.firstElementChild.cloneNode(true);
    const titulo = nome || "Pesquisador " + String(i + 1).padStart(2, "0");
    card.querySelector("h3").textContent = titulo;
    if (foto) {
      const img = new Image();
      img.className = "foto";
      img.alt = "Foto de " + titulo;
      img.onload = () => card.querySelector("svg").replaceWith(img);
      img.src = foto;
    }
    card.querySelector(".instituicao").textContent =
      instituicao || "Instituição";
    campo(
      card.querySelector(".contato"),
      email || "E-mail",
      email && "mailto:" + email,
    );
    campo(
      card.querySelector(".cv"),
      "Currículo Lattes",
      lattes.startsWith("https://") && lattes,
    );
    document.querySelector("#perfis").append(card);
  });

  if (emailProjeto.trim())
    campo(
      document.getElementById("email-projeto"),
      emailProjeto,
      "mailto:" + emailProjeto.trim(),
    );
  if (telefoneProjeto.trim())
    campo(
      document.getElementById("telefone-projeto"),
      telefoneProjeto,
      "tel:" + telefoneProjeto.replace(/[^0-9+]/g, ""),
    );
})();
