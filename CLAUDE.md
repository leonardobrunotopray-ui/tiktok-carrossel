# Contexto do projeto: TikTok @grana.descomplicadaa

Este arquivo é a memória do projeto. Leia antes de qualquer tarefa. Atualize ao final de cada mudança importante.

## O canal
- Conta TikTok: **@grana.descomplicadaa** (nome "Grana Descomplicada"), nicho **finanças pessoais**, público brasileiro.
- Formato: **carrossel de imagens** (posts de foto), 1 por dia, publicado por volta das **19h** (Brasília).
- O dono usa **celular Android** (navegador Brave/Chrome), não tem computador no fluxo. Escreva sempre em português, com passos simples para o celular.
- Objetivo: ganhar seguidores, depois monetizar (produto próprio como planilha, parcerias, Creator Rewards só para vídeos de 1+ minuto).

## Como o sistema funciona
- Repositório público `leonardobrunotopray-ui/tiktok-carrossel`. Site no GitHub Pages: https://leonardobrunotopray-ui.github.io/tiktok-carrossel/
- Cada post é uma pasta `posts/AAAA-MM-DD-tema/` com `post.json`. Se tiver `slides`, `bin/gerar.js` (Playwright + `templates/slide.html`) gera `01.jpg`, `02.jpg`… 1080×1920.
- `bin/postar.js` envia pela **Content Posting API** (photo post, `PULL_FROM_URL` do GitHub Pages). `publicado.json` marca o que já saiu.
- Workflows (aba Actions):
  - **Publicar no TikTok** (`publicar.yml`): agenda 5 tentativas por dia (17:07, 17:37, 18:07, 18:37, 19:07 de Brasília) porque o cron do GitHub atrasa 30–90 min. Trava: no máximo 1 post por dia (horário de Brasília). Manual: input `pasta` (vazio = próximo da fila) e `teste`.
  - **Autorizar TikTok** (`autorizar.yml`): 1ª rodada sem input mostra link (via `autorizar.html`, que decodifica o Client key; o GitHub mascara secrets até em base64, por isso hex invertido); 2ª rodada com `url_retorno` (URL da `callback.html`).
  - **Atualizar site** (`site.yml`): deploy do Pages; os workflows disparam ele depois de commits do bot.
- Tokens: `tokens.enc` (AES-256-GCM com o secret `TIKTOK_TOKEN_KEY`), renovados a cada execução.
- Secrets do repo: `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_TOKEN_KEY`. Nunca pedir valores no chat.
- `aprovar.html`: tela de aprovação (privacidade sem padrão, comentários, conteúdo comercial, consentimento) exigida pelas regras do TikTok. Publicação direta só sai com `aprovacao.json`. Usa um token do GitHub salvo no celular.

## Situação do app no TikTok
- App "Carrossel Finanças" no portal developers.tiktok.com, usando o **Sandbox "GRANA"** (Client key começa com `sbaw`). Target user: grana.descomplicadaa.
- Prefixo de URL verificado: `https://leonardobrunotopray-ui.github.io/tiktok-carrossel/` (arquivos `tiktok*.txt` na raiz — não apagar).
- **Sem auditoria**: publicação direta falha (`unaudited_client_can_only_post_to_private_accounts`). Por isso todos os posts usam **`"mode": "rascunho"`**: chegam em **Caixa de entrada → Notificações do sistema** do app e o dono escolhe a música e publica. Às vezes o TikTok segura o aviso (aconteceu em 27/11); aí reenviar ou mandar as imagens pelo chat.
- Para sair do Sandbox: gravar vídeo de demonstração usando `aprovar.html` e enviar o App review (texto em inglês já foi redigido na conversa original). Risco de recusa por ser app de uso pessoal.

