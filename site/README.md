# Orddy — página de pré-venda

Site estático com uma página por nicho, mesma oferta e mesmo checkout:

| Endereço | Versão |
|---|---|
| `/` | geral |
| `/climatizacao` | técnicos de ar-condicionado |
| `/manutencao` | eletricista, encanador, marido de aluguel |
| `/petshop` | petshop (banho e tosa) |

## Configuração (.env)

Tudo que muda de um ambiente para outro fica no `.env` (modelo em `.env.example`): links da Cakto, Supabase, pixel, fim da oferta, WhatsApp de contato e os dados do responsável (rodapé, privacidade e termos). O build lê o `.env` e gera `dist/assets/config.js` e as páginas. O `.env` não vai para o Git (`.gitignore`).

## Colocar no ar (Vercel)

1. **Supabase**: já criado (projeto `orddy`, São Paulo). Estrutura, funções e consultas em `../supabase/README.md`.
2. **Cakto**: crie os produtos Fundador anual e mensal e copie os links.
3. **Vercel**: importe o repositório e, em Root Directory, escolha `site`. O `vercel.json` já define o build (`node src/build.mjs`) e a pasta publicada (`dist`).
4. Em **Project → Settings → Environment Variables**, cadastre as mesmas variáveis do `.env.example`. As variáveis da Vercel valem mais que o `.env`.
5. Aponte `orddy.com.br` para o projeto em Settings → Domains.

No computador: `node src/build.mjs` e depois `npx serve dist`.

## Fotos do topo (opcional)

Coloque uma foto por página em `assets/fotos/` com o nome da página: `geral.jpg`, `climatizacao.jpg`, `manutencao.jpg`, `petshop.jpg` (também aceita .webp ou .png). Sem foto, o topo mostra só o celular num fundo claro. Use fotos suas ou de banco com licença comercial.

## Eventos do pixel

- `PageView` em todas as páginas
- `InitiateCheckout` ao clicar num plano (com `content_category` = nicho e valor)
- `Lead` ao entrar na lista de espera
- `VerOferta` (personalizado) ao clicar num botão que leva à oferta

## Web Analytics da Vercel

Conta visitas, páginas, países, aparelhos e de onde o visitante veio, sem cookies. Fica em `assets/metricas.js` e carrega em todas as páginas.

- Ligar: deixe `VERCEL_ANALYTICS=1` (padrão) e ative no painel da Vercel: projeto > Analytics > Enable.
- Desligar: `VERCEL_ANALYTICS=0` nas variáveis da Vercel e faça um novo deploy.
- Não conta no localhost nem no modo `?nao-contar=1`.

## Não contar as suas visitas (?nao-contar=1)

Abra qualquer página com `?nao-contar=1` no final (ex.: `https://orddy.com.br/?nao-contar=1`). O navegador guarda isso, então vale nas próximas visitas também, até você desligar.

Nesse modo:
- o Web Analytics da Vercel não conta a visita;
- o pixel do Meta não carrega (nenhum PageView, VerOferta, InitiateCheckout ou Lead);
- as UTMs não são guardadas; os botões de compra vão para a Cakto com `utm_source=nao-contar`, para você achar e ignorar esse pedido nos relatórios;
- quem você cadastrar na lista de espera fica marcado como teste (`teste = true`) e não entra no contador do site nem no `site.lista_espera_resumo`.

Uma faixa escura no topo avisa que o modo está ligado. Para desligar, toque nela ou abra `?nao-contar=0`.

Para apagar seus cadastros de teste: `delete from site.lista_espera where teste;`

## Contador real da lista

A função `contar_lista_espera()` devolve só o total de inscritos. A frase "N profissionais já estão na lista de espera" aparece quando o total passa de `LISTA_MINIMO` no `.env` (50 por padrão).

As UTMs do anúncio são guardadas e repassadas para o link da Cakto e para a lista (coluna `origem`). Sem `utm_content`, o link da Cakto leva o nome do nicho, para você ver nas vendas de qual página veio cada uma.

## Mudar textos

Textos por nicho: `src/nichos.mjs`. Estrutura da página: `src/build.mjs`. Visual: `assets/site.css`.
Depois de editar: `node src/build.mjs` (Node 18+). Na Vercel, cada envio refaz o build sozinho.

## Ver quem entrou na lista

No Supabase, SQL Editor: `select * from site.lista_espera_resumo;` (mais consultas em `../supabase/README.md`).

## Ainda falta antes de anunciar

- Páginas `/privacidade` e `/termos` (o rodapé e o formulário já apontam para elas; a LGPD exige a política antes de coletar WhatsApp).
- Confirmar na Cakto se a cobrança recorrente pode começar em 01/02. Se não puder, a página já diz que o primeiro mês conta a partir do lançamento.

## Marca

Ícone escolhido: o símbolo laranja dentro do quadrado grafite (`assets/marca/icone-app.svg`). Ele também é o favicon, o ícone de tela inicial do iPhone (`icone-180.png`) e a base para o ícone do app (`icone-512.png`). `og.png` é a imagem que aparece quando o link é compartilhado no WhatsApp e nas redes.

O símbolo e o nome foram vetorizados a partir da apresentação da identidade visual. Se o designer tiver os arquivos originais em SVG, substitua `simbolo.svg`, `nome.svg` e `nome-claro.svg` com os mesmos nomes.

Cores: laranja #F26B1D (principal), laranja claro #F49A54, grafite #1F1F1F, cinza #5C6370, fundo #FAF8F5. Títulos em Outfit, texto em Archivo.
