-- Orddy · site · modo "não contar" (?nao-contar=1)
-- Cadastros feitos nesse modo ficam marcados como teste e não entram no contador nem no resumo.

alter table site.lista_espera add column if not exists teste boolean not null default false;
comment on column site.lista_espera.teste is 'Cadastro feito com ?nao-contar=1 (teste do dono). Não entra nas contagens.';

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
  v_teste boolean := coalesce(p_origem ->> 'nao_contar', '') = '1';
  v_linhas int;
begin
  if v_zap !~ '^55' then v_zap := '55' || v_zap; end if;
  insert into site.lista_espera (nome, whatsapp, trabalho, pagina, origem, teste)
  values (btrim(p_nome), v_zap, btrim(p_trabalho), left(p_pagina, 40), p_origem, v_teste)
  on conflict (whatsapp) do nothing;
  get diagnostics v_linhas = row_count;
  return case when v_linhas = 1 then 'ok' else 'ja_inscrito' end;
end;
$$;

create or replace function public.contar_lista_espera()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::int from site.lista_espera where saiu_em is null and not teste;
$$;

create or replace view site.lista_espera_resumo
with (security_invoker = true) as
select pagina,
       count(*) filter (where saiu_em is null)        as inscritos,
       count(*) filter (where comprou_em is not null) as compraram,
       max(criado_em)                                  as ultimo_cadastro
from site.lista_espera
where not teste
group by pagina;
comment on view site.lista_espera_resumo is 'Inscritos e compras por página do site (sem os testes de ?nao-contar=1).';
