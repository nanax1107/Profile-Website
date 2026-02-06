$(function($){
    $('#firstview').bgSwitcher({
        images:['images/IMG_1726.jpg','images/IMG_1728.jpg','images/IMG_1725.jpg','images/hana.png','images/sanbashi.png','images/disney.png'],
        interval:5000,
        loop: true,
    });

    $(window).scroll(function (){
        var targetElement = $('.fadein').offset().top;
        var scroll = $(window).height();
        var windowHeight = $(window).height();
        if(scroll > targetElement - windowHeight + 200){
            $('.fadein').css('opacity', '1');
            $('.fadein').css('transform', 'translateY(0)');
        }
    });
});