$(document).ready(function() {
    $('form').on('submit', function(e) {
        // Impede o recarregamento da página ao submeter o formulário
        e.preventDefault()

        // 1. Pega o valor do input com ID #novaTarefa
        const nomeDaTarefa = $('#novaTarefa').val()

        // 2. Cria um novo elemento <li>
        const novoItemLista = $('<li></li>')

        // 3. Coloca o texto da tarefa dentro do <li>
        novoItemLista.text(nomeDaTarefa);

        // 4. Anexa o novo <li> na <ul> com ID #listaTarefa
        novoItemLista.appendTo('#listaTarefa')

        $('#novaTarefa').val('')

        
    });

    
    // Ele precisa ser executado apenas uma vez, no início.
    $('#listaTarefa').on('click', 'li', function() {
        // Adiciona ou remove a classe 'done' do item clicado
        $(this).toggleClass('done')
    });
});