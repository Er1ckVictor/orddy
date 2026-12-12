{
  const C = window.ORDDY || {};
  const nicho = document.body.dataset.nicho || 'geral';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const brl = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const temIO = 'IntersectionObserver' in window;

  // ---------- Revelação ao rolar ----------
  const reveladas = $$('.rv');
  if (!temIO || calmo) {
    reveladas.forEach((el) => el.classList.add('in'));
  } else {
    const obsRv = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const irmaos = [...e.target.parentElement.children].filter((x) => x.classList.contains('rv'));
        const atraso = Math.max(0, irmaos.indexOf(e.target)) * 70;
        e.target.style.transitionDelay = Math.min(atraso, 420) + 'ms';
        e.target.classList.add('in');
        e.target.dispatchEvent(new Event('revelou'));
        obsRv.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    reveladas.forEach((el) => obsRv.observe(el));
  }

  // ---------- Números que contam ----------
  const animarNumero = (el, de, para, ms = 700) => {
    if (calmo || de === para) { el.textContent = brl(para); return; }
    const t0 = performance.now();
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = brl(de + (para - de) * e);
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };

  const quandoRevelar = (el, fn) => {
    if (!el) return;
    if (el.classList.contains('in')) fn(); else el.addEventListener('revelou', fn, { once: true });
  };

  // ---------- Blocos de funções: animações das mini telas ----------
  const tDeve = $('.t-deve');
  quandoRevelar(tDeve, () => {
    const b = $('[data-conta]', tDeve);
    if (b) setTimeout(() => animarNumero(b, 0, +b.dataset.conta, 1100), 300);
  });
  const tSinc = $('.t-sinc');
  quandoRevelar(tSinc, () => setTimeout(() => tSinc.classList.add('sinc'), calmo ? 0 : 1600));

  // ---------- Celular e computador: um serviço salvo no celular aparece no computador ----------
  const sinc = $('#sinc');
  if (sinc) {
    const campos = $$('[data-digita]', sinc);
    const btnS = $('.f-btn', sinc);
    const ponto = $('.ponto', sinc);
    const toqueS = $('.toque-s', sinc);
    const alvoPc = $('.pc-lista', sinc);
    const tot = $('[data-n="total"]', sinc);
    const t0 = +sinc.dataset.total, vS = +sinc.dataset.v;
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    const centro = (el) => { const c = sinc.getBoundingClientRect(), r = el.getBoundingClientRect(); return [r.left - c.left + r.width / 2, r.top - c.top + r.height / 2]; };
    const final = () => { campos.forEach((c) => { c.textContent = c.dataset.digita; }); sinc.classList.add('salvo', 'chegou', 'fixo'); tot.textContent = brl(t0 + vS); };
    let ver = false;
    const digitar = async (el) => {
      const txt = el.dataset.digita;
      for (let i = 1; i <= txt.length; i++) { el.textContent = txt.slice(0, i); await espera(28); }
    };
    const ciclo = async () => {
      while (true) {
        if (!ver || document.hidden) { await espera(500); continue; }
        sinc.classList.remove('salvo', 'chegou', 'fixo');
        campos.forEach((c) => { c.textContent = ''; });
        tot.textContent = brl(t0);
        await espera(700);
        for (const c of campos) { await digitar(c); await espera(160); }
        await espera(400);
        const [bx, by] = centro(btnS);
        toqueS.style.left = bx + 'px'; toqueS.style.top = by + 'px';
        toqueS.classList.remove('on'); void toqueS.offsetWidth; toqueS.classList.add('on');
        await espera(250);
        sinc.classList.add('salvo');
        await espera(500);
        const [ex, ey] = centro(alvoPc);
        const mx = (bx + ex) / 2, my = Math.min(by, ey) - 60;
        if (ponto.animate) {
          await ponto.animate([
            { left: bx + 'px', top: by + 'px', opacity: 0, transform: 'scale(.6)' },
            { left: bx + 'px', top: by + 'px', opacity: 1, transform: 'scale(1)', offset: 0.1 },
            { left: mx + 'px', top: my + 'px', opacity: 1, transform: 'scale(1.1)', offset: 0.55 },
            { left: ex + 'px', top: (ey - 20) + 'px', opacity: 0, transform: 'scale(.6)' }
          ], { duration: 1000, easing: 'cubic-bezier(.45,0,.2,1)' }).finished.catch(() => {});
        }
        sinc.classList.add('chegou');
        animarNumero(tot, t0, t0 + vS, 900);
        await espera(1800);
        sinc.classList.add('fixo');
        await espera(3200);
      }
    };
    if (calmo || !temIO) final();
    else {
      new IntersectionObserver((es) => { ver = es[0].isIntersecting; }, { threshold: 0.4 }).observe(sinc);
      ciclo();
    }
  }

  // ---------- Linha do tempo: marca onde estamos ----------
  const linha = $('#linha');
  if (linha) {
    const hoje = new Date();
    const marcos = $$('li', linha);
    let passou = 0;
    marcos.forEach((li, i) => {
      const d = new Date(li.dataset.data + 'T00:00:00-03:00');
      if (hoje >= d) { li.classList.add('passou'); passou = i + 1; }
    });
    if (marcos[passou]) marcos[passou].classList.add('agora');
    const prog = passou === 0 ? 0.12 : Math.min(1, (passou - 1) / (marcos.length - 1) + 0.25);
    quandoRevelar(linha, () => linha.style.setProperty('--prog', prog));
  }

  // ---------- Demo do topo: o fluxo do app dentro do celular ----------
  const demo = $('#demo');
  if (demo) {
    const tela = $('.tela', demo);
    const alvo = $('[data-alvo]', demo);
    const chip = alvo && $('.st', alvo);
    const vwOs = $('.vw-os', demo);
    const osSt = $('#os-st');
    const btn = $('#os-btn');
    const toque = $('.toque', demo);
    const nRec = $('[data-n="recebido"]', demo);
    const nDev = $('[data-n="receber"]', demo);
    const rec0 = +demo.dataset.recebido, dev0 = +demo.dataset.receber, v = +demo.dataset.v;
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    const status = (el, st) => {
      el.className = 'st st-' + st;
      el.textContent = { agendado: 'Agendado', feito: 'Feito', recebido: 'Recebido' }[st];
      void el.offsetWidth;
      el.classList.add('bate');
    };
    const tocar = async (el) => {
      const t = tela.getBoundingClientRect(), r = el.getBoundingClientRect();
      toque.style.left = (r.left - t.left + r.width / 2) + 'px';
      toque.style.top = (r.top - t.top + r.height / 2) + 'px';
      toque.classList.remove('on'); void toque.offsetWidth; toque.classList.add('on');
      await espera(260);
    };
    let visivel = true;
    if (temIO) new IntersectionObserver((es) => { visivel = es[0].isIntersecting; }).observe(demo);
    const ciclo = async () => {
      await espera(1800);
      while (true) {
        if (!visivel || document.hidden) { await espera(600); continue; }
        // 1. abre o serviço
        alvo.classList.add('foco');
        await tocar(alvo);
        tela.dataset.v = 'os';
        await espera(1300);
        // 2. marca como feito
        await tocar(btn);
        vwOs.dataset.p = '2';
        status(osSt, 'feito');
        btn.textContent = 'Enviar recibo no WhatsApp';
        await espera(1500);
        // 3. envia o recibo
        await tocar(btn);
        tela.classList.add('enviado');
        await espera(1700);
        tela.classList.remove('enviado');
        // 4. o Pix cai
        tela.classList.add('pix');
        vwOs.dataset.p = '3';
        status(osSt, 'recebido');
        btn.textContent = 'Pago no Pix';
        await espera(2000);
        tela.classList.remove('pix');
        // 5. volta para a agenda atualizada
        tela.dataset.v = 'ag';
        status(chip, 'recebido');
        await espera(400);
        animarNumero(nRec, rec0, rec0 + v, 900);
        animarNumero(nDev, dev0, dev0 - v, 900);
        await espera(3200);
        // recomeça
        alvo.classList.remove('foco');
        status(chip, 'agendado');
        vwOs.dataset.p = '1';
        status(osSt, 'agendado');
        btn.textContent = 'Marcar como feito';
        nRec.textContent = brl(rec0);
        nDev.textContent = brl(dev0);
        await espera(1600);
      }
    };
    if (alvo && chip && !calmo) ciclo();
  }

  // ---------- Calculadora de perda ----------
  const cQtd = $('#c-qtd'), cTicket = $('#c-ticket'), cPct = $('#c-pct');
  if (cQtd) {
    const rMes = $('#r-mes'), rAno = $('#r-ano'), rPaga = $('#r-paga');
    let mesAntes = 0, anoAntes = 0;
    const pinta = (inp) => inp.style.setProperty('--p', ((inp.value - inp.min) / (inp.max - inp.min) * 100) + '%');
    const calcular = (animar) => {
      const q = +cQtd.value, t = +cTicket.value, p = +cPct.value;
      $('#o-qtd').textContent = q;
      $('#o-ticket').textContent = brl(t);
      $('#o-pct').textContent = p + '%';
      [cQtd, cTicket, cPct].forEach(pinta);
      const mes = q * t * p / 100, ano = mes * 12;
      if (animar) { animarNumero(rMes, mesAntes, mes, 450); animarNumero(rAno, anoAntes, ano, 450); }
      else { rMes.textContent = brl(mes); rAno.textContent = brl(ano); }
      mesAntes = mes; anoAntes = ano;
      const maior = Math.max(mes, 19.9);
      $('#b-perda').style.width = (mes / maior * 100) + '%';
      $('#b-orddy').style.width = Math.max(2, 19.9 / maior * 100) + '%';
      const meses = Math.floor(t / 19.9);
      rPaga.textContent = meses >= 12
        ? `O plano Fundador custa R$ 19,90 por mês. Um único serviço de ${brl(t)} que deixa de escapar paga mais de um ano de Orddy.`
        : `O plano Fundador custa R$ 19,90 por mês. Um único serviço de ${brl(t)} que deixa de escapar paga ${meses <= 1 ? 'um mês' : meses + ' meses'} de Orddy.`;
    };
    [cQtd, cTicket, cPct].forEach((i) => i.addEventListener('input', () => calcular(true)));
    calcular(false);
  }

  // ---------- Três passos: abas que avançam sozinhas ----------
  const tour = $('#tour');
  const os = $('#os');
  if (tour && os) {
    const abas = $$('.aba', tour);
    const mob = $('#tour-mob');
    const palco = $('#tour-palco');
    let atual = 1, visivel = false, timer = 0;
    const DUR = 5200;
    const ir = (n, auto) => {
      atual = n;
      tour.dataset.p = n;
      os.dataset.p = n;
      abas.forEach((a) => {
        const k = +a.dataset.passo;
        a.classList.toggle('ativa', k === n);
        a.classList.toggle('feita', k < n);
        a.classList.remove('correndo');
        a.setAttribute('aria-selected', k === n ? 'true' : 'false');
        a.tabIndex = k === n ? 0 : -1;
      });
      palco.setAttribute('aria-labelledby', 'aba-' + n);
      if (mob) mob.textContent = $('.aba-desc', abas[n - 1]).textContent;
      clearTimeout(timer);
      if (!calmo && auto !== false && visivel) {
        const a = abas[n - 1];
        a.style.setProperty('--dur', DUR + 'ms');
        void a.offsetWidth;
        a.classList.add('correndo');
        timer = setTimeout(() => ir(n % 3 + 1), DUR);
      }
    };
    abas.forEach((a) => {
      a.addEventListener('click', () => ir(+a.dataset.passo));
      a.addEventListener('keydown', (ev) => {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft' && ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
        ev.preventDefault();
        const prox = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? atual % 3 + 1 : (atual + 1) % 3 + 1;
        ir(prox);
        abas[prox - 1].focus();
      });
    });
    // pausa quando o mouse está em cima ou a seção sai da tela
    let restante = 0, inicio = 0;
    tour.addEventListener('pointerenter', (ev) => {
      if (ev.pointerType !== 'mouse' || calmo) return;
      tour.classList.add('pausado');
      clearTimeout(timer);
    });
    tour.addEventListener('pointerleave', (ev) => {
      if (ev.pointerType !== 'mouse' || calmo) return;
      tour.classList.remove('pausado');
      ir(atual);
    });
    if (temIO) {
      new IntersectionObserver((es) => {
        const v = es[0].isIntersecting;
        if (v && !visivel) { visivel = true; ir(atual); }
        else if (!v && visivel) { visivel = false; clearTimeout(timer); abas.forEach((a) => a.classList.remove('correndo')); }
      }, { threshold: 0.35 }).observe(tour);
    }
    ir(1, false);
  }

  // ---------- Barra fixa de compra ----------
  const barra = $('#barra');
  if (barra && temIO) {
    const zonas = new Map();
    const atualizar = () => {
      const topoVisivel = zonas.get('topo');
      const compraVisivel = zonas.get('oferta') || zonas.get('lista');
      const on = topoVisivel === false && !compraVisivel;
      barra.classList.toggle('on', on);
      barra.setAttribute('aria-hidden', on ? 'false' : 'true');
      $('a', barra).tabIndex = on ? 0 : -1;
    };
    const obsBarra = new IntersectionObserver((es) => {
      es.forEach((e) => zonas.set(e.target.id, e.isIntersecting));
      atualizar();
    }, { threshold: 0 });
    ['topo', 'oferta', 'lista'].forEach((id) => { const el = $('#' + id); if (el) obsBarra.observe(el); });
  }

  const qs = new URLSearchParams(location.search);

  // ---------- Modo "não contar": ?nao-contar=1 liga, ?nao-contar=0 desliga ----------
  // Fica guardado neste navegador. Sem pixel, sem UTMs, e cadastros da lista marcados como teste.
  let naoContar = false;
  try {
    if (qs.get('nao-contar') === '1') localStorage.setItem('orddy_nao_contar', '1');
    if (qs.get('nao-contar') === '0') localStorage.removeItem('orddy_nao_contar');
    naoContar = localStorage.getItem('orddy_nao_contar') === '1';
  } catch (e) { naoContar = qs.get('nao-contar') === '1'; }
  if (qs.has('nao-contar')) {
    qs.delete('nao-contar');
    const resto = qs.toString();
    history.replaceState(null, '', location.pathname + (resto ? '?' + resto : '') + location.hash);
  }
  if (naoContar) {
    const selo = document.createElement('a');
    selo.className = 'selo-teste';
    selo.href = '?nao-contar=0';
    selo.title = 'Toque para voltar a contar as visitas deste navegador';
    selo.textContent = 'Modo teste: esta visita não conta nas métricas. Toque para desligar.';
    document.body.prepend(selo);
  }

  // ---------- UTMs: guarda as do anúncio para repassar ao checkout e à lista ----------
  const CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  const utm = {};
  if (naoContar) {
    utm.utm_source = 'nao-contar';
  } else {
    try { Object.assign(utm, JSON.parse(sessionStorage.getItem('orddy_utm') || '{}')); } catch (e) {}
    CHAVES.forEach((k) => { if (qs.get(k)) utm[k] = qs.get(k); });
    try { sessionStorage.setItem('orddy_utm', JSON.stringify(utm)); } catch (e) {}
  }

  // ---------- Pixel do Meta ----------
  let fbq = () => {};
  if (C.metaPixelId && !naoContar) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', C.metaPixelId);
    window.fbq('track', 'PageView');
    fbq = (...a) => window.fbq(...a);
  }
  $$('.js-ir-oferta').forEach((a) => a.addEventListener('click', () => fbq('trackCustom', 'VerOferta', { content_category: nicho })));

  // ---------- Checkout Cakto ----------
  const aviso = $('#aviso-checkout');
  $$('.js-checkout').forEach((a) => {
    const plano = a.dataset.plano;
    const base = plano === 'anual' ? C.caktoAnual : C.caktoMensal;
    if (base) {
      try {
        const u = new URL(base);
        Object.entries(utm).forEach(([k, v]) => u.searchParams.set(k, v));
        if (!u.searchParams.get('utm_content')) u.searchParams.set('utm_content', nicho);
        a.href = u.toString();
      } catch (e) { a.href = base; }
    }
    a.addEventListener('click', (ev) => {
      if (!base) {
        ev.preventDefault();
        aviso.textContent = 'O link de pagamento ainda não foi configurado. Enquanto isso, entre na lista de espera logo abaixo.';
        return;
      }
      fbq('track', 'InitiateCheckout', { content_name: 'Fundador ' + plano, content_category: nicho, value: plano === 'anual' ? 197 : 19.9, currency: 'BRL' });
    });
  });

  // ---------- Prazo da oferta ----------
  const fim = C.ofertaAte ? new Date(C.ofertaAte) : null;
  const prazoValido = fim && !isNaN(fim) && fim > Date.now();
  $$('[data-ate-texto]').forEach((el) => {
    if (!prazoValido) { el.textContent = ''; return; }
    el.textContent = ', só até ' + fim.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' });
  });
  if (prazoValido) {
    const caixa = $('#prazo');
    let timer = 0;
    const dois = (x) => String(x).padStart(2, '0');
    const tick = () => {
      const ms = fim - Date.now();
      if (ms <= 0) { caixa.hidden = true; clearInterval(timer); return; }
      $('#cd-d').textContent = dois(Math.floor(ms / 864e5));
      $('#cd-h').textContent = dois(Math.floor(ms / 36e5) % 24);
      $('#cd-m').textContent = dois(Math.floor(ms / 6e4) % 60);
      caixa.hidden = false;
    };
    tick();
    timer = setInterval(tick, 30000);
  }

  // ---------- Contador real da lista (só aparece a partir de um mínimo) ----------
  const minimo = Number(C.listaMinimo) || 0;
  if (C.supabaseUrl && C.supabaseAnonKey && minimo > 0) {
    fetch(`${C.supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/contar_lista_espera`, {
      method: 'POST',
      headers: { apikey: C.supabaseAnonKey, 'Content-Type': 'application/json' },
      body: '{}'
    }).then((r) => (r.ok ? r.json() : null)).then((total) => {
      const n = Number(total);
      if (!Number.isFinite(n) || n < minimo) return;
      $$('[data-prova]').forEach((el) => {
        el.textContent = '';
        const b = document.createElement('b');
        b.textContent = n.toLocaleString('pt-BR');
        el.append(b, ' profissionais já estão na lista de espera');
        el.hidden = false;
      });
    }).catch(() => {});
  }

  // ---------- Lista de espera ----------
  const form = $('#form-lista');
  const msg = $('#form-msg');
  const zap = $('#f-zap');
  const nome = $('#f-nome');
  const digitos = (s) => s.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
  zap.addEventListener('input', () => {
    const d = digitos(zap.value).slice(0, 11);
    let f = d;
    if (d.length > 2) f = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) f = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    zap.value = f;
    zap.removeAttribute('aria-invalid');
    if (msg.classList.contains('erro')) { msg.textContent = ''; msg.className = 'msg'; }
  });
  nome.addEventListener('input', () => nome.removeAttribute('aria-invalid'));
  $('#f-nicho').addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
  const erro = (campo, texto) => {
    campo.setAttribute('aria-invalid', 'true');
    campo.focus();
    msg.className = 'msg erro';
    msg.textContent = texto;
  };
  let enviando = false;
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (enviando) return;
    const n = nome.value.trim();
    const w = digitos(zap.value);
    if (n.length < 2) return erro(nome, 'Escreva seu nome para sabermos com quem falar.');
    if (!/^[1-9]{2}9?\d{8}$/.test(w)) return erro(zap, 'Confira o WhatsApp: DDD e número, como (11) 91234-5678.');
    const trabalho = $('#f-nicho').value.trim();
    if (trabalho.length < 2) return erro($('#f-nicho'), 'Conte qual é o seu trabalho, por exemplo: eletricista.');
    if (!C.supabaseUrl || !C.supabaseAnonKey) {
      msg.className = 'msg erro';
      msg.textContent = 'A lista de espera ainda não foi ligada ao banco de dados. Configure o Supabase em assets/config.js.';
      return;
    }
    enviando = true;
    const botao = $('button', form);
    botao.disabled = true;
    botao.textContent = 'Entrando na lista…';
    msg.className = 'msg';
    msg.textContent = '';
    try {
      const r = await fetch(`${C.supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/entrar_lista_espera`, {
        method: 'POST',
        headers: { apikey: C.supabaseAnonKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_nome: n.slice(0, 80), p_whatsapp: '55' + w, p_trabalho: trabalho.slice(0, 60), p_pagina: nicho, p_origem: naoContar ? { nao_contar: '1' } : (Object.keys(utm).length ? utm : null) })
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const resultado = await r.json();
      fbq('track', 'Lead', { content_category: nicho });
      form.reset();
      msg.className = 'msg ok';
      msg.textContent = resultado === 'ja_inscrito'
        ? 'Esse WhatsApp já está na lista. Avisamos você no lançamento.'
        : 'Pronto, você entrou na lista. Avisamos pelo WhatsApp no dia 01/02.';
    } catch (e) {
      msg.className = 'msg erro';
      msg.textContent = 'Não foi possível salvar agora. Verifique sua internet e toque em "Entrar na lista de espera" de novo.';
    } finally {
      enviando = false;
      botao.disabled = false;
      botao.textContent = 'Entrar na lista de espera';
    }
  });

  // ---------- Contato pelo WhatsApp (aparece só se o número estiver no config) ----------
  if (C.contatoWhatsapp) {
    const d = C.contatoWhatsapp.replace(/\D/g, '');
    const msgZap = encodeURIComponent('Olá! Tenho uma dúvida sobre o Orddy.');
    $$('.js-zap').forEach((a) => { a.href = `https://wa.me/${d}?text=${msgZap}`; a.target = '_blank'; a.rel = 'noopener'; });
    $$('[data-zap]').forEach((el) => { el.hidden = false; });
  }

  // ---------- Contato no rodapé ----------
  const contato = $('#contato');
  if (C.contatoWhatsapp || C.contatoEmail) {
    contato.append('Fale com a gente: ');
    if (C.contatoWhatsapp) {
      const d = C.contatoWhatsapp.replace(/\D/g, '');
      const a = document.createElement('a');
      a.href = 'https://wa.me/' + d;
      a.textContent = 'WhatsApp ' + d.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');
      contato.append(a);
    }
    if (C.contatoEmail) {
      const a = document.createElement('a');
      a.href = 'mailto:' + C.contatoEmail;
      a.textContent = C.contatoEmail;
      if (C.contatoWhatsapp) contato.append(' · ');
      contato.append(a);
    }
  }
}
