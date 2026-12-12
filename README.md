# Orddy

App de controle de serviços para prestadores autônomos que vão até o cliente, buscam ou entregam.

| Pasta | O que é |
|---|---|
| `site/` | Site de pré-venda (estático, publicado na Vercel com Root Directory `site`) |
| `supabase/` | Banco compartilhado entre o site e o app: migrações e guia |
| `app/` | App (Android, Windows e navegador), a criar |

Configurações e dados pessoais ficam no `.env` de cada pasta, que não vai para o GitHub. Veja `site/.env.example`.
