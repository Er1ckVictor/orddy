// Lê as configurações do arquivo .env (no computador) ou das variáveis de ambiente (na Vercel).
// As variáveis da Vercel têm prioridade sobre o .env.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const arquivo = join(raiz, '.env');
const doArquivo = {};
if (existsSync(arquivo)) {
  for (const linha of readFileSync(arquivo, 'utf8').split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    doArquivo[m[1]] = v;
  }
}
const ler = (k, padrao = '') => (process.env[k] ?? doArquivo[k] ?? padrao).trim();

export const env = {
  siteUrl: ler('SITE_URL', 'https://orddy.com.br').replace(/\/$/, ''),
  caktoAnual: ler('CAKTO_LINK_ANUAL'),
  caktoMensal: ler('CAKTO_LINK_MENSAL'),
  supabaseUrl: ler('SUPABASE_URL'),
  supabaseAnonKey: ler('SUPABASE_PUBLISHABLE_KEY') || ler('SUPABASE_ANON_KEY'),
  metaPixelId: ler('META_PIXEL_ID'),
  vercelAnalytics: ler('VERCEL_ANALYTICS', '1') !== '0',
  ofertaAte: ler('OFERTA_ATE', '2027-02-01T23:59:59-03:00'),
  listaMinimo: Number(ler('LISTA_MINIMO', '50')) || 0,
  contatoWhatsapp: ler('CONTATO_WHATSAPP').replace(/\D/g, ''),
  contatoEmail: ler('CONTATO_EMAIL'),
  resp: {
    nome: ler('RESP_NOME'),
    pessoa: ler('RESP_PESSOA'),
    doc: ler('RESP_DOCUMENTO'),
    endereco: ler('RESP_ENDERECO'),
    email: ler('RESP_EMAIL')
  }
};

// Configuração pública que o navegador recebe (nada secreto aqui: a chave "anon" do Supabase é pública).
export const configPublica = {
  caktoAnual: env.caktoAnual,
  caktoMensal: env.caktoMensal,
  supabaseUrl: env.supabaseUrl,
  supabaseAnonKey: env.supabaseAnonKey,
  metaPixelId: env.metaPixelId,
  vercelAnalytics: env.vercelAnalytics,
  ofertaAte: env.ofertaAte,
  listaMinimo: env.listaMinimo,
  contatoWhatsapp: env.contatoWhatsapp,
  contatoEmail: env.contatoEmail
};
