(function ($) {
    $(".tab").click(function () {
        var fC = $(".form-container").children();
        var pI = $(".tab.active").index();
        $(".tab").not($(this)).removeClass('active');
        $($(fC).eq(pI)).removeClass('active');
        $(this).addClass('active');
        var i = $(this).index() === 0;
        if(i){
            console.log(1)
            $(".form-scroll").css('left',0)
        }else{
            $(".form-scroll").css('left',-Number($('.form-container ').width()))
        }


    })

    $(".send").click(function () {
        var ch = $($(this).parents().eq(2)).children();
        var f1 = $(ch[0]);
        var f2 = $(ch[1]);
        f1.fadeOut(150,function () {
            f2.fadeIn(150)
        })
    })

    $(".submit").click(function () {
        $(".loading").fadeIn(150)
    })

})(jQuery);