## Regras de conteúdo (aprendidas com os dados)
- Semana 1: Reserva 101 views/1 curtida; Gastos invisíveis 120/1/1 seguidor; Teste "pronto para investir" 144/3/1 seguidor (melhor). Média de só **1,9 fotos vistas** por post → as pessoas param na capa. ~95% do tráfego vem do Para Você.
- Semana 2 (29/11–05/12): 1,1 mil views (+53%), 16 curtidas, 1 comentário, 1 compartilhamento, 7 visitas ao perfil; 147 seguidores em 06/12. Melhor: "Ganha R$ 3.000? Divide assim" (50-30-20) com 160 views, 29% vindo da **busca** ("organização financeira", "como se organizar financeiramente") e continua crescendo; posts só de Para Você morrem no 1º dia. Fotos vistas seguem 1,5–1,7 (~13% chegam ao fim). Capa amarela ainda não mudou a retenção. Busca também em dívida ("como negociar dívida no Serasa").
- Semana 3 (08–14/12, 1ª com estilo notas): 1,5 mil views (+28%), 17 curtidas, **0 comentários**, 4 compartilhamentos, 151 seguidores. Notas ficaram entre os melhores (144–170 views) vs amarelos 41–134 (exceto Reserva 178). Fotos vistas: 1,5/5 a 1,8/5 (ainda saem após 2 fotos). Busca forte no post de dívida (17,9%: "serasa negociação") e "como se organizar financeiramente" nos de salário. **"Quanto tempo pra juntar R$ 1.000" (13/12) explodiu depois: 407 views em 15/12** (relatório de 7 dias fecha com atraso e só mostrava 60). Fórmula vencedora: capa já entrega a tabela inteira + "escolhe antes de arrastar". LISTA/PLANILHA: 0 comentários → demanda da planilha não validada; foco em crescer antes de produto.
- Semana 4 (14–20/12): **2.448 views (+77%)**, 33 curtidas (+57%), 153 seguidores (+3), 1º comentário (no R$ 5.000). **Busca virou 39% do tráfego**: "Quanto tempo pra juntar R$ 5.000" 587 views (56% busca) e "R$ 1.000" 525 (71% busca), termos "como juntar dinheiro" (54–68%), "como guardar dinheiro", "juntando dinheiro tabela 1000reais", "melhor forma pra juntar 5 mil". Esses crescem por dias; posts só de Para Você (13º 141, Serasa 150, salário mínimo 158) morrem no 1º dia. Fotos vistas 1,3/4 a 1,4/5: a maioria sai após 2 fotos. Público: 51% mulheres, maioria 25–54 anos, 96–99% Brasil.
- **A partir de 21/12: posts com 2 slides** (decisão do dono). Slide 1 = capa com a tabela/resposta completa + "escolhe antes de arrastar"; slide 2 = escolha/dica + CTA fácil + aviso. Série principal "quanto tempo pra juntar R$ X" (termo de busca no título e legenda). Hashtags: #comojuntardinheiro #guardardinheiro #comoguardardinheiro #financaspessoais #educacaofinanceira.
- Posts de 04/12 e 05/12 não foram publicados pelo dono (não aparecem no Studio); reenfileirados como 08/12 e 09/12.
- Termos que trouxeram busca: "guardar dinheiro", "reserva de emergência ganhando pouco", "gastos financeiros", "investe ou não".
- Padrão atual (desde 01/12):
  - Capa com `"fundo": "ouro", "grande": true` (amarela, palavra-chave em tarja via `*asteriscos*`), texto curto e uma curiosidade ("o nº 2 junta R$ 1.378").
  - 6 a 8 slides, uma ideia por slide, pouco texto. Último slide também `"fundo": "ouro"`.
  - Chamada de participação: comentar número/escolha/valor; formatos de teste e "escolha antes de arrastar" funcionam melhor.
  - Palavras buscadas no título e na legenda; 5 hashtags.
  - `"marca": "@grana.descomplicadaa"`, `"mode": "rascunho"`, `aviso` educativo ("Conteúdo educativo. Não é recomendação…").
