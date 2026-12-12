-- As funções do site são só para visitantes sem login (anon).
-- Usuários logados no app não precisam delas.
revoke execute on function public.entrar_lista_espera(text, text, text, text, jsonb) from authenticated;
revoke execute on function public.contar_lista_espera() from authenticated;
