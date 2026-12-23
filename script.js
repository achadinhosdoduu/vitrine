/* Achadinhos & Ofertas — vitrine Shopee
   Para trocar os produtos que TODO MUNDO vê no site publicado,
   edite a lista PRODUTOS_PADRAO abaixo e publique de novo.
   Versão pública sem painel administrativo: produtos fixos no código. */
(function () {
  "use strict";

  var PRODUTOS_PADRAO = [
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "curso-nails-express",
        "nome": "Curso Nails Express",
        "descricao": "Curso online de unhas passo a passo pra aprender do zero e atender clientes. É curso, você aprende a fazer.",
        "preco": "a partir de R$ 9,90",
        "link": "https://pay.kiwify.com.br/HShIxeT?afid=InzHnrX7",
        "imagem": "assets/nails.jpg?v=7",
        "categoria": "kiwify",
        "subcategoria": "beleza-curso",
        "selo": "Curso online",
        "destaque": true,
        "oferta": true,
        "formato": "curso"
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "panetone-lucrativo",
        "nome": "Panetone Lucrativo",
        "descricao": "Ebook de receitas de panetone artesanal pra fazer em casa e vender no Natal, com bônus de brigadeiro gourmet e balas de coco.",
        "preco": "R$ 17,90",
        "link": "https://pay.kiwify.com.br/TUkVrgQ?afid=8nZIi3p5",
        "imagem": "assets/panetone.jpg?v=7",
        "categoria": "kiwify",
        "subcategoria": "culinaria-ebook",
        "selo": "Ebook de receitas",
        "destaque": true,
        "oferta": true,
        "formato": "ebook"
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "amigurumi-criativo",
        "nome": "Amigurumi Criativo",
        "descricao": "Receitas de amigurumi passo a passo pra fazer peças de crochê. R$ 10,00 é o plano básico; há outras opções na página.",
        "preco": "a partir de R$ 10,00",
        "link": "https://kiwify.app/rluZR1N?afid=dbXGrRXe",
        "imagem": "assets/amigurumi.jpg?v=7",
        "categoria": "kiwify",
        "subcategoria": "artesanato-receitas",
        "selo": "Receitas digitais",
        "destaque": true,
        "oferta": true,
        "formato": "receitas"
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "donuts-americanos",
        "nome": "Super Receitas Donuts Americanos",
        "descricao": "30 receitas de donuts americanos fofinhos igual de confeitaria, feitos em casa, + bônus.",
        "preco": "R$ 39,90",
        "link": "https://kiwify.app/sQpE6eT?afid=V18YHmmw",
        "imagem": "assets/donuts.jpg?v=7",
        "categoria": "kiwify",
        "subcategoria": "culinaria-receitas",
        "selo": "Receitas digitais",
        "destaque": false,
        "oferta": false,
        "formato": "receitas"
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "creatina-dark-lab-300g",
        "nome": "Creatina Dark Lab 300g",
        "descricao": "Creatina monohidratada pura, pote de 300g. Produto físico: você compra na Shopee e recebe em casa.",
        "preco": "R$ 39,90",
        "precoCupom": "R$ 35,91",
        "vendidos": "100 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/5VXkmg1uV7",
        "imagem": "assets/creatina.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "fitness",
        "selo": "Mais procurado",
        "destaque": true,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "smartwatch-d20",
        "nome": "Smartwatch D20",
        "descricao": "Relógio inteligente D20 pra acompanhar notificações e sua rotina. Produto físico da Shopee.",
        "preco": "R$ 24,49",
        "precoCupom": "R$ 22,04",
        "vendidos": "90 mil+",
        "nota": "4,4",
        "link": "https://s.shopee.com.br/8AYWJy2yTE",
        "imagem": "assets/smartwatch-d20.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "eletronicos",
        "selo": "Mais procurado",
        "destaque": true,
        "oferta": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "calca-jeans-skinny",
        "nome": "Calça Jeans Skinny Masculina",
        "descricao": "Calça jeans skinny masculina com lycra, 1 peça. Confira cores e tamanhos na Shopee. Produto físico.",
        "preco": "R$ 59,99",
        "precoCupom": "R$ 49,94",
        "vendidos": "20 mil+",
        "nota": "4,8",
        "link": "https://s.shopee.com.br/8Krz948NDF",
        "imagem": "assets/calca-jeans.jpg?v=20",
        "categoria": "shopee",
        "subcategoria": "moda",
        "selo": "Novidade",
        "destaque": true,
        "oferta": false,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "fone-tws-y39",
        "nome": "Fone TWS Y39",
        "descricao": "Fone sem fio TWS pra música, vídeos e chamadas no dia a dia. Produto físico da Shopee.",
        "preco": "R$ 33,15",
        "precoCupom": "R$ 27,31",
        "vendidos": "10 mil+",
        "nota": "5,0",
        "link": "https://s.shopee.com.br/LpezReUkr",
        "imagem": "assets/fone-tws-y39.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "eletronicos",
        "selo": "Mais procurado",
        "destaque": true,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "mini-processador-700ml",
        "nome": "Mini Processador 700ml",
        "descricao": "Mini processador de 700ml pra ajudar no preparo rápido na cozinha. Produto físico da Shopee.",
        "preco": "R$ 59,59",
        "precoCupom": "R$ 53,63",
        "vendidos": "5 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/115LmqFVEM",
        "imagem": "assets/mini-processador.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "casa-cozinha",
        "selo": "Casa e cozinha",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "kit-organizadores-acrilico",
        "nome": "Kit Organizadores Acrílico",
        "descricao": "Kit de organizadores de acrílico pra deixar maquiagem, banheiro ou mesa em ordem. Produto físico da Shopee.",
        "preco": "R$ 44,90",
        "precoCupom": "R$ 40,41",
        "vendidos": "2 mil+",
        "nota": "4,7",
        "link": "https://s.shopee.com.br/5qAbXoUlGM",
        "imagem": "assets/organizadores-acrilico.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "casa-cozinha",
        "selo": "Casa e cozinha",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "bermuda-cargo",
        "nome": "Bermuda Cargo Masculina 6 Bolsos",
        "descricao": "Bermuda cargo masculina de sarja com 6 bolsos. Confira cores e tamanhos na Shopee. Produto físico.",
        "preco": "R$ 56,96",
        "precoCupom": "R$ 51,26",
        "vendidos": "3 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/70McsRRgus",
        "imagem": "assets/bermuda-cargo.jpg?v=20",
        "categoria": "shopee",
        "subcategoria": "moda",
        "selo": "Novidade",
        "destaque": false,
        "oferta": false,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "luminaria-led-sensor",
        "nome": "Luminária LED com Sensor 60cm",
        "descricao": "Luminária LED recarregável de 60cm com sensor de movimento, pra armário, corredor e escada. Produto físico da Shopee.",
        "preco": "R$ 39,99",
        "precoCupom": "R$ 35,99",
        "vendidos": "4 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/3B9uJOBQ1K",
        "imagem": "assets/luminaria-led.jpg?v=20",
        "categoria": "shopee",
        "subcategoria": "casa-cozinha",
        "selo": "Novidade",
        "destaque": false,
        "oferta": false,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "suporte-parede-multifuncional",
        "nome": "Suporte de Parede Multifuncional",
        "descricao": "Suporte de parede pra celular e controle remoto, ajuda a organizar e carregar. Confira a fixação na página do produto. Produto físico.",
        "preco": "R$ 9,89",
        "precoCupom": "R$ 8,90",
        "vendidos": "100 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/AUwV2snZ5P",
        "imagem": "assets/suporte-parede.jpg?v=20",
        "categoria": "shopee",
        "subcategoria": "casa-cozinha",
        "selo": "Novidade",
        "destaque": false,
        "oferta": true,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "chinelo-bandeirinha",
        "nome": "Chinelo Bandeirinha Unissex",
        "descricao": "Chinelo de dedo unissex pro dia a dia e verão. Confira cores e numeração na Shopee. Produto físico.",
        "preco": "R$ 19,90",
        "precoCupom": "R$ 17,91",
        "vendidos": "100 mil+",
        "nota": "4,7",
        "link": "https://s.shopee.com.br/6fjmTqbM86",
        "imagem": "assets/chinelo-bandeirinha.jpg?v=20",
        "categoria": "shopee",
        "subcategoria": "moda",
        "selo": "Novidade",
        "destaque": false,
        "oferta": true,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "chave-fenda-inducao",
        "nome": "Chave de Fenda Magnética com Indução",
        "descricao": "Chave de fenda magnética com caneta de indução pra pequenos reparos. Confira os detalhes na Shopee. Produto físico.",
        "preco": "R$ 13,99",
        "precoCupom": "R$ 12,59",
        "vendidos": "7 mil+",
        "nota": "4,8",
        "link": "https://s.shopee.com.br/907hG8wn1F",
        "imagem": "assets/chave-fenda.jpg?v=21",
        "categoria": "shopee",
        "subcategoria": "ferramentas",
        "selo": "Novidade",
        "destaque": false,
        "oferta": false,
        "novidade": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "suporte-carro-celular",
        "nome": "Suporte Carro Celular",
        "descricao": "Suporte de celular para carro, prático pra navegação e chamadas. Produto físico da Shopee.",
        "preco": "R$ 25,00",
        "precoCupom": "R$ 22,50",
        "vendidos": "161",
        "nota": "4,8",
        "link": "https://s.shopee.com.br/7pvfvdEyUk",
        "imagem": "assets/suporte-carro.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "acessorios",
        "selo": "Acessórios",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "camiseta-oversized",
        "nome": "Camiseta Oversized",
        "descricao": "Camiseta oversized de estilo streetwear. Confira tamanhos e cores na Shopee. Produto físico.",
        "preco": "R$ 46,99",
        "precoCupom": "R$ 42,29",
        "vendidos": "149",
        "nota": "4,7",
        "link": "https://s.shopee.com.br/7VIpX9hT0a",
        "imagem": "assets/camiseta-oversized.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "moda",
        "selo": "Moda",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "cabo-carregador-4em1",
        "nome": "Cabo Carregador 4 em 1",
        "descricao": "Cabo carregador 4 em 1 pra carregar diferentes aparelhos com um só cabo. Produto físico da Shopee.",
        "preco": "R$ 19,90",
        "precoCupom": "R$ 17,91",
        "vendidos": "93",
        "nota": "4,8",
        "link": "https://s.shopee.com.br/1gL2aLNhG6",
        "imagem": "assets/cabo-4em1.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "acessorios",
        "selo": "Acessórios",
        "destaque": false,
        "oferta": true
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "caixa-som-k12-karaoke",
        "nome": "Caixa de Som K12 Karaokê",
        "descricao": "Caixa de som K12 estilo karaokê pra animar festas e encontros. Produto físico da Shopee.",
        "preco": "R$ 42,90",
        "precoCupom": "R$ 38,61",
        "vendidos": "13",
        "nota": "5,0",
        "link": "https://s.shopee.com.br/4B2NYWpQK4",
        "imagem": "assets/caixa-som-k12.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "eletronicos",
        "selo": "Eletrônicos",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "tenis-hertz",
        "nome": "Tênis Hertz",
        "descricao": "Tênis Hertz pra compor o visual do dia a dia. Confira tamanhos e cores na Shopee. Produto físico.",
        "preco": "R$ 109,65",
        "precoCupom": "R$ 93,75",
        "vendidos": "5 mil+",
        "nota": "4,9",
        "link": "https://s.shopee.com.br/5AuukoVuFj",
        "imagem": "assets/tenis-hertz.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "moda",
        "selo": "Moda",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "garrafa-2l-motivacional",
        "nome": "Garrafa 2L Motivacional",
        "descricao": "Garrafa grande de 2 litros pra acompanhar seu treino e sua hidratação no dia a dia. Produto físico da Shopee.",
        "preco": "R$ 34,99",
        "precoCupom": "R$ 31,49",
        "vendidos": "4",
        "link": "https://s.shopee.com.br/6AnRw7WlfU",
        "imagem": "assets/garrafa-2l.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "fitness",
        "selo": "Fitness",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "escova-secadora-3em1",
        "nome": "Escova Secadora 3 em 1",
        "descricao": "Escova secadora 3 em 1 pra secar e modelar o cabelo em casa. Produto físico da Shopee.",
        "preco": "R$ 69,99",
        "precoCupom": "R$ 62,99",
        "vendidos": "3",
        "link": "https://s.shopee.com.br/3LTGZGU88R",
        "imagem": "assets/escova-secadora.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "beleza",
        "selo": "Beleza",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "serum-vitamina-c",
        "nome": "Sérum Vitamina C",
        "descricao": "Sérum de vitamina C pra sua rotina de cuidados com a pele. Produto físico da Shopee.",
        "preco": "R$ 29,99",
        "precoCupom": "R$ 26,45",
        "vendidos": "0",
        "link": "https://s.shopee.com.br/5frBLbblvE",
        "imagem": "assets/serum-vitamina-c.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "beleza",
        "selo": "Beleza",
        "destaque": false,
        "oferta": false
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "carregador-portatil-inducao",
        "nome": "Carregador Portátil Indução",
        "descricao": "Carregador portátil por indução pra manter o celular carregado fora de casa. Produto físico da Shopee.",
        "preco": "R$ 31,79",
        "link": "https://s.shopee.com.br/5AuukPbbaH",
        "imagem": "assets/carregador-inducao.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "eletronicos",
        "selo": "Eletrônicos",
        "destaque": false,
        "oferta": false,
        "esgotado": true,
        "esgotadoNota": "Variação 5000mAh esgotada no momento"
    },
    {
        "precoConferido": "20/12/2026",
        "ativo": true,
        "id": "mop-giratorio-inox",
        "nome": "Mop Giratório Inox",
        "descricao": "Mop giratório inox pra facilitar a limpeza da casa. Produto físico da Shopee.",
        "preco": "R$ 65,90",
        "link": "https://s.shopee.com.br/8KrwWMQr7V",
        "imagem": "assets/mop-giratorio.jpg?v=7",
        "categoria": "shopee",
        "subcategoria": "casa-cozinha",
        "selo": "Casa e cozinha",
        "destaque": false,
        "oferta": false,
        "esgotado": true,
        "esgotadoNota": "Esgotado no momento"
    }
];

  PRODUTOS_PADRAO.forEach(function (p) { if (!p.precoConferido) p.precoConferido = PRECO_CONFERIDO_PADRAO; if (p.ativo == null) p.ativo = true; });

  var LOJA_PADRAO = {
    nome: "Achadinhos & Ofertas",
    descricao: "Achadinhos e ofertas da Shopee selecionados pra você"
  };

  var PRECO_CONFERIDO_PADRAO = "20/12/2026";

  function $(id) { return document.getElementById(id); }
  function esc(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Produtos salvos em versões antigas podem vir incompletos, com campos
     faltando ou categoria em outro formato. Normaliza e completa com os
     produtos padrão que faltarem, pra grade nunca abrir vazia. */
  function normalizarProdutos(lista) {
    if (!lista || typeof lista.length !== "number" || !lista.length) return null;
    var validos = [];
    for (var i = 0; i < lista.length; i++) {
      var p = lista[i];
      if (!p || typeof p !== "object" || !p.nome || !p.link) continue;
      p.id = String(p.id || ("p" + i));
      p.nome = String(p.nome);
      p.descricao = String(p.descricao || "");
      p.preco = p.preco == null ? "" : String(p.preco);
      p.precoPromo = p.precoPromo == null ? "" : String(p.precoPromo);
      p.video = p.video == null ? "" : String(p.video);
      p.imagem = p.imagem == null ? "" : String(p.imagem);
      p.selo = p.selo == null ? "" : String(p.selo);
      p.precoConferido = p.precoConferido == null ? PRECO_CONFERIDO_PADRAO : String(p.precoConferido);
      p.ativo = p.ativo !== false;
      p.esgotado = p.esgotado === true;
      p.novidade = p.novidade === true;
      p.precoCupom = p.precoCupom == null ? "" : String(p.precoCupom);
      p.vendidos = p.vendidos == null ? "" : String(p.vendidos);
      p.nota = p.nota == null ? "" : String(p.nota);
      delete p.comissao;
      p.subcategoria = String(p.subcategoria || "").toLowerCase().trim();
      p.categoria = String(p.categoria || "").toLowerCase().trim();
      if (p.categoria !== "shopee" && p.categoria !== "kiwify") {
        p.categoria = /kiwify/i.test(p.link) ? "kiwify" : "shopee";
      }
      validos.push(p);
    }
    return validos.length ? validos : null;
  }
  var produtos = normalizarProdutos(PRODUTOS_PADRAO.slice()) || [];
  var loja = LOJA_PADRAO;
  /* Abertura sempre em "Todos": nenhum filtro/busca salvo pode esconder produtos. */
  var filtros = { shopee: "todos", kiwify: "todos" };
  var abaAtual = "todos"; /* menu superior: todos | shopee | kiwify */
  var buscas = { shopee: "", kiwify: "" };


  function aplicarLoja() {
    /* Null-safe: um elemento faltando nunca pode travar a renderização. */
    var nome = $("loja-nome"), desc = $("loja-desc");
    if (nome) nome.innerHTML = esc(loja.nome).replace("&amp;", '<span class="e-comercial">&amp;</span>');
    if (desc) desc.textContent = loja.descricao;
    document.title = loja.nome + " — Ofertas da Shopee";
  }

  function tipoDigital(p) {
    var sub = p.subcategoria || "";
    if (sub === "cursos" || /curso$/.test(sub)) return "cursos";
    if (sub === "ebooks" || /ebook$/.test(sub)) return "ebooks";
    if (sub === "receitas" || /receitas$/.test(sub)) return "receitas";
    if (sub === "treinamentos" || sub === "materiais" || sub === "outros-digitais") return sub;
    var texto = (p.nome + " " + (p.selo || "")).toLowerCase();
    if (/curso/.test(texto)) return "cursos";
    if (/ebook/.test(texto)) return "ebooks";
    if (/receita/.test(texto)) return "receitas";
    return "";
  }

  function semAcento(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function visivel(p, area) {
    if (p.ativo === false) return false;
    var filtro = filtros[area] || "todos";
    if (filtro === "destaques" && !p.destaque) return false;
    if (filtro === "ofertas" && !p.oferta) return false;
    if (filtro === "ofertas-novidades" && !(p.oferta || p.novidade)) return false;
    if (area === "shopee" && ["eletronicos","casa-cozinha","fitness","beleza","acessorios","moda","ferramentas"].indexOf(filtro) !== -1 && p.subcategoria !== filtro) return false;
    if (area === "kiwify" && ["cursos","ebooks","receitas","treinamentos","materiais","outros-digitais"].indexOf(filtro) !== -1 && tipoDigital(p) !== filtro) return false;
    var busca = buscas[area] || "";
    if (busca) {
      var texto = semAcento(p.nome + " " + p.descricao + " " + (p.subcategoria || "") + " " + (p.selo || "") + " " + p.categoria);
      if (texto.indexOf(semAcento(busca)) === -1) return false;
    }
    return true;
  }

  function metaHtml(p) {
    var partes = [];
    if (p.nota) partes.push("★ " + esc(p.nota));
    if (p.vendidos !== "" && p.vendidos != null) {
      partes.push(p.vendidos === "0" ? "ainda sem vendas no anúncio" : esc(p.vendidos) + " vendidos");
    }
    return partes.length ? '<div class="card-meta">' + partes.join(" • ") + "</div>" : "";
  }
  function botaoTexto(p) {
    if (p.categoria === "shopee") return "Ver oferta";
    if (p.formato === "curso" || tipoDigital(p) === "cursos") return "Acessar curso";
    if (p.formato === "ebook" || tipoDigital(p) === "ebooks") return "Ver ebook";
    if (p.formato === "receitas" || tipoDigital(p) === "receitas") return "Ver receitas";
    return "Acessar produto digital";
  }
  function botaoHtml(p) {
    if (p.esgotado) return '<span class="botao-esgotado" aria-disabled="true">Esgotado no momento</span>';
    return '<a class="botao-comprar' + (p.categoria === "kiwify" ? " botao-kiwify" : "") + '" href="' + esc(p.link) + '" target="_blank" rel="noopener sponsored">' + botaoTexto(p) + "</a>";
  }

  function precoHtml(p) {
    if (p.precoPromo) return (p.preco?'<span class="preco-antigo">'+esc(p.preco)+'</span>':"")+esc(p.precoPromo);
    if (!p.preco) return "";
    if (p.preco.toLowerCase().indexOf("a partir de") === 0) {
      return '<span class="apartir">a partir de</span>' + esc(p.preco.slice(11));
    }
    return esc(p.preco);
  }


  function cardHtml(p) {
    var fisico = p.categoria === "shopee";
    return '<div class="card-foto">' +
        (p.selo ? '<span class="selo">' + esc(p.selo) + "</span>" : "") +
        (p.esgotado ? '<span class="badge-esgotado">Esgotado</span>' : "") +
        '<img src="' + esc(p.imagem || "assets/logo.jpg") + '" alt="' + esc(p.nome) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'assets/logo.jpg?v=7\'">' +
        '<span class="loja-badge ' + (fisico ? "badge-shopee" : "badge-kiwify") + '">' + (fisico ? "Shopee • físico" : "Kiwify • digital") + "</span>" +
        (p.video ? '<button type="button" class="btn-video" data-video="'+esc(p.id)+'" aria-label="Assistir vídeo">▶ Vídeo</button>' : "") +
      "</div>" +
      '<div class="card-corpo">' +
        "<h3>" + esc(p.nome) + "</h3>" +
        "<p>" + esc(p.descricao) + "</p>" +
        metaHtml(p) +
        (p.preco ? '<div class="preco">' + precoHtml(p) + "</div>" : "") +
        (p.precoCupom && !p.esgotado ? '<div class="preco-cupom">' + esc(p.precoCupom) + " com cupom, pode variar</div>" : "") +
        (p.esgotado && p.esgotadoNota ? '<div class="preco-conferido">' + esc(p.esgotadoNota) + " (conferido em 20/12/2026)</div>" : "") +
        (p.preco ? '<div class="preco-conferido">Preço conferido em ' + esc(p.precoConferido || PRECO_CONFERIDO_PADRAO) + " • pode mudar na loja</div>" : "") +
        botaoHtml(p) +
      "</div>";
  }

  function criarCard(p) {
    var card = document.createElement("article");
    card.className = "card" + (p.esgotado ? " esgotado" : "");
    card.setAttribute("data-id", p.id);
    card.innerHTML = cardHtml(p);
    return card;
  }
  function renderizarFileira(id, area, criterio) {
    var el = $(id);
    if (!el) return;
    el.innerHTML = "";
    produtos.forEach(function (p) {
      if (p.categoria !== area || p.ativo === false || p.esgotado) return;
      if (!criterio(p)) return;
      el.appendChild(criarCard(p));
    });
  }

  function renderizarArea(area) {
    var grade = $("grade-" + area);
    if (!grade) return 0;
    grade.innerHTML = "";
    var achou = 0;
    for (var i = 0; i < produtos.length; i++) {
      var p = produtos[i];
      if (p.categoria !== area || !visivel(p, area)) continue;
      achou++;
      grade.appendChild(criarCard(p));
    }
    var vazioArea = $("vazio-" + area);
    if (vazioArea) vazioArea.hidden = achou > 0;
    return achou;
  }

  /* Menu superior TODOS/SHOPEE/KIWIFY: mostra só a(s) área(s) da aba,
     sem misturar plataformas. Subcategorias de cada área continuam valendo. */
  function aplicarAba() {
    var secShopee = $("area-shopee"), secKiwify = $("area-kiwify"), outros = $("secoes-outros"), home = $("home");
    if (home) home.hidden = abaAtual !== "todos";
    if (secShopee) secShopee.hidden = abaAtual === "kiwify";
    if (secKiwify) secKiwify.hidden = abaAtual === "shopee";
    if (outros) outros.hidden = abaAtual !== "todos";
    var botoes = document.querySelectorAll(".aba[data-aba]");
    for (var i = 0; i < botoes.length; i++) {
      var ativo = botoes[i].getAttribute("data-aba") === abaAtual;
      botoes[i].className = "aba aba-" + botoes[i].getAttribute("data-aba") + (ativo ? " ativo" : "");
      botoes[i].setAttribute("aria-pressed", ativo ? "true" : "false");
    }
    var nShopee = 0, nKiwify = 0;
    produtos.forEach(function (p) {
      if (p.ativo === false) return;
      if (p.categoria === "shopee") nShopee++;
      else if (p.categoria === "kiwify") nKiwify++;
    });
    var ct = $("cont-todos"), cs = $("cont-shopee"), ck = $("cont-kiwify");
    if (ct) ct.textContent = (nShopee + nKiwify) + " produtos";
    if (cs) cs.textContent = nShopee + " físicos";
    if (ck) ck.textContent = nKiwify + " digitais";
  }

  function renderizar() {
    var nShopee = renderizarArea("shopee");
    var nKiwify = renderizarArea("kiwify");
    var total = (abaAtual === "shopee" ? nShopee : abaAtual === "kiwify" ? nKiwify : nShopee + nKiwify);
    aplicarAba();
    var outros = $("secoes-outros");
    if (!outros) return;
    outros.innerHTML = "";
    var itensOutros = abaAtual !== "todos" ? [] : produtos.filter(function (p) {
      return p.categoria !== "shopee" && p.categoria !== "kiwify" && visivel(p, "outros");
    });
    if (itensOutros.length) {
      var bloco = document.createElement("section");
      bloco.className = "secao-produtos secao-outros";
      bloco.innerHTML = '<div class="secao-cabecalho"><h2>🛍️ Outros achadinhos</h2><p>Mais ofertas selecionadas pra você.</p></div><div class="grade"></div>';
      var grade = bloco.querySelector(".grade");
      itensOutros.forEach(function (p) { grade.appendChild(criarCard(p)); });
      outros.appendChild(bloco);
      total += itensOutros.length;
    }
    var vazio = $("vazio");
    if (vazio) vazio.hidden = total > 0;
    renderizarFileira("fileira-destaques-shopee", "shopee", function (p) { return p.destaque; });
    renderizarFileira("fileira-novidades-shopee", "shopee", function (p) { return p.novidade; });
    renderizarFileira("fileira-oportunidades-shopee", "shopee", function (p) { return p.oferta; });
    renderizarFileira("fileira-destaques-kiwify", "kiwify", function (p) { return p.destaque; });
  }

  function achar(id) {
    for (var i = 0; i < produtos.length; i++) if (produtos[i].id === id) return produtos[i];
    return null;
  }

  /* Janelinha de detalhe */
  function abrirModal(p, tocarVideo) {
    $("modal-img").src = p.imagem || "assets/logo.jpg";
    $("modal-img").alt = p.nome;
    var selo = $("modal-selo");
    selo.textContent = p.selo || "";
    selo.style.display = p.selo ? "inline-block" : "none";
    $("modal-nome").textContent = p.nome;
    $("modal-desc").textContent = p.descricao;
    $("modal-preco").innerHTML = precoHtml(p);
    var mm = $("modal-meta"); if (mm) mm.innerHTML = metaHtml(p).replace(/<\/?div[^>]*>/g, "");
    var mc = $("modal-cupom"); if (mc) mc.textContent = (p.precoCupom && !p.esgotado) ? (p.precoCupom + " com cupom, pode variar") : (p.esgotado && p.esgotadoNota ? p.esgotadoNota + " (conferido em 20/12/2026)" : "");
    var mpc = $("modal-preco-conferido");
    if (mpc) mpc.textContent = p.preco ? ("Preço conferido em " + (p.precoConferido || PRECO_CONFERIDO_PADRAO) + " • pode mudar na loja oficial.") : "";
    var btnModal = $("modal-comprar");
    btnModal.textContent = p.esgotado ? "Esgotado no momento" : botaoTexto(p);
    btnModal.className = p.esgotado ? "botao-esgotado" : ("botao-comprar" + (p.categoria === "kiwify" ? " botao-kiwify" : ""));
    if (p.esgotado) { btnModal.removeAttribute("href"); }
    else { btnModal.href = p.link; btnModal.rel = "noopener sponsored"; btnModal.target = "_blank"; }
    $("modal-loja").textContent = p.categoria==="shopee" ? "Loja: Shopee — produto físico, recebe em casa" : p.categoria==="kiwify" ? "Loja: Kiwify — produto digital, acesso pelo celular" : "🛍️ Loja parceira";
    var va=$("modal-video-area"), vv=$("modal-video");
    if(p.video){ va.hidden=false; if(vv.getAttribute("src")!==p.video) vv.src=p.video; vv.poster=p.imagem||""; if(tocarVideo){ var pr=vv.play(); if(pr&&pr.catch)pr.catch(function(){}); } }
    else { va.hidden=true; vv.pause(); vv.removeAttribute("src"); }
    var tipo = p.categoria === "shopee" ? "fisico" : (/curso/i.test(p.nome + " " + (p.selo || "")) ? "curso" : (/matem/i.test(p.nome) ? "ebook" : "receitas"));
    var passos = tipo === "fisico"
      ? ["Toque em Ver oferta pra abrir o produto na Shopee.", "Confira o preço e o frete, e finalize a compra na Shopee.", "Pronto: o produto chega na sua casa, com rastreio pelo aplicativo."]
      : tipo === "curso"
      ? ["Toque no botão do produto e pague no Pix ou cartão na Kiwify.", "Você recebe o acesso ao curso no seu e-mail.", "Assista às aulas pelo celular, no seu ritmo, e pratique passo a passo."]
      : tipo === "ebook"
      ? ["Toque no botão do produto e pague no Pix ou cartão na Kiwify.", "Você recebe o ebook no seu e-mail e na área de membros.", "Baixe o PDF e estude pelo celular, 20 minutinhos por dia."]
      : ["Toque no botão do produto e pague no Pix ou cartão na Kiwify.", "Você recebe as receitas no seu e-mail, com acesso imediato.", "Abra pelo celular e faça passo a passo em casa."];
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
    if (alvo.className && (String(alvo.className).indexOf("botao-comprar") !== -1 || String(alvo.className).indexOf("botao-esgotado") !== -1)) return; // compra direto
    var card = alvo;
    while (card && !(card.className && String(card.className).indexOf("card") !== -1 && card.getAttribute("data-id"))) {
      card = card.parentNode;
    }
    if (!card) return;
    var p = achar(card.getAttribute("data-id"));
    if (p) abrirModal(p);
  }
  document.querySelector("main").addEventListener("click", cliqueCard);

  var fechadores = document.querySelectorAll("[data-fechar]");
  for (var f = 0; f < fechadores.length; f++) fechadores[f].addEventListener("click", fecharModal);

  /* Busca independente por área */
  ["shopee", "kiwify"].forEach(function (area) {
    var campo = $("busca-" + area);
    if (!campo) return;
    campo.addEventListener("input", function () {
      buscas[area] = this.value.toLowerCase().trim();
      renderizar();
    });
  });
  /* Portas de entrada da home */
  var portas = document.querySelectorAll(".porta[data-ir]");
  for (var pt = 0; pt < portas.length; pt++) {
    portas[pt].addEventListener("click", function () {
      abaAtual = this.getAttribute("data-ir");
      renderizar();
      var alvo = $("area-" + abaAtual);
      if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  var chips = document.querySelectorAll(".chip[data-area]");
  for (var c = 0; c < chips.length; c++) {
    chips[c].addEventListener("click", function () {
      var area = this.getAttribute("data-area");
      var irmaos = document.querySelectorAll('.chip[data-area="' + area + '"]');
      if (this.disabled) return;
      for (var j = 0; j < irmaos.length; j++) irmaos[j].className = "chip" + (irmaos[j].disabled ? " chip-breve" : "");
      this.className = "chip ativo";
      filtros[area] = this.getAttribute("data-filtro");
      renderizar();
    });
  }

  /* Menu superior TODOS/SHOPEE/KIWIFY */
  var abas = document.querySelectorAll(".aba[data-aba]");
  for (var b = 0; b < abas.length; b++) {
    abas[b].addEventListener("click", function () {
      abaAtual = this.getAttribute("data-aba");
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

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" || ev.keyCode === 27) fecharModal();
  });

  /* Inicialização: força "Todos" nas duas áreas, limpa a busca e renderiza
     já na abertura — sem depender de clique nem de filtro salvo. */
  function iniciar() {
    filtros = { shopee: "todos", kiwify: "todos" };
    abaAtual = "todos";
    buscas = { shopee: "", kiwify: "" };
    ["busca-shopee", "busca-kiwify"].forEach(function (id) { var c = $(id); if (c) c.value = ""; });
    var todosChips = document.querySelectorAll(".chip[data-area]");
    for (var i = 0; i < todosChips.length; i++) {
      var ativo = todosChips[i].getAttribute("data-filtro") === "todos";
      todosChips[i].className = (ativo ? "chip ativo" : "chip") + (todosChips[i].disabled ? " chip-breve" : "");
    }
    try { aplicarLoja(); } catch (e) {}
    renderizar();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
  /* iPhone/Safari pode restaurar a página do cache (bfcache) sem rodar o
     script de novo; garante a grade cheia também nesse retorno. */
  window.addEventListener("pageshow", function (ev) {
    if (ev.persisted) iniciar();
  });
})();

/* Evolução visual premium: revelação ao rolar + inclinação 3D leve.
   Não altera produtos, links nem compra. */
(function () {
  "use strict";
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function revelar(el) { el.classList.add("visivel"); }
  if (!reduz && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { revelar(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    var vigiar = function () {
      document.querySelectorAll(".banner,.porta,.area-banner,.fileira-bloco,.todos-cabecalho,.card").forEach(function (el) {
        if (!el.classList.contains("revelar")) { el.classList.add("revelar"); io.observe(el); }
      });
    };
    vigiar();
    new MutationObserver(vigiar).observe(document.body, { childList: true, subtree: true });
  }
  var fino = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (!reduz && fino) {
    document.addEventListener("pointermove", function (ev) {
      var card = ev.target.closest ? ev.target.closest(".card") : null;
      document.querySelectorAll(".card[data-tilt]").forEach(function (c) {
        if (c !== card) { c.style.transform = ""; c.removeAttribute("data-tilt"); }
      });
      if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      card.setAttribute("data-tilt", "1");
      card.style.transform = "perspective(720px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-4px)";
    }, { passive: true });
  }
})();
