# <i class="fa-solid fa-heart" aria-hidden="true"></i> Sistema de Login - Casamento Maria & João

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## <i class="fa-solid fa-clipboard" aria-hidden="true"></i> Descrição do Projeto

Sistema de login funcional desenvolvido para um site de casamento, aplicando conceitos de **Interação Humano-Computador (IHC)** com foco em usabilidade e experiência do usuário.

O projeto simula um sistema completo de autenticação para convidados de um casamento, permitindo login, cadastro e recuperação de senha, tudo funcionando de forma local e offline.

### <i class="fa-solid fa-star" aria-hidden="true"></i> Funcionalidades

 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Login com validação** de e-mail e senha
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Cadastro de novos usuários**
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Recuperação de senha** (simulada)
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Login como convidado**
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Indicador de força de senha**
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Opção "Lembrar de mim"** com localStorage
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Feedback visual** em tempo real
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Animações e efeitos** temáticos
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Countdown** para o casamento
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **100% responsivo**
 - <i class="fa-solid fa-check" aria-hidden="true"></i> **Funciona offline**

---

## <i class="fa-solid fa-bullseye" aria-hidden="true"></i> Análise das Metas de Usabilidade

### 1. <i class="fa-solid fa-brain" aria-hidden="true"></i> Fácil de Lembrar Como Usar

- **Layout intuitivo** seguindo padrões de formulários de login amplamente conhecidos
- **Ícones descritivos** acompanham cada campo (<i class="fa-solid fa-envelope" aria-hidden="true"></i> para e-mail, <i class="fa-solid fa-lock" aria-hidden="true"></i> para senha)
- **Labels claros** identificando cada campo de entrada
- **Botões com texto explicativo** ("Entrar com Amor", "Cadastrar")
- **Fluxo linear** e previsível: preencher campos → clicar no botão

### 2. <i class="fa-solid fa-book" aria-hidden="true"></i> Fácil de Entender

- **Linguagem simples e amigável** em português brasileiro
- **Feedback instantâneo** ao digitar (validação em tempo real)
- **Mensagens de erro claras** explicando exatamente o problema
- **Indicador visual de força de senha** com cores (vermelho, amarelo, verde)
- **Dicas de segurança** visíveis durante o preenchimento
- **Estados visuais distintos**: normal, foco, erro, sucesso

### 3. <i class="fa-solid fa-lightbulb" aria-hidden="true"></i> Útil

- **Resolve a necessidade real** de autenticação para acessar informações do casamento
- **Múltiplas opções de acesso**: login tradicional, cadastro ou acesso como convidado
- **Recuperação de senha** para usuários que esqueceram suas credenciais
- **"Lembrar de mim"** evita redigitar o e-mail em acessos futuros
- **Countdown do casamento** fornece informação relevante após login

### 4. <i class="fa-solid fa-shield" aria-hidden="true"></i> Seguro (Percepção do Usuário)

- **Indicador de força de senha** incentiva senhas mais seguras
- **Campo de senha oculto** por padrão com opção de visualizar
- **Dicas de segurança** visíveis durante o preenchimento
- **Ícone de cadeado** no campo de senha transmite segurança
- **Validação de formato de e-mail** antes do envio
- **Confirmação de senha** no cadastro evita erros
- **Caixa de dicas** com boas práticas de segurança

### 5. <i class="fa-solid fa-bolt" aria-hidden="true"></i> Eficiente

- **Validação em tempo real** evita submissões desnecessárias
- **Feedback visual imediato** (ícone ✓ quando campo está correto)
- **Foco automático** no campo de senha após e-mail salvo
- **Tecla Enter** submete o formulário
- **ESC** fecha modais rapidamente
- **Loading spinner** durante processamento indica que algo está acontecendo
- **Toast notifications** informam o usuário sem bloquear a interface

---

## <i class="fa-solid fa-star" aria-hidden="true"></i> Análise das Metas de Experiência

### 1. <i class="fa-solid fa-smile" aria-hidden="true"></i> Agradável

- **Paleta de cores harmoniosa** em tons românticos (dourado, rosa, bege)
- **Fonte elegante "Great Vibes"** para elementos decorativos
- **Transições suaves** em todas as interações
- **Ausência de erros bruscos** - feedback sempre positivo e construtivo

### 2. <i class="fa-solid fa-palette" aria-hidden="true"></i> Esteticamente Apreciável

- **Design visual refinado** com tema de casamento
- **Anéis de casamento animados** como elemento decorativo
- **Gradientes elegantes** no fundo e botões
- **Corações flutuantes** no background
- **Efeito de confetti** ao fazer login com sucesso
- **Sombras suaves** dando profundidade aos elementos
- **Tipografia bem escolhida** combinando elegância e legibilidade

### 3. <i class="fa-solid fa-heart" aria-hidden="true"></i> Emocionalmente Adequado

- **Tema completamente alinhado** com o contexto de casamento
- **Mensagens carinhosas** ("Entrar com Amor", "Bem-vindo ao nosso grande dia")
- **Citação romântica** na lateral esquerda
- **Emojis temáticos** (<i class="fa-solid fa-heart" aria-hidden="true"></i> <i class="fa-solid fa-heart" aria-hidden="true"></i> <i class="fa-solid fa-gem" aria-hidden="true"></i> <i class="fa-solid fa-circle-check" aria-hidden="true"></i>) reforçam o tom emocional
- **Countdown para o casamento** cria expectativa e conexão emocional
- **Celebração visual** (confetti) ao fazer login bem-sucedido

### 4. <i class="fa-solid fa-gift" aria-hidden="true"></i> Satisfatório

