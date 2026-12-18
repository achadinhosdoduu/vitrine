/* Vitrine Digital — Achadinhos do Duu
   Para trocar os produtos que TODO MUNDO vê no site publicado,
   edite a lista PRODUTOS_PADRAO abaixo e publique de novo.
   O painel administrativo salva alterações neste navegador (localStorage). */
(function () {
  "use strict";

  var PRODUTOS_PADRAO = [
    {
      id: "curso-nails-express",
      nome: "Curso Nails Express",
      descricao: "Curso online de unhas passo a passo pra aprender do zero e atender clientes. É curso, você aprende a fazer.",
      preco: "a partir de R$ 9,90",
      link: "https://pay.kiwify.com.br/HShIxeT?afid=InzHnrX7",
      imagem: "assets/nails.jpg?v=3",
      categoria: "kiwify",
      selo: "Curso online",
      destaque: true,
      oferta: true
    },
    {
      id: "panetone-lucrativo",
      nome: "Panetone Lucrativo",
      descricao: "Ebook de receitas de panetone artesanal pra fazer em casa e vender no Natal, com bônus de brigadeiro gourmet e balas de coco.",
      preco: "R$ 17,90",
      link: "https://pay.kiwify.com.br/TUkVrgQ?afid=8nZIi3p5",
      imagem: "assets/panetone.jpg?v=3",
      categoria: "kiwify",
      selo: "Especial de Natal",
      destaque: true,
      oferta: true
    },
    {
      id: "amigurumi-criativo",
      nome: "Amigurumi Criativo",
      descricao: "Receitas de amigurumi passo a passo pra fazer peças lindas de crochê, pra presentear ou vender.",
      preco: "a partir de R$ 19,90",
      link: "https://kiwify.app/rluZR1N?afid=dbXGrRXe",
      imagem: "assets/amigurumi.jpg?v=3",
      categoria: "kiwify",
      selo: "Parceiro",
      destaque: true,
      oferta: true
    },
    {
      id: "donuts-americanos",
      nome: "Super Receitas Donuts Americanos",
      descricao: "30 receitas de donuts americanos fofinhos igual de confeitaria, feitos em casa, + bônus.",
      preco: "R$ 19,90",
      link: "https://kiwify.app/sQpE6eT?afid=V18YHmmw",
      imagem: "assets/donuts.jpg?v=3",
      categoria: "kiwify",
      selo: "Parceiro",
      destaque: true,
      oferta: true
    },
    {
      id: "creatina-dark-lab-300g",
      nome: "Creatina Dark Lab 300g",
      descricao: "Creatina monohidratada pura, pote de 300g. Produto físico: você compra na Shopee e recebe em casa.",
      preco: "R$ 39,90",
      link: "https://s.shopee.com.br/5VXkmg1uV7",
      imagem: "assets/creatina.jpg?v=4",
      categoria: "shopee",
      selo: "Shopee",
      destaque: true,
      oferta: true
    }
  ];

  var LOJA_PADRAO = {
    nome: "Achadinhos do Duu",
    descricao: "Achadinhos, ofertas e produtos digitais selecionados pra você 🛍️",
    instagram: "https://www.instagram.com/achadinhos.do.clube",
    tiktok: "https://www.tiktok.com/@tktkshorts1"
  };

  var CHAVE_PRODUTOS = "vitrineDuuProdutosV6";
  var CHAVE_LOJA = "vitrineDuuLojaV1";
  var CHAVE_SENHA = "vitrineDuuSenhaV1";
  var SENHA_PADRAO = "duu123";

  function ler(chave, padrao) {
    try {
      var bruto = window.localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch (e) { return padrao; }
  }
  function salvar(chave, valor) {
    try { window.localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
  }
  function $(id) { return document.getElementById(id); }
  function esc(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var produtos = ler(CHAVE_PRODUTOS, null) || PRODUTOS_PADRAO.slice();
  produtos.forEach(function(p){ if(p.video===undefined)p.video=""; if(p.precoPromo===undefined)p.precoPromo=""; });
  var loja = ler(CHAVE_LOJA, null) || LOJA_PADRAO;
  var filtro = "todos";
  var busca = "";
  var imagemEnviada = ""; // data URL da imagem escolhida no painel

  var TITULOS = {
    todos: "Todos os produtos",
    destaques: "Produtos em destaque",
    kiwify: "Cursos e produtos digitais da Kiwify",
    shopee: "Produtos da Shopee",
    ofertas: "Ofertas especiais"
  };

  function aplicarLoja() {
    $("loja-nome").textContent = loja.nome;
    $("loja-desc").textContent = loja.descricao;
    $("link-instagram").href = loja.instagram;
    $("link-tiktok").href = loja.tiktok;
    document.title = loja.nome + " — Vitrine Digital";
  }

  function visivel(p) {
    if (filtro === "destaques" && !p.destaque) return false;
    if (filtro === "ofertas" && !p.oferta) return false;
    if ((filtro === "kiwify" || filtro === "shopee") && p.categoria !== filtro) return false;
    if (busca) {
      var texto = (p.nome + " " + p.descricao).toLowerCase();
      if (texto.indexOf(busca) === -1) return false;
    }
    return true;
  }

  function precoHtml(p) {
    if (p.precoPromo) return (p.preco?'<span class="preco-antigo">'+esc(p.preco)+'</span>':"")+esc(p.precoPromo);
    if (!p.preco) return "";
    if (p.preco.toLowerCase().indexOf("a partir de") === 0) {
      return '<span class="apartir">a partir de</span>' + esc(p.preco.slice(11));
    }
    return esc(p.preco);
  }

  var SECOES = [
    { categoria: "kiwify", titulo: "📚 Cursos e Receitas", subtitulo: "Produtos digitais: você recebe o acesso pelo celular, sem esperar entrega." },
    { categoria: "shopee", titulo: "🧡 Achadinhos Shopee", subtitulo: "Produtos físicos: você compra na Shopee e recebe em casa." },
    { categoria: "outros", titulo: "🛍️ Outros achadinhos", subtitulo: "Mais ofertas selecionadas pra você." }
  ];

  function cardHtml(p, oferta) {
    return '<div class="card-foto">' +
        (p.selo ? '<span class="selo">' + esc(p.selo) + "</span>" : "") +
        '<img src="' + esc(p.imagem || "assets/logo.png") + '" alt="' + esc(p.nome) + '" loading="lazy">' +
        '<span class="loja-badge">' + (p.categoria==="shopee"?"🧡 Shopee":p.categoria==="kiwify"?"💚 Kiwify":"🛍️ Loja") + "</span>" +
        (p.video ? '<button type="button" class="btn-video" data-video="'+esc(p.id)+'" aria-label="Assistir vídeo">▶ Vídeo</button>' : "") +
      "</div>" +
      '<div class="card-corpo">' +
        "<h3>" + esc(p.nome) + "</h3>" +
        "<p>" + esc(p.descricao) + "</p>" +
        (p.preco ? '<div class="preco">' + precoHtml(p) + "</div>" : "") +
        '<a class="botao-comprar" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + (oferta?"VER OFERTA":"COMPRAR AGORA") + '</a>' +
      "</div>";
  }

  function renderizar() {
    var of=$("ofertas"); of.innerHTML="";
    if(!busca && filtro==="todos"){
      var dest=produtos.filter(function(p){return p.oferta||p.destaque;});
      if(dest.length){
        var b=document.createElement("section"); b.className="secao-produtos secao-ofertas";
        b.innerHTML='<div class="secao-cabecalho"><h2>🔥 OFERTAS IMPERDÍVEIS</h2><p>Produtos em destaque selecionados pra você.</p></div><div class="grade"></div>';
        var g=b.querySelector(".grade");
        dest.forEach(function(p){var c=document.createElement("article");c.className="card";c.setAttribute("data-id",p.id);c.innerHTML=cardHtml(p,true);g.appendChild(c);});
        of.appendChild(b);
      }
    }
    var secoes = $("secoes");
    secoes.innerHTML = "";
    var achou = 0;
    for (var s = 0; s < SECOES.length; s++) {
      var sec = SECOES[s];
      var itens = [];
      for (var i = 0; i < produtos.length; i++) {
        var p = produtos[i];
        var cat = (p.categoria === "shopee" || p.categoria === "kiwify") ? p.categoria : "outros";
        if (cat === sec.categoria && visivel(p)) itens.push(p);
      }
      if (!itens.length) continue;
      achou += itens.length;
      var bloco = document.createElement("section");
      bloco.className = "secao-produtos secao-" + sec.categoria;
      bloco.innerHTML =
        '<div class="secao-cabecalho"><h2>' + esc(sec.titulo) + "</h2><p>" + esc(sec.subtitulo) + "</p></div>" +
        '<div class="grade"></div>';
      var grade = bloco.querySelector(".grade");
      for (var j = 0; j < itens.length; j++) {
        var card = document.createElement("article");
        card.className = "card";
        card.setAttribute("data-id", itens[j].id);
        card.innerHTML = cardHtml(itens[j]);
        grade.appendChild(card);
      }
      secoes.appendChild(bloco);
    }
    $("vazio").hidden = achou > 0;
    $("titulo-secao").textContent = busca ? 'Resultados para "' + busca + '"' : TITULOS[filtro];
    ligar3D();
  }


  /* Inclinação 3D dos cards seguindo mouse/dedo (só enfeite) */
  function ligar3D() {
    if (!window.PointerEvent) return;
    var cards = document.querySelectorAll(".card");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        card.addEventListener("pointermove", function (ev) {
          var r = card.getBoundingClientRect();
          var x = (ev.clientX - r.left) / r.width - 0.5;
          var y = (ev.clientY - r.top) / r.height - 0.5;
          card.className = "card inclinando";
          card.style.transform = "rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 12) + "deg) translateY(-6px) scale(1.02)";
        });
        function soltar() {
          card.className = "card";
          card.style.transform = "";
        }
        card.addEventListener("pointerleave", soltar);
        card.addEventListener("pointercancel", soltar);
        card.addEventListener("pointerup", soltar);
      })(cards[i]);
    }
  }

  function achar(id) {
    for (var i = 0; i < produtos.length; i++) if (produtos[i].id === id) return produtos[i];
    return null;
  }

  /* Janelinha de detalhe */
  function abrirModal(p, tocarVideo) {
    $("modal-img").src = p.imagem || "assets/logo.png";
    $("modal-img").alt = p.nome;
    var selo = $("modal-selo");
    selo.textContent = p.selo || "";
    selo.style.display = p.selo ? "inline-block" : "none";
    $("modal-nome").textContent = p.nome;
    $("modal-desc").textContent = p.descricao;
    $("modal-preco").innerHTML = precoHtml(p);
    $("modal-comprar").href = p.link;
    $("modal-loja").textContent = p.categoria==="shopee" ? "🧡 Loja: Shopee — produto físico, recebe em casa" : p.categoria==="kiwify" ? "💚 Loja: Kiwify — produto digital, acesso pelo celular" : "🛍️ Loja parceira";
    var va=$("modal-video-area"), vv=$("modal-video");
    if(p.video){ va.hidden=false; if(vv.getAttribute("src")!==p.video) vv.src=p.video; vv.poster=p.imagem||""; if(tocarVideo){ var pr=vv.play(); if(pr&&pr.catch)pr.catch(function(){}); } }
    else { va.hidden=true; vv.pause(); vv.removeAttribute("src"); }
    var tipo = p.categoria === "shopee" ? "fisico" : (/curso/i.test(p.nome + " " + (p.selo || "")) ? "curso" : (/matem/i.test(p.nome) ? "ebook" : "receitas"));
    var passos = tipo === "fisico"
      ? ["Toque em COMPRAR AGORA pra abrir o produto na Shopee.", "Confira o preço e o frete, e finalize a compra na Shopee.", "Pronto: o produto chega na sua casa, com rastreio pelo aplicativo."]
      : tipo === "curso"
      ? ["Toque em COMPRAR AGORA e pague no Pix ou cartão.", "Você recebe o acesso ao curso no seu e-mail.", "Assista às aulas pelo celular, no seu ritmo, e pratique passo a passo."]
      : tipo === "ebook"
      ? ["Toque em COMPRAR AGORA e pague no Pix ou cartão.", "Você recebe o ebook no seu e-mail e na área de membros.", "Baixe o PDF e estude pelo celular, 20 minutinhos por dia."]
      : ["Toque em COMPRAR AGORA e pague no Pix ou cartão.", "Você recebe as receitas no seu e-mail, com acesso imediato.", "Abra pelo celular e faça passo a passo em casa."];
    $("modal-como").innerHTML = passos.map(function (s) { return "<li>" + s + "</li>"; }).join("");
    $("modal-como-nota").textContent = tipo === "fisico"
      ? "Produto físico da Shopee: a entrega é feita pela loja, com rastreio no aplicativo."
      : "Produto digital: nada chega pelos Correios, você acessa pelo celular.";
    $("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function fecharModal() {
    var vv=$("modal-video"); if(vv) vv.pause();
    $("modal").hidden = true;
    document.body.style.overflow = "";
  }

  function cliqueCard(ev) {
    var vb=ev.target;
    if(vb.getAttribute && vb.getAttribute("data-video")){ var pv=achar(vb.getAttribute("data-video")); if(pv) abrirModal(pv,true); return; }
    var alvo = ev.target;
    if (alvo.className && String(alvo.className).indexOf("botao-comprar") !== -1) return; // compra direto
    var card = alvo;
    while (card && !(card.className && String(card.className).indexOf("card") !== -1 && card.getAttribute("data-id"))) {
      card = card.parentNode;
    }
    if (!card) return;
    var p = achar(card.getAttribute("data-id"));
    if (p) abrirModal(p);
  }
  $("secoes").addEventListener("click", cliqueCard);
  $("ofertas").addEventListener("click", cliqueCard);

  var fechadores = document.querySelectorAll("[data-fechar]");
  for (var f = 0; f < fechadores.length; f++) fechadores[f].addEventListener("click", fecharModal);

  /* Busca e categorias */
  $("busca").addEventListener("input", function () {
    busca = this.value.toLowerCase().trim();
    renderizar();
  });
  var chips = document.querySelectorAll(".chip");
  for (var c = 0; c < chips.length; c++) {
    chips[c].addEventListener("click", function () {
      for (var j = 0; j < chips.length; j++) chips[j].className = "chip";
      this.className = "chip ativo";
      filtro = this.getAttribute("data-filtro");
      renderizar();
    });
  }

  /* Toast */
  var toastTimer = null;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* Painel administrativo */
  function senhaAtual() {
    try { return window.localStorage.getItem(CHAVE_SENHA) || SENHA_PADRAO; }
    catch (e) { return SENHA_PADRAO; }
  }
  function abrirAdmin() {
    $("admin").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function fecharAdmin() {
    $("admin").hidden = true;
    document.body.style.overflow = "";
  }
  if (/[?&]admin=1/.test(location.search)) abrirAdmin();
  var fechadoresAdmin = document.querySelectorAll("[data-fechar-admin]");
  for (var a = 0; a < fechadoresAdmin.length; a++) fechadoresAdmin[a].addEventListener("click", fecharAdmin);

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" || ev.keyCode === 27) { fecharModal(); fecharAdmin(); }
  });

  $("form-login").addEventListener("submit", function (ev) {
    ev.preventDefault();
    if ($("login-senha").value === senhaAtual()) {
      $("form-login").hidden = true;
      $("painel").hidden = false;
      preencherLoja();
      renderizarAdmin();
      toast("Bem-vindo, Duu! 👋");
    } else {
      toast("Senha errada 😕");
    }
  });

  function limparForm() {
    $("p-id").value = ""; $("p-nome").value = ""; $("p-desc").value = "";
    $("p-preco").value = ""; $("p-preco-promo").value=""; $("p-video").value=""; $("p-link").value = ""; $("p-selo").value = "";
    $("p-imagem").value = ""; $("p-arquivo").value = "";
    $("p-categoria").value = "kiwify";
    $("p-destaque").checked = false; $("p-oferta").checked = false;
    $("p-preview").hidden = true;
    imagemEnviada = "";
  }
  $("p-cancelar").addEventListener("click", limparForm);

  $("p-arquivo").addEventListener("change", function () {
    var arquivo = this.files && this.files[0];
    if (!arquivo) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      imagemEnviada = leitor.result;
      var prev = $("p-preview");
      prev.src = imagemEnviada;
      prev.hidden = false;
    };
    leitor.readAsDataURL(arquivo);
  });
  $("p-imagem").addEventListener("input", function () {
    if (this.value) {
      imagemEnviada = "";
      var prev = $("p-preview");
      prev.src = this.value;
      prev.hidden = false;
    }
  });

  $("form-produto").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var id = $("p-id").value;
    var dados = {
      id: id || "p" + new Date().getTime(),
      nome: $("p-nome").value.trim(),
      descricao: $("p-desc").value.trim(),
      preco: $("p-preco").value.trim(), precoPromo: $("p-preco-promo").value.trim(), video: $("p-video").value.trim(),
      link: $("p-link").value.trim(),
      categoria: $("p-categoria").value,
      selo: $("p-selo").value.trim(),
      imagem: imagemEnviada || $("p-imagem").value.trim() || "assets/logo.png",
      destaque: $("p-destaque").checked,
      oferta: $("p-oferta").checked
    };
    if (!dados.nome || !dados.link) { toast("Preencha nome e link do produto"); return; }
    var existente = id ? achar(id) : null;
    if (existente) {
      for (var k in dados) existente[k] = dados[k];
      toast("Produto atualizado ✅");
    } else {
      produtos.push(dados);
      toast("Produto adicionado ✅");
    }
    salvar(CHAVE_PRODUTOS, produtos);
    limparForm();
    renderizar();
    renderizarAdmin();
  });

  function renderizarAdmin() {
    var lista = $("lista-admin");
    lista.innerHTML = "";
    for (var i = 0; i < produtos.length; i++) {
      (function (p) {
        var li = document.createElement("li");
        li.innerHTML =
          '<img src="' + esc(p.imagem || "assets/logo.png") + '" alt="">' +
          '<div class="info"><b>' + esc(p.nome) + "</b><span>" +
            esc(p.categoria) + (p.preco ? " • " + esc(p.preco) : "") +
            (p.destaque ? " • ⭐" : "") + (p.oferta ? " • 🔥" : "") +
          "</span></div>";
        var btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", function () {
          $("p-id").value = p.id; $("p-nome").value = p.nome;
          $("p-desc").value = p.descricao; $("p-preco").value = p.preco || ""; $("p-preco-promo").value=p.precoPromo||""; $("p-video").value=p.video||"";
          $("p-link").value = p.link; $("p-categoria").value = p.categoria;
          $("p-selo").value = p.selo || "";
          $("p-destaque").checked = !!p.destaque; $("p-oferta").checked = !!p.oferta;
          if (p.imagem && p.imagem.indexOf("data:") === 0) {
            imagemEnviada = p.imagem; $("p-imagem").value = "";
          } else {
            imagemEnviada = ""; $("p-imagem").value = p.imagem || "";
          }
          var prev = $("p-preview");
          prev.src = p.imagem || "assets/logo.png";
          prev.hidden = false;
          toast("Editando: " + p.nome);
        });
        var btnExcluir = document.createElement("button");
        btnExcluir.type = "button";
        btnExcluir.className = "excluir";
        btnExcluir.textContent = "Excluir";
        btnExcluir.addEventListener("click", function () {
          if (!window.confirm('Excluir "' + p.nome + '" da vitrine?')) return;
          produtos = produtos.filter(function (x) { return x.id !== p.id; });
          salvar(CHAVE_PRODUTOS, produtos);
          renderizar();
          renderizarAdmin();
          toast("Produto excluído");
        });
        li.appendChild(btnEditar);
        li.appendChild(btnExcluir);
        lista.appendChild(li);
      })(produtos[i]);
    }
  }

  function preencherLoja() {
    $("l-nome").value = loja.nome;
    $("l-desc").value = loja.descricao;
    $("l-instagram").value = loja.instagram;
    $("l-tiktok").value = loja.tiktok;
  }
  $("form-loja").addEventListener("submit", function (ev) {
    ev.preventDefault();
    loja = {
      nome: $("l-nome").value.trim() || LOJA_PADRAO.nome,
      descricao: $("l-desc").value.trim(),
      instagram: $("l-instagram").value.trim(),
      tiktok: $("l-tiktok").value.trim()
    };
    salvar(CHAVE_LOJA, loja);
    aplicarLoja();
    toast("Dados da loja salvos ✅");
  });

  $("exportar").addEventListener("click", function () {
    var conteudo = JSON.stringify({ loja: loja, produtos: produtos }, null, 2);
    var blob = new Blob([conteudo], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "produtos-vitrine-duu.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("Backup baixado ⬇");
  });

  $("importar").addEventListener("change", function () {
    var arquivo = this.files && this.files[0];
    if (!arquivo) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      try {
        var dados = JSON.parse(leitor.result);
        var lista = dados.produtos || dados;
        if (!lista || typeof lista.length !== "number") throw new Error("formato");
        produtos = lista;
        if (dados.loja) loja = dados.loja;
        salvar(CHAVE_PRODUTOS, produtos);
        salvar(CHAVE_LOJA, loja);
        aplicarLoja();
        renderizar();
        renderizarAdmin();
        preencherLoja();
        toast("Produtos importados ✅");
      } catch (e) {
        toast("Arquivo inválido 😕");
      }
    };
    leitor.readAsText(arquivo);
    this.value = "";
  });

  $("resetar").addEventListener("click", function () {
    if (!window.confirm("Restaurar os produtos padrão? Suas alterações neste aparelho serão apagadas.")) return;
    produtos = PRODUTOS_PADRAO.slice();
    loja = LOJA_PADRAO;
    salvar(CHAVE_PRODUTOS, produtos);
    salvar(CHAVE_LOJA, loja);
    aplicarLoja();
    renderizar();
    renderizarAdmin();
    preencherLoja();
    toast("Vitrine restaurada ✅");
  });

  $("form-senha").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var nova = $("nova-senha").value.trim();
    if (nova.length < 4) { toast("Senha precisa de pelo menos 4 caracteres"); return; }
    try { window.localStorage.setItem(CHAVE_SENHA, nova); } catch (e) {}
    $("nova-senha").value = "";
    toast("Senha trocada ✅");
  });

  aplicarLoja();

  renderizar();
})();
