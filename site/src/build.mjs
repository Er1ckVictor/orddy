// Gera dist/ com uma página por nicho. Uso: node src/build.mjs
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nichos } from './nichos.mjs';
import { RESP, VIGENCIA, privacidade, termos } from './legal.mjs';
import { env, configPublica } from './env.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');
const DOMINIO = env.siteUrl;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const reais = (v) => 'R$ ' + v.toLocaleString('pt-BR');
const ROTULO = { agendado: 'Agendado', feito: 'Feito', recebido: 'Recebido' };

const icone = {
  cliente: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"/>',
  os: '<path d="M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21Z"/><path d="M10 8h4M10 12h4"/>',
  agenda: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  repete: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  deve: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  lucro: '<path d="M4 19h16M7 15l4-4 3 3 5-6"/>',
  zap: '<path d="M5 19l1.3-3.6A7.5 7.5 0 1 1 9 18.6Z"/><path d="M9.5 9.5c.4 2 2 3.6 4 4"/>',
  offline: '<path d="M4 9a12 12 0 0 1 16 0M7.5 12.5a7 7 0 0 1 9 0M12 17h.01"/>',
  pin: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  escudo: '<path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  telas: '<rect x="2" y="5" width="14" height="10" rx="1.5"/><path d="M6 19h6"/><rect x="17" y="8" width="5" height="11" rx="1.2"/>',
  fone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  pc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9s1-6.3 3.5-9Z"/>'
};
const svg = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${icone[k]}</svg>`;

// Título com cada palavra numa máscara, para a revelação na entrada
let iPal = 0;
const mascarado = (t) => { iPal = 0; return t.match(/[^.]+\.?/g).map((f) => `<span class="frase">${f.trim().split(' ').map((p) => `<span class="w"><span style="--i:${iPal++}">${esc(p)}</span></span>`).join(' ')}</span>`).join(' '); };

function pagina(n) {
  const url = `${DOMINIO}/${n.rota}`;
  const base = n.rota ? '../' : './';
  const recursos = [
    ['cliente', 'Clientes', 'Nome, telefone, endereço e o histórico de tudo que você já fez para cada um.'],
    ['os', 'Ordem de serviço', 'Cada atendimento passa por Agendado, Feito e Recebido. Nada fica pela metade.'],
    ['agenda', 'Agenda do dia e da semana', 'Seus horários em ordem, já sabendo dos feriados.'],
    ['repete', 'Serviços que se repetem', n.recorrente],
    ['deve', 'Quem me deve', 'A receber, recebido e atrasado, com a forma de pagamento de cada um.'],
    ['lucro', 'Custo e lucro por serviço', n.campos],
    ['zap', 'Orçamento e recibo no WhatsApp', 'Gere um PDF com seu nome e mande para o cliente em dois toques.'],
    ['offline', 'Funciona sem internet', 'Anota tudo sem sinal por até 15 dias e sincroniza celular e computador quando a conexão volta.'],
    ['pin', 'Seus dados protegidos', 'Senha de acesso no app e botão para baixar ou apagar seus dados quando quiser.']
  ];
  const faq = [
    ['Quando eu recebo o app?', 'No dia 01/02/2027. Você recebe por WhatsApp e e-mail o link para instalar no Android, no Windows ou usar pelo navegador.'],
    ['Quando começa a contar minha assinatura?', 'O primeiro mês (ou o primeiro ano, no plano anual) conta a partir de 01/02/2027, dia do lançamento. Você não perde nenhum dia de uso por ter comprado antes.'],
    ['O preço de Fundador muda depois?', 'Não. Enquanto sua assinatura estiver ativa, você paga o preço de Fundador. Se cancelar e voltar depois, entra pelo preço da época.'],
    ['Funciona sem internet?', 'Funciona por até 15 dias sem internet. Tudo é salvo primeiro no aparelho e, quando a conexão volta, o Orddy sincroniza com a nuvem e com seu outro aparelho. Depois de 15 dias sem conexão, basta conectar rapidamente para renovar o acesso.'],
    ['Posso usar no celular e no computador?', 'Pode. Sua assinatura fica conectada em até 2 aparelhos ao mesmo tempo, como o celular e o computador. Se você entrar num terceiro, o aparelho conectado há mais tempo é desconectado e precisa entrar de novo.'],
    ['Funciona no meu celular ou computador?', 'Funciona em celulares com Android 7.0 ou mais novo, em computadores com Windows 10 ou 11 e em qualquer aparelho com um navegador atualizado (Chrome, Edge, Safari ou Firefox).'],
    ['Por que não está na Play Store?', 'Na primeira versão o app é baixado direto do nosso site, como acontece com muitos apps de empresa. Mostramos o passo a passo na hora de instalar.'],
    ['Apareceu "O Windows protegeu o computador". E agora?', 'É o aviso padrão do Windows para programas novos baixados da internet. Clique em "Mais informações" e depois em "Executar assim mesmo" para instalar o Orddy.'],
    ['E se eu não gostar?', 'Se o app não for lançado até 01/02/2027, ou se você não gostar em até 7 dias depois de instalar, devolvemos 100% do valor.'],
    ['Serve para equipe?', 'A primeira versão é para quem trabalha sozinho, uma conta por pessoa. Dono com ajudante está nos planos para depois.']
  ];
  if (n.faqExtra) faq.splice(4, 0, n.faqExtra);


  const garantiaCurta = 'Garantia de 7 dias. Seu acesso começa em 01/02.';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(n.titulo)}</title>
<meta name="claude:search" content="Página de pré-venda do Orddy, app de ordens de serviço, agenda e cobrança para prestadores autônomos. Topo laranja com um celular animado mostrando um serviço indo de agendado a recebido, comparação antes e depois, calculadora de dinheiro perdido, três passos, oferta de Fundador e lista de espera. Laranja da marca com grafite, logotipo circular laranja em ícone quadrado escuro.">
<meta name="description" content="${esc(n.descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(n.titulo)}">
<meta property="og:description" content="${esc(n.descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="${DOMINIO}/assets/marca/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="theme-color" content="#F26B1D">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/marca/icone-180.png">
<link rel="preload" href="${base}assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-nicho="${n.slug}">

<section class="hero" id="topo">
  <header class="cab">
    <a class="marca" href="${base}" aria-label="Orddy, página inicial">${marca(base)}</a>
    <nav class="cab-nav" aria-label="Seções">
      <a href="#como-funciona">Como funciona</a>
      <a href="#oferta">Planos</a>
      <a href="#perguntas">Perguntas</a>
    </nav>
    <a class="btn btn-lar cab-btn js-ir-oferta" href="#oferta">Garantir preço<span class="so-largo"> de Fundador</span></a>
  </header>
  <div class="hero-grid">
    <div class="hero-txt">
      <p class="tag-nicho e1"><i aria-hidden="true"></i>${esc(n.chip)}</p>
      <h1>${mascarado(n.h1)}</h1>
      <p class="lead e2">${esc(n.sub)}</p>
      <div class="hero-acao e3">
        <a class="btn btn-lar btn-g js-ir-oferta" href="#oferta">Garantir meu preço de Fundador</a>
        <a class="link-sec" href="#como-funciona">Ver como funciona</a>
      </div>
      <p class="preco-linha e3"><b>R$ 19,90/mês</b> no plano Fundador<span data-ate-texto>, só até 1 de fevereiro</span>. Depois, R$ 29,90.</p>
      <ul class="confianca e4">
        <li>${svg('escudo')}Garantia de 7 dias</li>
        <li>${svg('offline')}Funciona sem internet</li>
        <li>${svg('telas')}Android, Windows e navegador</li>
      </ul>
      <p class="prova e4" data-prova hidden></p>
    </div>
    ${heroPalco(n, base)}
  </div>
</section>

<section class="sec claro comp" id="funcoes">
  <div class="cont">
    <div class="sec-cab centro">
      <h2 class="rv">O que muda no seu dia</h2>
      <p class="lead rv">O mesmo trabalho, sem caderno, sem conta de cabeça e sem cliente esquecido.</p>
    </div>
    <div class="comp-grid">
      <div class="painel p-hoje rv">
        <p class="p-tit"><span class="p-ic">${svg('x')}</span>Hoje</p>
        <ul>${n.comp.map(([x]) => `<li><span>${esc(x)}</span></li>`).join('')}</ul>
      </div>
      <div class="painel p-orddy rv">
        <p class="p-tit"><img src="${base}assets/marca/simbolo.svg" alt="" width="26" height="25">Com o Orddy</p>
        <ul>${n.comp.map(([, y]) => `<li>${svg('check')}<span>${esc(y)}</span></li>`).join('')}</ul>
      </div>
    </div>
    <h3 class="sub-tit rv">Tudo que vem no Orddy</h3>
    <div class="bento">
      <article class="tile t-deve rv">
        <div class="t-txt"><h3>Quem me deve</h3><p>A receber, recebido e atrasado, com a forma de pagamento de cada um.</p></div>
        <div class="mt m-deve">
          <p class="m-tot"><span>Total a receber</span><b data-conta="${n.devedores.reduce((s, d) => s + d[1], 0)}">R$ 0</b></p>
          <ul>${n.devedores.map(([nome, v, quando, atraso]) => `<li><span class="av">${esc(nome[0])}</span><p><b>${esc(nome)}</b><small>${esc(quando)}</small></p><em class="${atraso ? 'atraso' : ''}">${reais(v)}</em></li>`).join('')}</ul>
        </div>
      </article>
      <article class="tile t-zap rv">
        <div class="t-txt"><h3>Orçamento e recibo no WhatsApp</h3><p>Um PDF com seu nome, mandado para o cliente em dois toques.</p></div>
        <div class="mt m-zap">
          <div class="bolha"><span class="pdf">PDF</span><p><b>Orcamento-0142.pdf</b><small>1 página · 84 KB</small></p></div>
          <p class="hora">10:42 <span class="vistos">${svg('check')}${svg('check')}</span></p>
          <div class="bolha cli"><p>Pode fazer, está fechado!</p></div>
        </div>
      </article>
      <article class="tile t-sinc rv">
        <div class="t-txt"><h3>Funciona sem internet</h3><p>Anota tudo sem sinal por até 15 dias. Quando a conexão volta, sincroniza celular e computador.</p></div>
        <div class="mt m-sinc"><span class="sinc-pill"><i></i><b class="s1">Sem sinal · 3 serviços salvos no aparelho</b><b class="s2">Sincronizado agora</b></span></div>
      </article>
      <article class="tile t-rep rv">
        <div class="t-txt"><h3>Serviços que se repetem</h3><p>${esc(n.recorrente)}</p></div>
        <div class="mt m-rep">${['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].map((m, i) => `<span class="${n.repete.includes(i) ? 'on' : ''}" style="--i:${i}">${m}</span>`).join('')}</div>
      </article>
      <article class="tile t-lucro rv">
        <div class="t-txt"><h3>Custo e lucro por serviço</h3><p>${esc(n.campos)}</p></div>
        <div class="mt m-lucro">
          <div class="lb"><span>Cobrado</span><i><em style="--w:100%"></em></i><b>${reais(n.os.valor)}</b></div>
          <div class="lb"><span>Material</span><i><em class="c" style="--w:${Math.max(4, Math.round(n.os.material.reduce((s, m) => s + m[1], 0) / n.os.valor * 100))}%"></em></i><b>${reais(n.os.material.reduce((s, m) => s + m[1], 0))}</b></div>
          <div class="lb"><span>Lucro</span><i><em class="l" style="--w:${Math.round((n.os.valor - n.os.material.reduce((s, m) => s + m[1], 0)) / n.os.valor * 100)}%"></em></i><b>${reais(n.os.valor - n.os.material.reduce((s, m) => s + m[1], 0))}</b></div>
        </div>
      </article>
      <ul class="pequenos">
        ${[['cliente', 'Clientes', 'Telefone, endereço e histórico de cada um.'], ['agenda', 'Agenda', 'Dia e semana em ordem, já sabendo dos feriados.'], ['os', 'Ordem de serviço', 'Agendado, Feito e Recebido, sem nada pela metade.'], ['pin', 'Dados protegidos', 'Senha no app, seus dados para baixar e a opção de apagar a conta.']].map(([k, t, p]) => `<li class="rv">${svg(k)}<div><h3>${t}</h3><p>${p}</p></div></li>`).join('')}
      </ul>
    </div>
    <p class="depois-txt rv"><b>Planejado para depois do lançamento, sem custo a mais para quem assina:</b> metas e reserva para o imposto do MEI, lançar serviço escrevendo uma frase, dados prontos para a nota fiscal de serviço e fotos do serviço guardadas na nuvem.</p>
  </div>
</section>

<section class="sec tinta calc" id="calculadora">
  <div class="cont calc-grid">
    <div>
      <h2 class="rv">Quanto escapa do seu bolso todo mês?</h2>
      <p class="lead rv">Fiado esquecido, material que não entrou na conta, cliente fixo que chamou outro. Ajuste com os números do seu trabalho.</p>
      <div class="campos rv">
        <div class="campo"><label for="c-qtd">Serviços por mês</label><output id="o-qtd">${n.calc.qtd}</output><input type="range" id="c-qtd" min="5" max="200" step="1" value="${n.calc.qtd}"></div>
        <div class="campo"><label for="c-ticket">Valor médio de um serviço</label><output id="o-ticket">${reais(n.calc.ticket)}</output><input type="range" id="c-ticket" min="30" max="1000" step="10" value="${n.calc.ticket}"></div>
        <div class="campo"><label for="c-pct">Quanto escapa sem controle</label><output id="o-pct">5%</output><input type="range" id="c-pct" min="1" max="20" step="1" value="5"></div>
      </div>
    </div>
    <div class="resultado rv" aria-live="polite">
      <p class="r-rot">Pode estar ficando na mesa</p>
      <p class="r-mes"><b id="r-mes">${reais(Math.round(n.calc.qtd * n.calc.ticket * 0.05))}</b><span>por mês</span></p>
      <p class="r-ano">ou <b id="r-ano">${reais(Math.round(n.calc.qtd * n.calc.ticket * 0.05 * 12))}</b> por ano</p>
      <div class="barras">
        <div class="barra-l"><span>O que escapa por mês</span><i><em id="b-perda"></em></i></div>
        <div class="barra-l"><span>Orddy Fundador por mês</span><i><em id="b-orddy" class="b-orddy"></em></i><small>R$ 19,90</small></div>
      </div>
      <p class="r-paga" id="r-paga"></p>
      <a class="btn btn-lar btn-g js-ir-oferta" href="#oferta">Parar de perder dinheiro</a>
      <p class="nota">Conta de exemplo com os números que você escolheu. Não é promessa de resultado.</p>
    </div>
  </div>
</section>

<section class="sec claro passos-sec" id="como-funciona">
  <div class="cont">
    <div class="sec-cab">
      <h2 class="rv">Todo serviço anda em três passos</h2>
      <p class="lead rv">Cada atendimento vira uma ordem de serviço. Você só avança o status, e o Orddy cuida do resto.</p>
    </div>
    <div class="tour rv" id="tour">
      <div class="tour-abas" role="tablist" aria-label="Passos de um serviço">
        ${[
          ['1', 'agendado', 'Agendado', 'O cliente pediu', 'O serviço entra na agenda com endereço, horário e o orçamento aprovado pelo WhatsApp.', ['Endereço e horário salvos', 'Orçamento aprovado no WhatsApp']],
          ['2', 'feito', 'Feito', 'Você terminou', 'Anote o material usado. O recibo em PDF sai na hora, com seu nome, pronto para mandar.', ['Material e custo anotados', 'Recibo em PDF em um toque']],
          ['3', 'recebido', 'Recebido', 'O dinheiro entrou', 'Marque como pago e veja o lucro do serviço. Se não pagou, o cliente fica em "quem me deve".', ['Lucro do serviço na hora', 'Quem não pagou fica na lista']]
        ].map(([n, k, st, t, d, itens]) => `<button class="aba${n === '1' ? ' ativa' : ''}" role="tab" id="aba-${n}" aria-selected="${n === '1'}" aria-controls="tour-palco" data-passo="${n}" type="button">
          <span class="aba-num">${n}</span>
          <span class="aba-txt"><span class="st aba-st st-${k}">${st}</span><b>${t}</b>
            <span class="aba-mais"><span><span class="aba-desc">${d}</span><span class="aba-lista">${itens.map((x) => `<span>${svg('check')}${x}</span>`).join('')}</span></span></span>
          </span>
          <span class="aba-prog" aria-hidden="true"><i></i></span>
        </button>`).join('\n        ')}
        <p class="tour-mob" id="tour-mob"></p>
      </div>
      <div class="tour-palco" id="tour-palco" role="tabpanel" aria-labelledby="aba-1">
        ${celularOS(n)}
      </div>
    </div>
  </div>
</section>

<section class="sec tinta oferta" id="oferta">
  <div class="cont">
    <div class="oferta-cab">
      <div>
        <h2 class="rv">Preço de Fundador, só na pré-venda</h2>
        <p class="lead rv">Quem entra agora paga menos para sempre, enquanto mantiver a assinatura.</p>
      </div>
      <div class="relogio rv" id="prazo" hidden>
        <p>A oferta acaba em</p>
        <div class="digitos"><span><b id="cd-d">00</b>dias</span><span><b id="cd-h">00</b>horas</span><span><b id="cd-m">00</b>min</span></div>
      </div>
    </div>
    <p class="prova rv" data-prova hidden></p>
    <div class="planos">
      <article class="plano destaque rv">
        <div class="pl-topo"><h3>Fundador anual</h3><p class="tag">Economize R$ 50</p></div>
        <p class="preco"><b>R$ 197</b><span>por 12 meses</span></p>
        <p class="eq">Sai a R$ 16,42 por mês. Em até 12x no cartão ou à vista no Pix.</p>
        <p class="de">Depois do lançamento: <s>R$ 247 por ano</s></p>
        <a class="btn btn-lar btn-g js-checkout" data-plano="anual" href="#oferta">Garantir o plano anual</a>
        <ul class="inclui">${['Todas as funções da versão 1', 'Até 2 aparelhos conectados ao mesmo tempo', 'Atualizações sem custo a mais', 'Preço travado na renovação'].map((t) => `<li>${svg('check')}${t}</li>`).join('')}</ul>
      </article>
      <article class="plano rv">
        <div class="pl-topo"><h3>Fundador mensal</h3></div>
        <p class="preco"><b>R$ 19,90</b><span>por mês</span></p>
        <p class="eq">Cancele quando quiser. O preço fica travado enquanto a assinatura estiver ativa.</p>
        <p class="de">Depois do lançamento: <s>R$ 29,90 por mês</s></p>
        <a class="btn btn-contorno btn-g js-checkout" data-plano="mensal" href="#oferta">Garantir o plano mensal</a>
        <ul class="inclui">${['Todas as funções da versão 1', 'Até 2 aparelhos conectados ao mesmo tempo', 'Atualizações sem custo a mais', 'Sem fidelidade'].map((t) => `<li>${svg('check')}${t}</li>`).join('')}</ul>
      </article>
    </div>
    <p class="aviso-checkout" id="aviso-checkout" role="status"></p>
    <p class="pag-seguro rv">${svg('pin', 'mini')}Pagamento seguro pela Cakto: Pix ou cartão em até 12x.</p>
    <p class="fale rv" data-zap hidden>Ficou com dúvida antes de comprar? <a class="js-zap" href="#">Fale com a gente no WhatsApp</a></p>
    <div class="garantia rv">
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 8 10v12c0 10 7 18 16 22 9-4 16-12 16-22V10Z"/><path class="g-check" d="m16 24 6 6 10-12"/></svg>
      <p><b>Garantia dupla.</b> Se o app não for lançado até 01/02/2027, ou se você não gostar em até 7 dias depois de instalar, devolvemos 100% do valor. Seu acesso começa em 01/02/2027. Pagamento processado pela Cakto.</p>
    </div>
  </div>
</section>

<section class="sec claro onde">
  <div class="cont">
    <div class="onde-grid">
      <div class="onde-txt">
        <h2 class="rv">No celular e no computador</h2>
        <p class="lead rv">Uma assinatura, até 2 aparelhos conectados ao mesmo tempo. Anote na rua pelo celular e confira o mês no computador de casa.</p>
        <ul class="plataformas">
          ${[['fone', 'Android', 'Android 7.0 ou mais novo, instalado pelo nosso site'], ['pc', 'Windows', 'Windows 10 ou 11, programa para o computador'], ['web', 'Navegador', 'Chrome, Edge, Safari ou Firefox atualizado, sem instalar']].map(([k, t, d]) => `<li class="rv">${svg(k)}<p><b>${t}</b><span>${d}</span></p></li>`).join('')}
        </ul>
        <p class="onde-nota rv">${svg('offline', 'mini')}Sem internet, tudo fica salvo no aparelho por até 15 dias e sincroniza sozinho quando a conexão volta.</p>
      </div>
      ${cenaSinc(n, base)}
    </div>
  </div>
</section>

<section class="sec claro faq" id="perguntas">
  <div class="cont faq-grid">
    <div class="faq-lado">
      <h2 class="rv">Perguntas frequentes</h2>
      <p class="lead rv">O que mais perguntam antes de garantir o preço de Fundador.</p>
      <a class="btn btn-tinta rv js-ir-oferta" href="#oferta">Ver os planos</a>
      <p class="fale rv" data-zap hidden>Não achou sua resposta? <a class="js-zap" href="#">Fale com a gente no WhatsApp</a></p>
    </div>
    <div class="faq-lista">
      ${faq.map(([q, a]) => `<details class="rv"><summary>${esc(q)}</summary><div class="resp"><p>${esc(a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="sec laranja lista" id="lista">
  <div class="cont lista-grid">
    <div>
      <h2 class="rv">Ainda não quer pagar? Entre na lista de espera.</h2>
      <p class="lead rv">Avisamos pelo WhatsApp no dia do lançamento. É grátis e você pode sair quando quiser.</p>
      <ul class="lista-pontos rv">${['Aviso no dia 01/02', 'Sem compromisso', 'Sem spam'].map((t) => `<li>${svg('check')}${t}</li>`).join('')}</ul>
    </div>
    <form id="form-lista" class="rv" novalidate>
      <label for="f-nome">Seu nome</label>
      <input id="f-nome" name="nome" autocomplete="name" required maxlength="80">
      <label for="f-zap">WhatsApp com DDD</label>
      <input id="f-zap" name="whatsapp" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(11) 91234-5678" required>
      <label for="f-nicho">Seu trabalho</label>
      <input id="f-nicho" name="nicho" autocomplete="organization-title" required maxlength="60" placeholder="${esc(n.exemploTrabalho)}">
      <p class="consent">Usamos seu nome e WhatsApp só para avisar sobre o Orddy. <a href="${base}privacidade">Política de privacidade</a>.</p>
      <button class="btn btn-tinta btn-g" type="submit">Entrar na lista de espera</button>
      <p class="msg" id="form-msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<footer class="sec tinta rodape">
  <div class="cont">
    <div class="rod-grid">
      <div class="rod-marca">${marca(base, true)}<p>Agenda, clientes e pagamentos para quem trabalha atendendo cliente.</p><p class="contato" id="contato"></p></div>
      <nav aria-label="Páginas"><p>Para o seu trabalho</p><a href="${base}climatizacao">Climatização</a><a href="${base}manutencao">Manutenção residencial</a><a href="${base}petshop">Petshop</a></nav>
      <nav aria-label="Legal"><p>Legal</p><a href="${base}privacidade">Política de privacidade</a><a href="${base}termos">Termos de uso</a></nav>
    </div>
    ${identificacao()}
  </div>
</footer>

<div class="barra" id="barra" aria-hidden="true">
  <p><b>R$ 19,90/mês</b><span>Preço de Fundador</span></p>
  <a class="btn btn-lar js-ir-oferta" href="#oferta" tabindex="-1">Garantir</a>
</div>

<script src="${base}assets/config.js"></script>
<script src="${base}assets/metricas.js"></script>
<script src="${base}assets/site.js"></script>
</body>
</html>
`;
}

function identificacao() {
  return `<div class="rod-fim"><p>© 2026 Orddy. Pagamentos processados pela Cakto.</p><p class="ident">${esc(RESP.nome)} · ${esc(RESP.pessoa)} · ${esc(RESP.doc)} · ${esc(RESP.endereco)} · <a href="mailto:${RESP.email}">${RESP.email}</a></p></div>`;
}

function rodapeCurto(base) {
  return `<footer class="sec tinta rodape rodape-curto">
  <div class="cont">
    <div class="rod-grid">
      <div class="rod-marca">${marca(base, true)}<p>Agenda, clientes e pagamentos para quem trabalha atendendo cliente.</p></div>
      <nav aria-label="Páginas"><p>Para o seu trabalho</p><a href="${base}climatizacao">Climatização</a><a href="${base}manutencao">Manutenção residencial</a><a href="${base}petshop">Petshop</a></nav>
      <nav aria-label="Legal"><p>Legal</p><a href="${base}privacidade">Política de privacidade</a><a href="${base}termos">Termos de uso</a></nav>
    </div>
    ${identificacao()}
  </div>
</footer>`;
}

function paginaLegal(l) {
  const base = '../';
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(l.titulo)} — Orddy</title>
<meta name="description" content="${esc(l.resumo)}">
<link rel="canonical" href="${DOMINIO}/${l.slug}">
<meta name="theme-color" content="#1F1F1F">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/site.css">
</head>
<body class="pg-legal">
<header class="legal-topo">
  <a class="marca" href="${base}" aria-label="Orddy, página inicial">${marca(base, true)}</a>
  <a class="cab-link" href="${base}">Voltar para o início</a>
</header>
<main class="legal">
  <h1>${esc(l.titulo)}</h1>
  <p class="legal-resumo">${esc(l.resumo)}</p>
  <p class="legal-data">Vigente desde ${VIGENCIA}.</p>
  ${l.corpo}
</main>
${rodapeCurto(base)}
<script src="${base}assets/config.js"></script>
<script src="${base}assets/metricas.js"></script>
</body>
</html>
`;
}

function marca(base, claro = false) {
  return `<span class="logo"><img class="logo-ic" src="${base}assets/marca/icone-app.svg" alt="" width="34" height="34"><img class="logo-nome" src="${base}assets/marca/${claro ? 'nome-claro' : 'nome'}.svg" alt="Orddy" width="92" height="30"></span>`;
}

const BARRA = `<div class="sb" aria-hidden="true"><b>9:41</b><span><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5 10.5 9a3.6 3.6 0 0 0-5 0Z"/><path d="M3.3 6.7a6.6 6.6 0 0 1 9.4 0l-1.5 1.5a4.5 4.5 0 0 0-6.4 0Z"/><path d="M.6 4a10.4 10.4 0 0 1 14.8 0l-1.5 1.5a8.3 8.3 0 0 0-11.8 0Z"/></svg><svg viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.5"/><rect x="23.5" y="4" width="2" height="4" rx="1" opacity=".45"/></svg></span></div>`;

function heroPalco(n, base) {
  const recebido = n.itens.filter((i) => i[3] === 'recebido').reduce((s, i) => s + i[4], 0);
  const receber = n.itens.filter((i) => i[3] !== 'recebido').reduce((s, i) => s + i[4], 0);
  const alvo = n.itens.findIndex((i) => i[3] === 'agendado' && i[4] > 0);
  const o = n.os;
  const custo = o.material.reduce((s, m) => s + m[1], 0);
  const itens = n.itens.map(([h, t, q, st, v], k) => `
              <li${k === alvo ? ' data-alvo' : ''} data-v="${v}"><time>${h}</time><div><b>${esc(t)}</b><small>${esc(q)}</small></div><span class="st st-${st}">${ROTULO[st]}</span>${v ? `<em>${reais(v)}</em>` : ''}</li>`).join('');
  const foto = ['jpg', 'webp', 'png'].map((x) => `fotos/${n.slug}.${x}`).find((f) => existsSync(join(raiz, 'assets', f)));
  return `<div class="cena e5${foto ? ' com-foto' : ''}">
      ${foto ? `<img class="cena-foto" src="${base}assets/${foto}" alt="" aria-hidden="true">` : ''}
      <figure class="cel cel-demo" id="demo" data-recebido="${recebido}" data-receber="${receber}" data-v="${o.valor}" aria-label="Demonstração do Orddy: abrir um serviço, marcar como feito, enviar o recibo e receber o Pix (dados de exemplo)">
        <div class="tela" data-v="ag">
          <div class="vw vw-ag">
            ${BARRA}
            <div class="t-topo"><div><span>Terça, 12 de janeiro</span><b>Hoje</b></div><img src="${base}assets/marca/simbolo.svg" alt="" width="30" height="29"></div>
            <div class="t-num">
              <p><span>Recebido hoje</span><b class="ok" data-n="recebido">${reais(recebido)}</b></p>
              <p><span>Quem me deve</span><b class="deve" data-n="receber">${reais(receber)}</b></p>
            </div>
            <ul class="t-lista">${itens}
            </ul>
            <p class="t-amanha"><span>Amanhã</span><b>3 serviços agendados</b></p>
            <div class="t-nav"><i class="on">Agenda</i><i>Clientes</i><i>Dinheiro</i></div>
          </div>
          <div class="vw vw-os" data-p="1">
            ${BARRA}
            <div class="os-barra"><span class="voltar">‹</span><b>Ordem de serviço</b><span>OS ${o.numero}-B</span></div>
            <div class="os-cab"><p class="os-cli">${esc(o.cliente)}</p><span class="st st-agendado" id="os-st">Agendado</span></div>
            <dl class="os-dados">
              <div><dt>Serviço</dt><dd>${esc(o.servico)}</dd></div>
              <div><dt>Endereço</dt><dd>${esc(o.endereco)}</dd></div>
              <div><dt>Quando</dt><dd>${esc(o.quando)}</dd></div>
              <div><dt>Valor</dt><dd><b>${reais(o.valor)}</b></dd></div>
            </dl>
            <div class="os-check"><p class="os-tit">Checklist do serviço</p>${o.checklist.map((c) => `<p class="ck"><i>${svg('check')}</i>${esc(c)}</p>`).join('')}</div>
            <p class="os-hist"><span>Última visita</span><b>${esc(o.ultima)}</b></p>
            <div class="os-bloco ok-2"><div>
              <p class="os-tit">Material usado</p>
              ${o.material.map(([m, v]) => `<p class="os-mat"><span>${esc(m)}</span><span>${v ? reais(v) : '—'}</span></p>`).join('')}
            </div></div>
            <div class="os-bloco ok-3"><div>
              <p class="os-mat lucro-l"><span>Lucro do serviço</span><span class="lucro">${reais(o.valor - custo)}</span></p>
            </div></div>
            <div class="os-acao"><span class="os-btn" id="os-btn">Marcar como feito</span></div>
          </div>
          <div class="push" aria-hidden="true"><span class="c-ic ok">${svg('check')}</span><p><b>Pix recebido · ${reais(o.valor)}</b><small>${esc(o.cliente)} · agora</small></p></div>
          <div class="toast" aria-hidden="true">${svg('zap', 'mini')}Recibo enviado no WhatsApp</div>
          <span class="toque" aria-hidden="true"></span>
        </div>
      </figure>
      <p class="legenda">Demonstração com dados de exemplo</p>
    </div>`;
}

function cenaSinc(n, base) {
  const novo = n.itens.find((i) => i[3] === 'recebido' && i[4] > 0);
  const outros = n.itens.filter((i) => i !== novo && i[4] > 0).slice(0, 2);
  const totalBase = Math.round(n.calc.qtd * n.calc.ticket * 0.6 / 10) * 10;
  const semanas = [0.22, 0.3, 0.26];
  const sem4 = 1 - semanas.reduce((x, y) => x + y, 0);
  const alturas = [...semanas, sem4].map((f) => Math.round(f / 0.32 * 100));
  const extra = Math.round(novo[4] / (totalBase * 0.32) * 100);
  return `<div class="sinc-cena rv" id="sinc" data-total="${totalBase}" data-v="${novo[4]}" aria-label="Demonstração: um serviço salvo no celular aparece no computador (dados de exemplo)">
        <div class="pc">
          <div class="pc-barra"><i></i><i></i><i></i><span>Orddy · Dinheiro</span></div>
          <div class="pc-corpo">
            <div class="pc-lado"><img src="${base}assets/marca/simbolo.svg" alt="" width="26" height="25"><span>Agenda</span><span>Clientes</span><span class="on">Dinheiro</span></div>
            <div class="pc-main">
              <p class="pc-rot">Recebido em dezembro</p>
              <p class="pc-total" data-n="total">${reais(totalBase)}</p>
              <div class="pc-graf">${alturas.map((h, i) => `<span style="--h:${h}%${i === 3 ? `;--h2:${Math.min(100, h + extra)}%` : ''}"${i === 3 ? ' class="ult"' : ''}><i></i><small>sem ${i + 1}</small></span>`).join('')}</div>
              <ul class="pc-lista">
                <li class="pc-novo"><span><b>${esc(novo[1])}</b><small>${esc(novo[2])} · agora</small></span><em>+ ${reais(novo[4])}</em></li>
                ${outros.map((o) => `<li><span><b>${esc(o[1])}</b><small>${esc(o[2])}</small></span><em>+ ${reais(o[4])}</em></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
        <span class="ponto" aria-hidden="true"></span>
        <div class="fone">
          <div class="fone-tela">
            <p class="f-tit">Novo serviço</p>
            <label>Cliente<span data-digita="${esc(novo[2])}"></span></label>
            <label>Serviço<span data-digita="${esc(novo[1])}"></span></label>
            <label>Valor<span data-digita="${reais(novo[4])}"></span></label>
            <span class="f-btn">Salvar como recebido</span>
            <p class="f-st"><i></i><b class="s-a">Salvo no aparelho</b><b class="s-b">Sincronizado</b></p>
          </div>
        </div>
        <span class="toque toque-s" aria-hidden="true"></span>
        <p class="legenda">Demonstração com dados de exemplo</p>
      </div>`;
}

function celularOS(n) {
  const o = n.os;
  const custo = o.material.reduce((s, m) => s + m[1], 0);
  return `<div class="passos-fig">
      <figure class="cel cel-os" id="os" data-p="1" aria-label="Ordem de serviço de exemplo mudando conforme os passos">
        <div class="tela">
          ${BARRA}
          <div class="os-topo"><span>Ordem de serviço</span><b>OS ${o.numero}-B</b>
            <span class="os-st"><i class="carimbo-mini c-agendado">Agendado</i><i class="carimbo-mini c-feito">Feito</i><i class="carimbo-mini c-recebido">Recebido</i></span>
          </div>
          <dl class="os-dados">
            <div><dt>Cliente</dt><dd>${esc(o.cliente)}</dd></div>
            <div><dt>Endereço</dt><dd>${esc(o.endereco)}</dd></div>
            <div><dt>Serviço</dt><dd>${esc(o.servico)}</dd></div>
            <div><dt>Quando</dt><dd>${esc(o.quando)}</dd></div>
            <div><dt>Valor</dt><dd><b>${reais(o.valor)}</b></dd></div>
          </dl>
          <div class="os-bloco ok-1"><div><p class="os-linha">${svg('zap', 'mini')}Orçamento aprovado pelo WhatsApp</p></div></div>
          <div class="os-bloco ok-2"><div>
            <p class="os-tit">Material usado</p>
            ${o.material.map(([m, v]) => `<p class="os-mat"><span>${esc(m)}</span><span>${v ? reais(v) : '—'}</span></p>`).join('')}
            <p class="os-linha">${svg('os', 'mini')}Recibo em PDF pronto para enviar</p>
          </div></div>
          <div class="os-bloco ok-3"><div>
            <p class="os-pago"><span>Pago no Pix</span><b>${reais(o.valor)}</b></p>
            <p class="os-mat"><span>Lucro do serviço</span><span class="lucro">${reais(o.valor - custo)}</span></p>
          </div></div>
        </div>
        <figcaption>Exemplo de ordem de serviço</figcaption>
      </figure>
    </div>`;
}

rmSync(dist, { recursive: true, force: true });
for (const n of Object.values(nichos)) {
  const destino = join(dist, n.rota, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, pagina(n).replaceAll('R$ ', 'R$ '));
}
for (const l of [privacidade, termos]) {
  const destino = join(dist, l.slug, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, paginaLegal(l).replaceAll('R$ ', 'R$\u00a0'));
}
cpSync(join(raiz, 'assets'), join(dist, 'assets'), { recursive: true });
writeFileSync(join(dist, 'assets', 'config.js'), '// Gerado pelo build a partir do .env. Não edite aqui.\nwindow.ORDDY = ' + JSON.stringify(configPublica, null, 2) + ';\n');
const faltando = ['RESP_NOME', 'RESP_DOCUMENTO', 'RESP_ENDERECO', 'RESP_EMAIL'].filter((k, i) => !Object.values(env.resp)[[0, 2, 3, 4][i]]);
if (faltando.length) console.warn('Atenção: faltam no .env', faltando.join(', '), '(identificação obrigatória no rodapé e nos textos legais)');
console.log('Páginas geradas em', dist);