- **Confirmação clara de sucesso** com modal celebratório
- **Feedback positivo constante** (ícones de ✓, cores verdes)
- **Sensação de completude** após cada ação bem-sucedida
- **Toast notifications** confirmam ações do usuário
- **Animações de recompensa** (bounce, confetti) reforçam satisfação

### 5. <i class="fa-solid fa-masks-theater" aria-hidden="true"></i> Divertido

- **Animações lúdicas** como corações flutuantes
- **Efeito de confetti** ao fazer login
- **Elementos interativos** que respondem ao hover e click
- **Ícone pulsante** (<i class="fa-solid fa-gem" aria-hidden="true"></i>) na área de login
- **Easter egg no console** com informações de teste

### 6. <i class="fa-solid fa-trophy" aria-hidden="true"></i> Compensador

- **Recompensa visual imediata** após login bem-sucedido
- **Mensagem personalizada** com nome do usuário
- **Informação útil** (countdown) como recompensa por fazer login
- **Animações celebratórias** fazem o usuário se sentir bem-vindo

---

## <i class="fa-solid fa-tools" aria-hidden="true"></i> Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica da página |
| **CSS3** | Estilização, animações e responsividade |
| **JavaScript (ES6+)** | Lógica de validação e interatividade |
| **Google Fonts** | Fontes "Great Vibes" e "Poppins" |
| **LocalStorage** | Persistência da opção "Lembrar de mim" |

### 📦 Sem Dependências Externas

O projeto foi desenvolvido com **vanilla JavaScript**, sem necessidade de:
- <i class="fa-solid fa-xmark" aria-hidden="true"></i> Frameworks (React, Vue, Angular)
- <i class="fa-solid fa-xmark" aria-hidden="true"></i> Bibliotecas (jQuery, Bootstrap)
- <i class="fa-solid fa-xmark" aria-hidden="true"></i> Banco de dados
- <i class="fa-solid fa-xmark" aria-hidden="true"></i> Backend/Servidor
- <i class="fa-solid fa-xmark" aria-hidden="true"></i> Conexão com internet (após carregar fontes)

---

## 🚀 Instruções de Execução

### Método 1: Abrir diretamente
1. Navegue até a pasta do projeto
2. Dê **duplo clique** no arquivo `index.html`
3. O sistema abrirá no seu navegador padrão

### Método 2: Live Server (VS Code)
1. Instale a extensão **Live Server** no VS Code
2. Clique com botão direito em `index.html`
3. Selecione **"Open with Live Server"**

### Método 3: Servidor local simples
```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (npx)
npx serve .
```
Acesse: `http://localhost:8000`

---

## 🔑 Usuários de Teste

| E-mail | Senha | Nome |
|--------|-------|------|
| `convidado@casamento.com` | `Amor2026!` | Convidado Especial |
| `familia@casamento.com` | `Familia123` | Família Silva |
| `amigo@casamento.com` | `Amigo2026` | Amigo Querido |
| `teste@teste.com` | `Teste123!` | Usuário Teste |

-> <i class="fa-solid fa-lightbulb" aria-hidden="true"></i> **Dica:** Você também pode criar novos usuários clicando em "Cadastre-se"!

---

## <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i> Responsividade

O sistema foi desenvolvido com design **mobile-first** e se adapta a:

- <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i> Smartphones (320px+)
- <i class="fa-solid fa-tablet-screen-button" aria-hidden="true"></i> Tablets (768px+)
- <i class="fa-solid fa-laptop" aria-hidden="true"></i> Desktops (1024px+)
- <i class="fa-solid fa-desktop" aria-hidden="true"></i> Telas grandes (1200px+)

---

## ♿ Acessibilidade

- <i class="fa-solid fa-check" aria-hidden="true"></i> Navegação completa por **teclado**
- <i class="fa-solid fa-check" aria-hidden="true"></i> **Labels** associados aos inputs
- <i class="fa-solid fa-check" aria-hidden="true"></i> **Contraste adequado** de cores
- <i class="fa-solid fa-check" aria-hidden="true"></i> **Focus visível** em elementos interativos
- <i class="fa-solid fa-check" aria-hidden="true"></i> **Atributos ARIA** quando necessário
- <i class="fa-solid fa-check" aria-hidden="true"></i> Suporte a **prefers-reduced-motion**
- <i class="fa-solid fa-check" aria-hidden="true"></i> Suporte a **prefers-contrast: high**

---

## 📁 Estrutura de Arquivos

```
tela login/
│
├── index.html      # Estrutura HTML da página
├── style.css       # Estilos e animações
├── script.js       # Lógica JavaScript
└── README.md       # Documentação
```

---

## 📸 Preview

### Tela de Login
- Layout dividido: área decorativa (esquerda) e formulário (direita)
- Anéis de casamento animados
- Formulário com validação em tempo real

### Modal de Sucesso
- Efeito de confetti
- Mensagem personalizada
- Countdown para o casamento

### Validação
- Indicador de força de senha
- Mensagens de erro claras
- Estados visuais (erro/sucesso)

---

## <i class="fa-solid fa-user" aria-hidden="true"></i> Autor

Desenvolvido como projeto acadêmico para a disciplina de **Interação Humano-Computador (IHC)**.

---

## 📄 Licença

Este projeto é de uso acadêmico e pode ser utilizado livremente para fins educacionais.

---

<div align="center">

<i class="fa-solid fa-heart" aria-hidden="true"></i> **Feito com amor para Maria & João** <i class="fa-solid fa-heart" aria-hidden="true"></i>

*"O amor é a poesia dos sentidos" - Honoré de Balzac*

</div>
