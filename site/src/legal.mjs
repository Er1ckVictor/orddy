// Identificação do responsável e textos legais (LGPD, CDC, Decreto 7.962/2013, Marco Civil da Internet).
import { env } from './env.mjs';

export const RESP = env.resp;

export const VIGENCIA = '11 de dezembro de 2026';

const quem = `<p><b>${RESP.nome}</b>, nome comercial de ${RESP.pessoa}, ${RESP.doc}, com endereço na ${RESP.endereco}. Contato: <a href="mailto:${RESP.email}">${RESP.email}</a>.</p>`;

export const privacidade = {
  slug: 'privacidade',
  titulo: 'Política de privacidade',
  resumo: 'Quais dados o Orddy coleta, para quê, com quem compartilha e como você exerce seus direitos pela Lei Geral de Proteção de Dados (Lei 13.709/2018).',
  corpo: `
<h2>1. Quem cuida dos seus dados</h2>
${quem}
<p>Esse mesmo e-mail é o canal para qualquer pedido sobre dados pessoais.</p>

<h2>2. Dados que coletamos</h2>
<ul>
  <li><b>Lista de espera:</b> nome, WhatsApp, o trabalho que você informou e de qual página ou anúncio você veio.</li>
  <li><b>Compra:</b> nome, e-mail, CPF e dados de pagamento, informados direto na Cakto, que processa o pagamento. Não recebemos nem guardamos dados de cartão.</li>
  <li><b>Conta no app:</b> e-mail, senha (guardada de forma cifrada), plano, validade da assinatura e um identificador de cada aparelho conectado.</li>
  <li><b>O que você cadastra no app:</b> seus clientes (nome, telefone, endereço), serviços, valores e anotações.</li>
  <li><b>Navegação no site:</b> o pixel do Meta registra visitas e cliques para medir os anúncios. A Vercel, que hospeda o site, conta as visitas de forma anônima e sem cookies: página vista, país, tipo de aparelho e navegador.</li>
</ul>
<p>O Orddy não é feito para guardar dados de saúde. Não cadastre esse tipo de informação.</p>

<h2>3. Para que usamos e com qual base legal</h2>
<ul>
  <li>Avisar você sobre o lançamento: <b>consentimento</b>, dado ao entrar na lista de espera.</li>
  <li>Criar sua conta, cobrar a assinatura, sincronizar e guardar seus dados: <b>execução do contrato</b>.</li>
  <li>Guardar registros de acesso e dados de compra pelo tempo que a lei exige: <b>cumprimento de obrigação legal</b>.</li>
  <li>Proteger a conta, evitar fraude e medir os anúncios: <b>legítimo interesse</b>.</li>
</ul>

<h2>4. Os dados dos seus clientes</h2>
<p>Os dados que você cadastra sobre seus clientes são seus. Você é o controlador desses dados e o Orddy é o operador: só os guarda e sincroniza para você usar no app. Cabe a você ter motivo legítimo para registrá-los e atender aos pedidos dos seus clientes.</p>

<h2>5. Com quem compartilhamos</h2>
<ul>
  <li><b>Supabase:</b> guarda a conta e os dados sincronizados, em servidores no Brasil (São Paulo).</li>
  <li><b>Cakto:</b> processa os pagamentos.</li>
  <li><b>Meta:</b> mede o resultado dos anúncios.</li>
  <li><b>Vercel:</b> hospeda o site e conta as visitas de forma anônima.</li>
</ul>
<p>Não vendemos dados. Só os entregamos a autoridades quando a lei ou uma ordem judicial exigir.</p>

<h2>6. Por quanto tempo guardamos</h2>
<ul>
  <li>Lista de espera: até o lançamento ou até você pedir para sair.</li>
  <li>Conta e dados do app: enquanto a conta existir. Ao apagar a conta, os dados são excluídos dos nossos servidores.</li>
  <li>Registros de acesso: 6 meses, como manda o Marco Civil da Internet (Lei 12.965/2014). Dados de compra: pelo prazo das leis fiscais.</li>
</ul>

<h2>7. Segurança</h2>
<p>A conexão com os servidores é criptografada e cada conta só enxerga os próprios dados. No aparelho, o app pode ser protegido por senha (PIN).</p>

<h2>8. Seus direitos</h2>
<p>Você pode, a qualquer momento: confirmar se tratamos seus dados, acessá-los, corrigi-los, levá-los para outro serviço, pedir a exclusão, retirar o consentimento e saber com quem foram compartilhados. No app, use "Baixar meus dados" e "Apagar minha conta e meus dados". Para o resto, escreva para <a href="mailto:${RESP.email}">${RESP.email}</a>. Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>

<h2>9. Cookies</h2>
<p>O site usa cookies do pixel do Meta para medir anúncios. Você pode bloqueá-los nas configurações do seu navegador, sem perder o acesso ao site.</p>

<h2>10. Menores de idade</h2>
<p>O Orddy é para maiores de 18 anos.</p>

<h2>11. Mudanças nesta política</h2>
<p>Quando esta política mudar, avisaremos pelo e-mail da conta ou no app, e a data de vigência no topo desta página será atualizada.</p>
`
};

