-- Orddy · site · lista de espera da pré-venda

create table if not exists site.lista_espera (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null check (char_length(nome) between 2 and 80),
  whatsapp       text not null unique check (whatsapp ~ '^55[1-9]{2}9?[0-9]{8}$'),
  trabalho       text not null check (char_length(trabalho) between 2 and 60),
  pagina         text check (char_length(pagina) <= 40),
  origem         jsonb check (origem is null or pg_column_size(origem) < 2000),
  criado_em      timestamptz not null default now(),
  atualizado_em  timestamptz not null default now(),
  saiu_em        timestamptz,
  comprou_em     timestamptz
);
comment on table site.lista_espera is 'Quem entrou na lista de espera pelo site. Nome e WhatsApp só para avisar do lançamento.';
comment on column site.lista_espera.whatsapp is 'Só números, com 55 + DDD.';
comment on column site.lista_espera.trabalho is 'O trabalho que a pessoa digitou no formulário.';
comment on column site.lista_espera.pagina is 'Página de origem: geral, climatizacao, manutencao, banho-e-tosa.';
comment on column site.lista_espera.origem is 'UTMs do anúncio (utm_source, utm_campaign...).';
comment on column site.lista_espera.saiu_em is 'Pediu para sair da lista (LGPD).';
comment on column site.lista_espera.comprou_em is 'Virou cliente Fundador.';

create index if not exists lista_espera_criado_em_idx on site.lista_espera (criado_em desc);
create index if not exists lista_espera_pagina_idx on site.lista_espera (pagina);

alter table site.lista_espera enable row level security;

drop trigger if exists lista_espera_atualizado_em on site.lista_espera;
create trigger lista_espera_atualizado_em
  before update on site.lista_espera
  for each row execute function public.tocar_atualizado_em();

create or replace function public.entrar_lista_espera(
  p_nome text,
  p_whatsapp text,
  p_trabalho text,
  p_pagina text default null,
  p_origem jsonb default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_zap text := regexp_replace(coalesce(p_whatsapp, ''), '\D', '', 'g');
  v_linhas int;
begin
  if v_zap !~ '^55' then v_zap := '55' || v_zap; end if;
  insert into site.lista_espera (nome, whatsapp, trabalho, pagina, origem)
  values (btrim(p_nome), v_zap, btrim(p_trabalho), left(p_pagina, 40), p_origem)
  on conflict (whatsapp) do nothing;
  get diagnostics v_linhas = row_count;
  return case when v_linhas = 1 then 'ok' else 'ja_inscrito' end;
end;
$$;
comment on function public.entrar_lista_espera(text, text, text, text, jsonb) is 'Site: inscreve na lista de espera. Valida pelos limites da tabela.';

create or replace function public.contar_lista_espera()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::int from site.lista_espera where saiu_em is null;
$$;
comment on function public.contar_lista_espera() is 'Site: total de inscritos ativos na lista de espera.';

revoke all on function public.entrar_lista_espera(text, text, text, text, jsonb) from public;
revoke all on function public.contar_lista_espera() from public;
grant execute on function public.entrar_lista_espera(text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.contar_lista_espera() to anon, authenticated;

create or replace view site.lista_espera_resumo
with (security_invoker = true) as
select pagina,
       count(*) filter (where saiu_em is null)        as inscritos,
       count(*) filter (where comprou_em is not null) as compraram,
       max(criado_em)                                  as ultimo_cadastro
from site.lista_espera
group by pagina;
comment on view site.lista_espera_resumo is 'Inscritos e compras por página do site.';
