// ---------- Menu mobile ----------
      (function(){
        var toggle = document.getElementById('navToggle');
        var nav = document.getElementById('mainNav');
        toggle.addEventListener('click', function(){
          var open = nav.classList.toggle('open');
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        nav.addEventListener('click', function(e){
          if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
        });
      })();

      // ---------- Parâmetros ----------
      (function(){
        var data = {
          cm: { sigla:'CM · Parâmetro 1 de 5', title:'Configuração de mão',
            text:'É a forma que a mão assume ao produzir o sinal — quais dedos estão estendidos, flexionados ou unidos. É a base do alfabeto manual e dos números em Libras. Dois sinais podem compartilhar tudo, menos a configuração: aí, são sinais diferentes.',
            example:'O sinal de “remédio”, no capítulo de fonologia, é descrito com configuração de mão em “1” (o número cardinal um). A configuração é tão determinante que o alfabeto manual inteiro se constrói a partir dela.' },
          pa: { sigla:'PA · Parâmetro 2 de 5', title:'Ponto de articulação',
            text:'É o lugar onde o sinal é realizado: na cabeça, no tronco, no braço, na mão de apoio ou no espaço neutro à frente do corpo. Mudar o ponto de articulação, mantendo todo o resto igual, pode mudar totalmente o sinal.',
            example:'O sinal de “bonito” é feito com movimento à frente da face — seu ponto de articulação é a cabeça. Já outros sinais se apoiam no braço ou no tronco, e cada localização carrega significado.' },
          mv: { sigla:'M · Parâmetro 3 de 5', title:'Movimento',
            text:'É o deslocamento das mãos no espaço: retilíneo, circular, para cima e para baixo, com repetição ou sem. Nem todo sinal tem movimento — há sinais estáticos — e outros combinam dois movimentos ao mesmo tempo, com as duas mãos.',
            example:'No capítulo, “brincar” tem movimento circular, enquanto “verdade” se move para cima e para baixo. O movimento não é enfeite: ele atua na gramática, na morfologia e na fonologia do sinal.' },
          or: { sigla:'O · Parâmetro 4 de 5', title:'Orientação',
            text:'É a direção para a qual a palma da mão está voltada durante o sinal: para cima, para baixo, para o corpo, para o interlocutor. É considerado um parâmetro com menos pares mínimos — poucos sinais se diferenciam só por ele — mas continua sendo parte da forma correta do sinal.',
            example:'Virar a palma muda a leitura do sinal pelo interlocutor. Por isso, ao aprender um sinal novo, a orientação entra no “pacote” junto com configuração, ponto e movimento.' },
          enm: { sigla:'ENM · Parâmetro 5 de 5', title:'Expressões não manuais',
            text:'São as expressões faciocorporais: sobrancelhas, olhos, boca, bochechas, cabeça e tronco. Elas dão o “tom” do sinal e têm função gramatical — marcam perguntas, negações, intensidade e emoções. Sem elas, a frase fica incompleta ou ambígua.',
            example:'A frase “Qual sua idade?” não se traduz sinal por sinal: em Libras, usa-se o sinal de “idade” acompanhado da expressão interrogativa que contextualiza tudo — “Quantos anos você tem?”. E “feliz” só é “feliz” com a expressão correspondente no rosto.' }
        };
        var title = document.getElementById('paramTitle');
        var sigla = document.getElementById('paramSigla');
        var text = document.getElementById('paramText');
        var example = document.getElementById('paramExample');
        var buttons = document.querySelectorAll('.param-btn');
        function show(key){
          var d = data[key];
          sigla.textContent = d.sigla;
          title.textContent = d.title;
          text.textContent = d.text;
          example.textContent = d.example;
          buttons.forEach(function(b){ b.setAttribute('aria-selected', b.getAttribute('data-param') === key ? 'true' : 'false'); });
        }
        buttons.forEach(function(b){ b.addEventListener('click', function(){ show(b.getAttribute('data-param')); }); });
        show('cm');
      })();

      // ---------- Quiz ----------
      (function(){
        var questions = [
          { q:'1. Qual lei reconheceu oficialmente a Libras no Brasil, e em que ano?',
            opts:['Lei nº 12.319, em 2010','Lei nº 10.436, em 2002','Decreto nº 5.626, em 2005','Lei nº 13.055, em 2014'], answer:1,
            why:'A Lei nº 10.436, de 24 de abril de 2002, oficializou a Libras. O Decreto nº 5.626/2005 a regulamentou; a Lei nº 12.319/2010 regulamentou a profissão de intérprete; e a de 2014 criou o Dia Nacional da Libras.' },
          { q:'2. Quantos são os parâmetros que formam um sinal em Libras?',
            opts:['Três','Quatro','Cinco','Seis'], answer:2,
            why:'Cinco: configuração de mão, ponto de articulação, movimento, orientação e expressões não manuais (faciocorporais).' },
          { q:'3. Qual destas opções NÃO é um parâmetro da Libras?',
            opts:['Configuração de mão','Entonação da voz','Ponto de articulação','Expressão faciocorporal'], answer:1,
            why:'A Libras é gesto-visual: não usa a voz. Seus parâmetros são configuração de mão, ponto de articulação, movimento, orientação e expressões não manuais.' },
          { q:'4. Para que serve a datilologia?',
            opts:['Para substituir a sinalização em qualquer conversa','Para soletrar nomes próprios e palavras que ainda não têm sinal','Para traduzir frases inteiras do português','Ela não tem função na Libras'], answer:1,
            why:'A datilologia soletra com o alfabeto manual e serve para nomes próprios, termos científicos e palavras sem sinal. Conversar só soletrando — ou sinalizar na ordem do português — é português sinalizado, não Libras.' },
          { q:'5. Na educação bilíngue de surdos, qual é o papel de cada língua?',
            opts:['Português é L1 e Libras é L2','Libras é L1 e português escrito é L2','Só a Libras deve ser ensinada','Só o português deve ser ensinado'], answer:1,
            why:'A Libras é a primeira língua (L1), língua de instrução e de estruturação do pensamento; o português, na modalidade escrita, é a segunda língua (L2).' },
          { q:'6. O que caracteriza o Estágio II da interlíngua (Brochado, 2006)?',
            opts:['Escrita idêntica à do ouvinte','Uso exclusivo da estrutura da Libras','Mescla intensa entre estruturas da Libras e do português','Ausência total de verbos'], answer:2,
            why:'No Estágio II há alternância e justaposição intensa entre L1 e L2: verbos no infinitivo e flexionados, artigos começando a concordar — é a fase da mescla.' },
          { q:'7. Em que ano foi fundado o INES, primeira escola de surdos do Brasil?',
            opts:['1857','1960','1987','2002'], answer:0,
            why:'O Instituto Nacional de Educação de Surdos (INES) foi fundado em 1857. Em 1960, Stokoe publicou o primeiro estudo linguístico de uma língua de sinais; em 1987, foi criada a FENEIS.' },
          { q:'8. Qual afirmação sobre a Literatura Surda está correta?',
            opts:['Existe apenas em livros impressos em português','Inclui poemas sinalizados, piadas, slams e histórias infantis, com foco no estímulo visual','É um gênero exclusivo para ouvintes','Não tem relação com a educação bilíngue'], answer:1,
            why:'A Literatura Surda se expressa em vídeo e impresso — piadas, poemas sinalizados, slams, adaptações e criações de histórias — e fortalece a apropriação da Libras como L1 na educação bilíngue, pela Pedagogia Visual.' }
        ];
        var container = document.getElementById('quizContainer');
        var result = document.getElementById('quiz-result');
        function render(){
          container.innerHTML = '';
          questions.forEach(function(item, qi){
            var box = document.createElement('div');
            box.className = 'q'; box.id = 'q' + qi;
            var fs = document.createElement('fieldset');
            var lg = document.createElement('legend');
            lg.textContent = item.q;
            fs.appendChild(lg);
            var opts = document.createElement('div');
            opts.className = 'opts';
            item.opts.forEach(function(opt, oi){
              var label = document.createElement('label');
              label.className = 'opt';
              var input = document.createElement('input');
              input.type = 'radio'; input.name = 'q' + qi; input.value = oi;
              var span = document.createElement('span');
              span.textContent = opt;
              label.appendChild(input); label.appendChild(span);
              opts.appendChild(label);
            });
            fs.appendChild(opts);
            var fb = document.createElement('p');
            fb.className = 'feedback'; fb.textContent = item.why;
            box.appendChild(fs); box.appendChild(fb);
            container.appendChild(box);
          });
          result.textContent = '';
        }
        render();
        document.getElementById('quizCheck').addEventListener('click', function(){
          var score = 0, answered = 0;
          questions.forEach(function(item, qi){
            var box = document.getElementById('q' + qi);
            var chosen = container.querySelector('input[name="q' + qi + '"]:checked');
            box.classList.add('answered');
            var labels = box.querySelectorAll('.opt');
            labels.forEach(function(l){ l.classList.remove('correct','wrong'); });
            if (chosen) {
              answered++;
              var v = parseInt(chosen.value, 10);
              if (v === item.answer) { score++; chosen.closest('.opt').classList.add('correct'); }
              else { chosen.closest('.opt').classList.add('wrong'); labels[item.answer].classList.add('correct'); }
            } else {
              labels[item.answer].classList.add('correct');
            }
          });
          if (answered < questions.length) {
            result.textContent = 'Você acertou ' + score + ' de ' + questions.length + ' — e deixou ' + (questions.length - answered) + ' sem responder. As respostas certas estão destacadas em verde.';
          } else if (score === questions.length) {
            result.textContent = 'Perfeito: ' + score + ' de ' + questions.length + '! Você dominou os capítulos. 🤟';
          } else if (score >= 5) {
            result.textContent = 'Muito bem: ' + score + ' de ' + questions.length + '. Releia as explicações das que você errou e o conteúdo fixa de vez.';
          } else {
            result.textContent = 'Você acertou ' + score + ' de ' + questions.length + '. Sem problema: volte às seções acima, releia com calma e tente de novo.';
          }
        });
        document.getElementById('quizReset').addEventListener('click', function(){ render(); window.location.hash = 'quiz'; });
      })();
