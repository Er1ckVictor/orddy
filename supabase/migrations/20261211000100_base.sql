-- Orddy · base do banco (compartilhado entre o app e o site)
--
-- Organização:
--   public  → dados do app (clientes, ordens de serviço, agenda...). Exposto pela API,
--             sempre com RLS (usuario_id = auth.uid()).
--   site    → dados do site de pré-venda (lista de espera). NÃO exposto pela API:
--             o site só fala com ele por funções públicas e controladas.
--
-- Convenções para toda tabela do app (documentação do projeto, regras técnicas):
--   id uuid (gerado no aparelho), usuario_id uuid, criado_em, atualizado_em,
--   excluido_em (exclusão lógica). Dinheiro em centavos (bigint). Datas de calendário
--   como texto AAAA-MM-DD. Use o gatilho public.tocar_atualizado_em().

create schema if not exists site;
comment on schema site is 'Dados do site de pré-venda. Sem acesso direto pela API; use as funções public.entrar_lista_espera e public.contar_lista_espera.';
comment on schema public is 'Dados do app Orddy. Toda tabela tem RLS por usuario_id = auth.uid().';

revoke all on schema site from public, anon, authenticated;

-- Atualiza atualizado_em em qualquer tabela que tenha essa coluna
create or replace function public.tocar_atualizado_em()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.atualizado_em := now();
  return new;
end;
$$;
comment on function public.tocar_atualizado_em() is 'Gatilho padrão: preenche atualizado_em a cada UPDATE.';
revoke all on function public.tocar_atualizado_em() from public, anon, authenticated;
