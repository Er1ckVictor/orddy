# Banco do Orddy (Supabase)

Projeto **orddy** · região São Paulo (sa-east-1) · `https://rfvgzkiczbpprepzhjth.supabase.co`

O mesmo banco atende o **app** e o **site de pré-venda**. Cada um fica no seu espaço:

| Schema | Para quê | Acesso pela API |
|---|---|---|
| `public` | Dados do app (clientes, ordens de serviço, agenda, assinatura...) | Sim, sempre com RLS por `usuario_id = auth.uid()` |
| `site` | Dados do site (lista de espera) | Não. O site só chama as funções abaixo |

## Funções que o site usa

| Função | Quem pode chamar | O que faz |
|---|---|---|
| `public.entrar_lista_espera(p_nome, p_whatsapp, p_trabalho, p_pagina, p_origem)` | visitante sem login (`anon`) | Inscreve na lista. Devolve `ok` ou `ja_inscrito` |
| `public.contar_lista_espera()` | visitante sem login (`anon`) | Devolve só o total de inscritos ativos |

O site usa a **publishable key** (`sb_publishable_...`), que é pública. Ela não lê nem altera tabelas: só executa essas duas funções.

## Regras para as tabelas do app

Seguem as regras técnicas da documentação do projeto:

- `id uuid` gerado no aparelho, `usuario_id uuid`, `criado_em`, `atualizado_em`, `excluido_em` (exclusão lógica).
- Dinheiro em centavos (`bigint`); datas de calendário como texto `AAAA-MM-DD`; carimbos de sincronização em `timestamptz`.
- `alter table ... enable row level security` + política `usuario_id = auth.uid()` em toda tabela.
- Gatilho padrão de `atualizado_em`: `create trigger ... before update ... execute function public.tocar_atualizado_em();`
- A chave `service_role` nunca vai para o app nem para o site.

## Migrações

Ficam em `supabase/migrations/`, em ordem de data. Toda mudança no banco vira um arquivo novo aqui (nunca edite um que já foi aplicado):

1. `20261211000100_base.sql` — schemas, comentários e o gatilho `tocar_atualizado_em`.
2. `20261211000200_site_lista_espera.sql` — tabela `site.lista_espera`, funções e o resumo.
3. `20261211000300_site_permissoes.sql` — funções do site só para `anon`.
4. `20261211000400_site_pagina_petshop.sql` — página do nicho pet passa a ser `petshop`.

## Consultas úteis (SQL Editor)

```sql
-- Inscritos por página
select * from site.lista_espera_resumo;

-- Últimos inscritos
select nome, whatsapp, trabalho, pagina, criado_em
from site.lista_espera where saiu_em is null order by criado_em desc;

-- Marcar quem pediu para sair (LGPD) ou quem comprou
update site.lista_espera set saiu_em = now()    where whatsapp = '5517...';
update site.lista_espera set comprou_em = now() where whatsapp = '5517...';
```