- **Teste a partir de 10/12: estilo "bloco de notas"** (`"tipo": "notas"` em todos os slides; campos titulo, nota_titulo, data, linhas, riscar, total, rodape, mostrar_aviso no último). 4–5 slides, título com termo de busca, legenda diz "exemplo pra você copiar". Chamada "comenta LISTA" testa demanda pela planilha (meta: 5+ comentários na semana). Também existe capa com foto (`"foto": "assets/fotos/x.jpg"`), mas o dono preferiu testar só notas; foto de IA exige selo de IA no TikTok.
- **Estilo "verde"** (19/12, criado a partir de um carrossel no Claude Design: https://claude.ai/artifact/PatH1K7aDF21ARDYtcK1Me): `"tipo": "verde"` com campos kicker, titulo (*destaque*), texto_antes, barras (52 barrinhas), tabela {cab, linhas}, total [rótulo, valor], checks [...], grade [[n, texto]] (2x2, a última amarela), frase (*destaque*), texto, mostrar_aviso. Fundo #0E3B2C, cartões #FBF7EC, amarelo #F2C14E, Archivo Black + Inter. Em teste contra o estilo notas.
- **Foto de capa gerada por IA (teste a partir de 24/12, dia sim, dia não, só no estilo verde):** o post.json leva `"foto_prompt"`. A tarefa agendada "Foto da capa do dia" (todo dia 15:14) gera 1 imagem na ElevenLabs (bytedance-seedream-5-pro, generations_count 1; plano grátis = poucas imagens/dia; sai 16:9), baixa o full_res_url, roda `python3 bin/aplicar_foto.py <pasta> <imagem>` (recorta 1080×1920, salva em assets/fotos/<pasta>.jpg e grava `foto` no slide 1), `node bin/gerar.js <pasta>`, commit e push antes das 17h. Falhou? Post sai sem foto. No estilo verde a foto vira fundo com escurecido (classe vfoto). Prompts: cenas sem notas de real em close (a IA erra), sem rosto, sem texto. **Lembrar o dono de ativar o selo "Conteúdo gerado por IA" ao publicar.**
- Conferir toda conta e toda regra citada (leis, FGC, prazos). Não prometer resposta individual nos comentários (não há API para responder); "comenta X" deve prometer um próximo post.
- Use `R$ ` (não quebra) e `\n` para controlar quebras nos títulos; revise as imagens geradas antes de subir.

## Fila e agenda
- Publicados: 25/11 a 03/12. Na fila: 06/12 "13º salário", 07/12 "R$ 1 milhão ou 1 centavo dobrando", 08/12 "Ganha pouco? Dá pra guardar" e 09/12 "Reserva ganhando pouco" (reenvios). Semana de teste no estilo notas: 10/12 "Anotei tudo e achei R$ 300 vazando" (CTA LISTA), 11/12 modelo 70-10-10-10 (CTA PLANILHA = teste de demanda), 12/12 negociar dívida (CTA PARCELA, promete post de cálculo da parcela), 13/12 juntar R$ 1.000 (CTA 5/10/50/100), 14/12 gastos pequenos R$ 4 mil/ano (CTA CAFÉ/LANCHE/CORRIDA). A fila acabou em 14/12 e 15/12 ficou sem post; 15/12 "Parcela que cabe no salário" (cumpre a promessa do CTA PARCELA) foi criado e enviado à mão na noite de 15/12. Semana 16–20/12 (fórmula do R$ 1.000: tabela na capa + escolha): 16 juntar R$ 5.000, 17 acordo Serasa R$ 1.000 (busca "serasa negociação"), 18 13º R$ 1.500 o que fazer, 19 salário mínimo R$ 1.621 dividido, 20 teste SIM/NÃO organização. Semana 21–27/12 (2 slides, alternando notas e verde): 21 Natal 2027 (verde), 22 juntar R$ 500 (notas), 23 tabela pra juntar R$ 1.000 (notas, CTA TABELA = teste de demanda de tabela/planilha imprimível; promete post com a versão pra imprimir), 24 juntar R$ 2.000 em 2027 (verde + foto), 25 juntar R$ 10.000 (verde), 26 reserva R$ 3.000 com salário mínimo (verde + foto), 27 juntar R$ 20.000 (verde). **Fila acaba em 27/12.** CTAs agora pedem só número/palavra fácil, porque ninguém comentou. Na análise de 14/12 contar comentários LISTA/PLANILHA e comparar fotos vistas do estilo notas com 1,5–1,7.
- Infoproduto (06/12): ideia de planilha "salário organizado para quem ganha até 2 salários" (50-30-20 adaptado + reserva), ticket baixo, testar demanda no orgânico antes de produzir. Sem link na bio (147 seguidores). Dono não quer aparecer em vídeo por enquanto.
- Análise semanal: todo domingo o dono manda prints do TikTok Studio (visualizações, curtidas, comentários, compartilhamentos, salvamentos, fotos vistas, seguidores). Compare com a semana anterior e ajuste formato/temas.
- Tarefas agendadas na conta (claude-code-remote): lembrete de análise em 06/12 20h (trig_01TYP7ej1QCuVQudHX8Su5n2); reserva diária de imagens às 18:45 **desligada** a pedido do dono (trig_01AhdjJNdsPzatztabPX5XEL, pode religar); **"Foto da capa do dia"** todo dia 15:14 (trig_01G2UVbCBSPX3gJ3She5o4af, aprovação automática, push); lembrete de vídeos curtos + análise em 28/12 10h (trig_0115grRGKYpH9FGrGmVs8YK5).

## Ideias pendentes
- Próxima semana (lembrete agendado p/ 28/12): começar **vídeos curtos fáceis de produzir** (uma imagem com movimento/zoom, texto animado) para chamar atenção; vídeos de 1+ min também abrem Creator Rewards.
- Parte 3 dos "DÍVIDA" já saiu (01/12). Possível série "mitos do dinheiro", "planilha 50-30-20" como produto quando passar de 1 mil seguidores.
- Relatório automático de métricas exigiria escopos `video.list`/`user.info.stats` e nova autorização.
