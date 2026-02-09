# Google Analytics 4 Setup Guide

## Passo a Passo para Configurar Google Analytics

### 1. Criar Conta Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com)
2. Clique em **"Começar"** (ou **"Start measuring"** se em inglês)
3. Faça login com sua conta Google (crie uma se necessário)

### 2. Criar Propriedade

1. Clique em **"Criar"** → **"Propriedade"**
2. Preencha os dados:
   - **Nome da propriedade**: "Wilker Tezoto Advogado"
   - **Fuso horário**: "América/São Paulo"
   - **Moeda**: "BRL (R$)"
3. Clique em **"Criar"**

### 3. Criar Stream da Web

1. Selecione **"Web"** como tipo de plataforma
2. Preencha os dados:
   - **URL do site**: `https://wilker-tezoto-advogado.manus.space` (ou seu domínio customizado)
   - **Nome do stream**: "Wilker Tezoto Website"
3. Clique em **"Criar stream"**

### 4. Copiar Measurement ID

1. Na página do stream, você verá o **Measurement ID** (começa com "G-")
2. Copie este ID (exemplo: `G-XXXXXXXXXX`)

### 5. Adicionar ao Site

#### Opção A: Via Variável de Ambiente (Recomendado)

1. Acesse o Management UI do seu site no Manus
2. Vá para **Settings** → **Secrets**
3. Clique em **"Add Secret"**
4. Preencha:
   - **Key**: `VITE_GA_MEASUREMENT_ID`
   - **Value**: Cole o Measurement ID (ex: `G-XXXXXXXXXX`)
5. Clique em **"Save"**
6. Reinicie o dev server

#### Opção B: Editar Código Diretamente

1. Abra o arquivo `client/src/components/GoogleAnalytics.tsx`
2. Localize a linha: `const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';`
3. Substitua `'G-XXXXXXXXXX'` pelo seu Measurement ID real
4. Salve e faça deploy

### 6. Verificar Instalação

1. Acesse seu site
2. Abra o **Google Analytics** em outra aba
3. Vá para **Relatórios** → **Tempo real**
4. Você deve ver uma sessão ativa mostrando sua visita

## Métricas Rastreadas Automaticamente

O site rastreia automaticamente:

- ✅ **Visualizações de página** - Cada página visitada
- ✅ **Tempo na página** - Quanto tempo o usuário fica em cada página
- ✅ **Taxa de rejeição** - Usuários que saem sem interagir
- ✅ **Origem do tráfego** - De onde vêm os visitantes (Google, redes sociais, etc.)
- ✅ **Dispositivos** - Desktop, mobile, tablet
- ✅ **Localização geográfica** - País, cidade dos visitantes

## Eventos Customizados Rastreados

Além das métricas automáticas, o site rastreia eventos específicos:

### Conversão
- `agendamento_click` - Clique no botão "Agendar Consulta"
- `contact_form_submit` - Envio do formulário de contato
- `newsletter_signup` - Inscrição na newsletter (quando implementada)

### Engajamento
- `article_click` - Clique em artigos do blog
- `whatsapp_click` - Clique no botão WhatsApp
- `instagram_click` - Clique no botão Instagram
- `blog_category_filter` - Filtro de categoria no blog
- `map_view` - Visualização do mapa de localização

## Acessar Relatórios

### Dashboard Principal
1. Vá para **Google Analytics**
2. Clique em **"Relatórios"** no menu esquerdo
3. Explore as seções:
   - **Tempo real** - Visitantes agora
   - **Usuários** - Dados demográficos
   - **Aquisição** - Como os usuários chegam
   - **Engajamento** - Interações no site
   - **Monetização** - (Se configurado)

### Relatórios Recomendados

**Para Advogado:**
1. **Páginas mais visitadas** - Quais conteúdos interessam mais
2. **Tempo na página** - Qual artigo prende mais atenção
3. **Eventos de conversão** - Quantos clicaram em "Agendar"
4. **Origem do tráfego** - De onde vêm seus potenciais clientes
5. **Localização geográfica** - Quais regiões de São Paulo visitam mais

## Dicas Importantes

### ⚠️ Privacidade e LGPD
- Google Analytics coleta dados de usuários
- Você DEVE adicionar aviso de cookies no site
- Respeite a LGPD (Lei Geral de Proteção de Dados)

### 📊 Metas (Goals)
Recomendo criar metas para rastrear conversões:
1. Clique em "Conversões" → "Criar nova conversão"
2. Defina eventos como meta (ex: `agendamento_click`)
3. Acompanhe quantos usuários completam cada ação

### 🔍 Filtros
Use filtros para excluir seu próprio tráfego:
1. Vá para **Admin** → **Filtros**
2. Crie filtro para excluir seu IP
3. Assim suas visitas não contaminam os dados

## Troubleshooting

### Nenhum dado aparece no Google Analytics
1. Verifique se o Measurement ID está correto
2. Aguarde 24-48 horas para dados históricos aparecerem
3. Verifique em "Tempo real" se há atividade
4. Abra o console do navegador (F12) e procure por erros

### Dados inconsistentes
1. Verifique se há filtros ativos
2. Confirme o fuso horário está correto
3. Aguarde mais tempo para dados se consolidarem

## Próximos Passos

1. **Adicionar aviso de cookies** - Conformidade com LGPD
2. **Criar metas de conversão** - Rastrear agendamentos
3. **Configurar alertas** - Notificações de picos de tráfego
4. **Análise semanal** - Revisar relatórios regularmente

---

**Dúvidas?** Consulte a [documentação oficial do Google Analytics](https://support.google.com/analytics)
