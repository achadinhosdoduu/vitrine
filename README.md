# Achadinhos do Duu — Vitrine Digital (Link na Bio)

Site completo e funcional de vitrine digital: mini loja com perfil, redes sociais,
busca, categorias (Kiwify, Shopee, Destaques, Ofertas), cards de produtos com
janelinha de detalhe ao clicar, botão COMPRAR AGORA e painel administrativo para
adicionar, editar e excluir produtos sem mexer no código.

## Arquivos do projeto

- `index.html` — a página
- `style.css` — o visual (responsivo, leve, funciona em celular antigo)
- `script.js` — produtos, busca, filtros, janelinha e painel administrativo
- As imagens (logo e fotos) vão embutidas no código nesta versão publicada
- `README.md` — este guia

## Como testar no computador

Abra o `index.html` no navegador. Pronto: busca, filtros, clique no produto e
painel já funcionam. (Publicado na internet é que ele ganha o link da bio.)

## Painel administrativo (Área do dono)

1. Role até o fim da página e toque em **⚙️ Área do dono**.
2. Senha inicial: **duu123** (troque no painel, em "Backup e senha").
3. No painel você pode:
   - Adicionar produto (nome, descrição, preço, link de afiliado, categoria,
     selo, imagem por link ou enviada do aparelho, destaque e oferta)
   - Editar e excluir produtos
   - Trocar nome/descrição da vitrine e links das redes sociais
   - Exportar/importar backup dos produtos em JSON
   - Restaurar o padrão

### ⚠️ Importante: onde as alterações do painel ficam salvas

Este é um site **estático** (o tipo que hospeda de graça). As alterações feitas
no painel ficam salvas **no navegador do aparelho onde você editou**
(localStorage). Ou seja: você vê o produto novo no seu celular, mas quem visita
o link continua vendo a lista que está no arquivo `script.js`.

Para um produto novo aparecer **para todo mundo**, um destes caminhos:

- **Caminho fácil:** adicione o produto no painel, toque em **Exportar JSON** e
  envie o arquivo para o Xodó atualizar o `script.js` e republicar; ou
- **Caminho manual:** edite a lista `PRODUTOS_PADRAO` no topo do `script.js`
  (copie um produto existente e troque nome, preço, link e imagem) e publique
  os arquivos de novo no mesmo lugar.

A senha do painel é só uma trava simples no aparelho — ela não protege um
servidor, porque site estático não tem servidor. Não coloque dados pessoais no site.

## Como publicar de graça e conseguir o link permanente

O site **ainda não está publicado** — ele ganha link permanente quando você
publicar em um destes serviços gratuitos. Todos pedem criar uma conta grátis
(é a conta que mantém o link seu para sempre). Recomendado: **GitHub Pages**
(link curto, tipo `seunome.github.io/vitrine`, ótimo para bio do TikTok).

### Opção 1 — GitHub Pages (recomendada)

1. Crie uma conta grátis em https://github.com (escolha um nome curto, ex.: `achadinhosdoduu` — ele vira parte do link).
2. Clique em **New repository**, nomeie `vitrine`, marque **Public** e crie.
3. Na página do repositório, clique em **uploading an existing file** (ou Add file → Upload files).
4. Arraste **todos os arquivos e a pasta `assets`** deste projeto e clique em **Commit changes**.
5. Vá em **Settings → Pages**. Em "Branch", escolha **main** e pasta **/ (root)**. Salve.
6. Aguarde 1–2 minutos. Seu link permanente será:
   `https://SEUNOME.github.io/vitrine/`
7. Cole esse link na bio do TikTok e do Instagram.
8. Para atualizar produtos depois: suba o `script.js` novo no mesmo repositório
   (Add file → Upload files, substituindo o antigo). O link continua o mesmo.

### Opção 2 — Netlify

1. Crie conta grátis em https://app.netlify.com
2. Na tela inicial, arraste a **pasta inteira** do projeto para a área de deploy.
3. O Netlify gera um link tipo `nome-aleatorio.netlify.app` — em
   **Site settings → Change site name**, troque para algo como `achadinhosdoduu`.
4. Link final: `https://achadinhosdoduu.netlify.app`
5. Para atualizar: arraste a pasta de novo em **Deploys**.

### Opção 3 — Vercel

1. Crie conta grátis em https://vercel.com
2. **Add New → Project** e importe a pasta do projeto (ou o repositório do GitHub).
3. Sem configurar nada, clique em **Deploy**.
4. Link final: `https://vitrine-xxxx.vercel.app` (dá para renomear o projeto).

## Colocando na bio

- **TikTok:** Perfil → Editar perfil → Site (link clicável). Se o campo de site
  não aparecer na sua conta, cole o link escrito na bio — o do GitHub Pages é
  curto e cabe.
- **Instagram:** Editar perfil → Links → Adicionar link externo.

## Produtos que já vêm cadastrados

| Produto | Preço | Link |
|---|---|---|
| Matemática do Zero (produto próprio) | R$ 19,90 | checkout Kiwify |
| Amigurumi Criativo (afiliado 80%) | a partir de R$ 19,90 | link de afiliado Kiwify |
| Super Receitas Donuts Americanos (afiliado 70%) | R$ 19,90 | link de afiliado Kiwify |

A categoria **Shopee** já existe no filtro — é só adicionar o primeiro produto
da Shopee pelo painel (ou no `script.js`) com seu link de afiliado.