export const termos = {
  slug: 'termos',
  titulo: 'Termos de uso',
  resumo: 'As regras de uso do Orddy, da compra e da assinatura, de acordo com o Código de Defesa do Consumidor e o Decreto 7.962/2013.',
  corpo: `
<h2>1. Quem oferece o Orddy</h2>
${quem}

<h2>2. O que é o Orddy</h2>
<p>O Orddy é um app de controle de serviços para profissionais autônomos: clientes, ordens de serviço, agenda, valores a receber, orçamentos e recibos. Funciona no Android, no Windows e no navegador. Ao criar uma conta ou comprar, você concorda com estes termos e com a <a href="../privacidade">política de privacidade</a>.</p>

<h2>3. Conta</h2>
<ul>
  <li>Você precisa ter 18 anos ou mais e informar dados verdadeiros.</li>
  <li>A senha é pessoal. Você responde pelo uso da sua conta.</li>
  <li>A conta fica conectada em até 2 aparelhos ao mesmo tempo. Ao entrar num terceiro, o aparelho conectado há mais tempo é desconectado e precisa entrar de novo.</li>
</ul>

<h2>4. Planos e preços</h2>
<ul>
  <li><b>Fundador</b>, para quem assinar até 01/02/2027: R$ 19,90 por mês ou R$ 197 por 12 meses. O preço se mantém enquanto a assinatura estiver ativa, sem interrupção.</li>
  <li><b>Depois do lançamento:</b> R$ 29,90 por mês ou R$ 247 por ano.</li>
  <li>O app é liberado em 01/02/2027. Quem comprou antes começa a contar a assinatura nessa data.</li>
  <li>O pagamento é feito pela Cakto, por Pix ou cartão.</li>
</ul>

<h2>5. Vencimento e bloqueio</h2>
<ul>
  <li>O app avisa 3 dias antes de a assinatura vencer.</li>
  <li>Depois do vencimento, o app continua funcionando por 3 dias, com aviso.</li>
  <li>Sem pagamento, a conta é bloqueada. Mesmo bloqueada, você pode pagar ou baixar todos os seus dados.</li>
  <li>Sem internet, o app funciona por até 15 dias. Depois disso, é preciso conectar para confirmar a assinatura.</li>
</ul>

<h2>6. Arrependimento, garantia e cancelamento</h2>
<ul>
  <li><b>Arrependimento:</b> você pode desistir da compra em até 7 dias depois dela e recebe 100% de volta (art. 49 do Código de Defesa do Consumidor).</li>
  <li><b>Garantia da pré-venda:</b> se o app não for lançado até 01/02/2027, ou se você não gostar em até 7 dias depois de instalar, devolvemos 100% do valor.</li>
  <li><b>Cancelamento:</b> você pode cancelar a renovação quando quiser. O acesso continua até o fim do período já pago.</li>
  <li>Para pedir reembolso ou cancelar, escreva para <a href="mailto:${RESP.email}">${RESP.email}</a>. O valor volta pelo mesmo meio de pagamento.</li>
</ul>

<h2>7. Uso correto</h2>
<ul>
  <li>Use o Orddy só para atividades legais.</li>
  <li>Os dados que você cadastra sobre seus clientes são sua responsabilidade (veja a política de privacidade). Não cadastre dados de saúde.</li>
  <li>Não tente copiar, modificar ou burlar o app ou a assinatura.</li>
</ul>

<h2>8. Funcionamento e seus dados</h2>
<p>Trabalhamos para o Orddy funcionar sem interrupções, mas podem ocorrer falhas e pausas para manutenção. Recomendamos baixar uma cópia dos seus dados de tempos em tempos pela opção "Baixar meus dados".</p>

<h2>9. Mudanças nos termos</h2>
<p>Avisaremos mudanças nestes termos pelo e-mail da conta ou no app, antes de elas valerem. Mudanças de preço não afetam o período que você já pagou.</p>

<h2>10. Atendimento</h2>
<p>Dúvidas, reclamações e pedidos: <a href="mailto:${RESP.email}">${RESP.email}</a>. Respondemos em até 5 dias.</p>

<h2>11. Lei e foro</h2>
<p>Estes termos seguem as leis brasileiras. Fica eleito o foro do domicílio do consumidor.</p>
`
};
