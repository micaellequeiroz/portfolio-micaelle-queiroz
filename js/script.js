/* =================================================================
   PORTFÓLIO - MICAELLE DE SOUZA QUEIROZ
   JavaScript principal
   Funcionalidades:
     1. Validação do formulário de contato
     2. Simulação do envio com mensagem de sucesso
     3. Menu hambúrguer responsivo
     4. Destaque do link ativo no menu conforme a seção visível
   ================================================================= */


/* =================================================================
   1. ESPERAR O DOM CARREGAR ANTES DE RODAR QUALQUER COISA
   ================================================================= */

/*
  DOMContentLoaded dispara quando o HTML terminou de ser carregado
  e convertido em DOM. Garantimos que todos os elementos existem
  antes de tentar manipulá-los.
*/
document.addEventListener('DOMContentLoaded', function() {


  /* =================================================================
     2. MENU HAMBÚRGUER (MOBILE)
     ================================================================= */

  // Pega os elementos do DOM que vamos manipular
  const botaoMenu = document.getElementById('menuToggle');
  const menuPrincipal = document.getElementById('navPrincipal');

  // Quando o botão hambúrguer for clicado, alterna a classe 'aberto' no menu
  botaoMenu.addEventListener('click', function() {
    menuPrincipal.classList.toggle('aberto');
  });

  /*
    Fecha o menu automaticamente quando o usuário clica em algum link.
    Sem isso, no mobile, o menu fica aberto depois de navegar.
  */
  const linksMenu = menuPrincipal.querySelectorAll('a');
  linksMenu.forEach(function(link) {
    link.addEventListener('click', function() {
      menuPrincipal.classList.remove('aberto');
    });
  });


  /* =================================================================
     3. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     ================================================================= */

  // Pega os elementos do formulário
  const formulario = document.getElementById('formContato');
  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');
  const mensagemSucesso = document.getElementById('mensagemSucesso');

  /*
    Função auxiliar: mostra mensagem de erro em um campo.
    Adiciona a classe 'com-erro' no container (pro CSS deixar borda vermelha)
    e escreve o texto no <span class="mensagem-erro">.
  */
  function mostrarErro(campoId, mensagem) {
    const campo = document.getElementById(campoId);
    const containerCampo = campo.parentElement; // a div.campo que envolve o input
    const spanErro = document.getElementById('erro' + campoId.charAt(0).toUpperCase() + campoId.slice(1));

    containerCampo.classList.add('com-erro');
    spanErro.textContent = mensagem;
  }

  /*
    Função auxiliar: limpa erro de um campo específico.
  */
  function limparErro(campoId) {
    const campo = document.getElementById(campoId);
    const containerCampo = campo.parentElement;
    const spanErro = document.getElementById('erro' + campoId.charAt(0).toUpperCase() + campoId.slice(1));

    containerCampo.classList.remove('com-erro');
    spanErro.textContent = '';
  }

  /*
    Função auxiliar: limpa todos os erros do formulário.
  */
  function limparTodosErros() {
    limparErro('nome');
    limparErro('email');
    limparErro('mensagem');
  }

  /*
    Função que valida se um e-mail tem formato minimamente válido.
    A expressão regular abaixo verifica o padrão "algo@algo.algo".
    Não é perfeita (nenhuma regex de email é), mas cobre os casos comuns
    e é o que o enunciado pede: "formato válido (exemplo: usuario@dominio.com)".
  */
  function emailValido(email) {
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padraoEmail.test(email);
  }

  /*
    Função principal de validação.
    Retorna true se tudo está ok, false se encontrou erro.
    Usa uma flag em vez de retornar no primeiro erro, pra mostrar
    TODOS os erros de uma vez (melhor UX que mostrar um de cada vez).
  */
  function validarFormulario() {
    limparTodosErros();
    let valido = true;

    // Validação do nome — não pode estar vazio nem ser só espaços
    const nome = campoNome.value.trim();
    if (nome === '') {
      mostrarErro('nome', 'Por favor, informe seu nome.');
      valido = false;
    } else if (nome.length < 2) {
      mostrarErro('nome', 'O nome deve ter pelo menos 2 caracteres.');
      valido = false;
    }

    // Validação do e-mail — precisa existir e ter formato válido
    const email = campoEmail.value.trim();
    if (email === '') {
      mostrarErro('email', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!emailValido(email)) {
      mostrarErro('email', 'Informe um e-mail válido (ex: voce@exemplo.com).');
      valido = false;
    }

    // Validação da mensagem — não vazia e com algum tamanho mínimo
    const mensagem = campoMensagem.value.trim();
    if (mensagem === '') {
      mostrarErro('mensagem', 'Por favor, escreva uma mensagem.');
      valido = false;
    } else if (mensagem.length < 10) {
      mostrarErro('mensagem', 'A mensagem deve ter pelo menos 10 caracteres.');
      valido = false;
    }

    return valido;
  }

  /*
    Handler do evento submit do formulário.
    Impede o comportamento padrão (recarregar a página),
    valida, e se estiver ok simula o envio.
  */
  formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // impede o comportamento padrão do form

    // Esconde mensagem de sucesso se estiver visível de um envio anterior
    mensagemSucesso.hidden = true;

    if (validarFormulario()) {
      /*
        SIMULAÇÃO DO ENVIO.
        Em um projeto real, aqui faríamos fetch() ou XMLHttpRequest
        pra mandar os dados pra um servidor. Como o enunciado pede
        SIMULAÇÃO, só exibimos a confirmação e limpamos os campos.
      */
      formulario.reset(); // limpa todos os campos
      mensagemSucesso.hidden = false; // mostra a mensagem de sucesso

      // Rola até a mensagem de sucesso pra garantir que o usuário a veja
      mensagemSucesso.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Esconde a mensagem automaticamente após 5 segundos
      setTimeout(function() {
        mensagemSucesso.hidden = true;
      }, 5000);
    }
  });

  /*
    Limpa o erro de um campo enquanto o usuário digita.
    Melhora a experiência — erro some assim que ele começa a corrigir.
  */
  campoNome.addEventListener('input', function() { limparErro('nome'); });
  campoEmail.addEventListener('input', function() { limparErro('email'); });
  campoMensagem.addEventListener('input', function() { limparErro('mensagem'); });


  /* =================================================================
     4. DESTAQUE DO LINK ATIVO NO MENU CONFORME A SEÇÃO VISÍVEL
     Interação simples adicional, sugerida no enunciado
     ================================================================= */

  const secoes = document.querySelectorAll('section[id]');
  const linksNavegacao = document.querySelectorAll('.nav-principal a');

  /*
    A cada scroll da página, verifica qual seção está mais visível
    no viewport e destaca o link correspondente no menu.
  */
  window.addEventListener('scroll', function() {
    let secaoAtual = '';
    const posicaoScroll = window.scrollY + 100; // 100px de tolerância pro cabeçalho fixo

    secoes.forEach(function(secao) {
      const topoSecao = secao.offsetTop;
      const alturaSecao = secao.offsetHeight;

      if (posicaoScroll >= topoSecao && posicaoScroll < topoSecao + alturaSecao) {
        secaoAtual = secao.getAttribute('id');
      }
    });

    // Remove o destaque de todos os links e adiciona só no ativo
    linksNavegacao.forEach(function(link) {
      link.classList.remove('ativo');
      if (link.getAttribute('href') === '#' + secaoAtual) {
        link.classList.add('ativo');
      }
    });
  });

  /* =================================================================
     5. EASTER EGG DOS GATOS
     3 cliques na palavra "gatos" revelam fotos dos gatos da Micaelle,
     conectadas visualmente à foto principal.
     1 clique em qualquer lugar esconde o easter egg.
     ================================================================= */

  const palavraGatos = document.getElementById('palavraGatos');
  const gatosEasterEgg = document.getElementById('gatosEasterEgg');

  // Contador de cliques na palavra
  let contadorCliques = 0;
  let timeoutReset;

  palavraGatos.addEventListener('click', function(evento) {
    /*
      Se os gatos já estão visíveis, um clique na palavra esconde
      (atende ao requisito: "basta clicar uma vez pra esconder").
      evento.stopPropagation() impede que o clique suba pro document
      e acabe disparando a regra de "clique em qualquer lugar esconde".
    */
    if (gatosEasterEgg.classList.contains('ativo')) {
      gatosEasterEgg.classList.remove('ativo');
      contadorCliques = 0;
      evento.stopPropagation();
      return;
    }

    contadorCliques++;

    /*
      Se o usuário clicar 1 vez e parar, reseta o contador
      depois de 1 segundo. Isso evita que cliques dispersos no tempo
      sejam acumulados pra sempre.
    */
    clearTimeout(timeoutReset);
    timeoutReset = setTimeout(function() {
      contadorCliques = 0;
    }, 1000);

    // No segundo clique dentro do intervalo, revela os gatos
    if (contadorCliques >= 2) {
      gatosEasterEgg.classList.add('ativo');
      contadorCliques = 0;
      evento.stopPropagation();
    }
  });
  /*
    Clique em qualquer lugar do documento esconde o easter egg,
    desde que ele esteja visível.
  */
  document.addEventListener('click', function(evento) {
    // Só atua se os gatos estão visíveis
    if (!gatosEasterEgg.classList.contains('ativo')) {
      return;
    }

    // Se o clique foi na própria palavra "gatos", o handler dela cuida
    if (evento.target === palavraGatos) {
      return;
    }

    // Esconde o easter egg
    gatosEasterEgg.classList.remove('ativo');
  });
}); // fim do DOMContentLoaded