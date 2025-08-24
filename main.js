    $(document).ready(function(){ 
    $('header button' ).click(function(){
        $('form').slideDown();
    })

        $('#botao-cancelar').click(function(){
            $('form').slideUp();
        })

    $('form').on('submit',function(e){
        console.log('submit')
        e.preventDefault()
        const enderecoImagem = $('#imgNova').val()
        const novoItem = $('<li style="display:none"></li>')
        $(`<img src="${enderecoImagem}" />`).appendTo(novoItem)
        $(`<div class="overlay-image">
            <a href="image/venda-camisetas.png" target="_blank">
                Ver imagem em tamanho real
            </a>
            </div>${enderecoImagem}`).appendTo(novoItem)
            $(novoItem).appendTo('ul')
            $(novoItem).fadeIn(2500)
            $('#imgNova').val('')


    })


    })