$(document).ready(function () {


	//----GNB
	$('header .menu_btn ').on('click', function (){
	//$('.header .menu').fadeIn(100);
		$('body').addClass('scroll_fix');
	});

	$('.header .close').on('click', function (){
		//$('.header .menu').fadeOut(100);
		$('body').removeClass('scroll_fix');
	});

	$('.mask_gnb').on('click', function (){
		$('.btn_close').click();
	});
	// ----//GNB
	var $win = $(window);
	var $header = $('.header');
	var scrollT = $win.scrollTop();
/*
	 $win.on('scroll', function () {
			 var scrollT = $win.scrollTop();

			 if (scrollT >= 1) {
				$header.addClass('is_active ');
			 }
			 else {
				$header.removeClass('is_active ');
			 }
	   });*/

});