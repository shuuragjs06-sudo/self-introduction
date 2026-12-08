// ============================================
// 10장: window.onload - 문서 객체가 모두 만들어진 뒤 실행
// (순수 자바스크립트 부분)
// ============================================
window.onload = function () {
    // ---- 10장: setInterval로 1초마다 시계 갱신 ----
    const clock = document.getElementById('clock');
    const pad = function (n) {
        return n < 10 ? '0' + n : String(n);
    };
    const updateClock = function () {
        const now = new Date();
        clock.innerHTML = now.getFullYear() + '.' + pad(now.getMonth() + 1) + '.' + pad(now.getDate())
            + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
    };
    updateClock();
    setInterval(updateClock, 1000);
};

// ============================================
// 11장, 12장: jQuery 부분
// $(document).ready()는 window.onload와 같은 역할
// ============================================
$(document).ready(function () {
    // ---- 12장: 슬라이더 갤러리 ----
    const $slider = $('[data-role="slider"]');
    const $container = $slider.find('.container');
    const $items = $slider.find('.item');
    const count = $items.length;
    const height = $slider.attr('data-height');
    let width = 0;
    let currentPage = 0;

    // 아래쪽 점(dot) 만들기
    for (let i = 0; i < count; i++) {
        $('<span></span>').attr('data-page', i).appendTo('#dots');
    }

    const updateButtons = function () {
        $('#left-button').prop('disabled', currentPage === 0);
        $('#right-button').prop('disabled', currentPage === count - 1);
        $('#dots span').removeClass('active').eq(currentPage).addClass('active');
    };

    // 7장 공식: 자손이 absolute면 부모는 relative + overflow: hidden
    const layoutSlider = function () {
        width = $slider.parent().width();
        $slider.css({
            position: 'relative',
            overflow: 'hidden',
            width: width,
            height: height
        });
        $container.stop().css({
            position: 'absolute',
            left: -currentPage * width,
            width: count * width,
            height: height
        });
        $items.css({
            width: width,
            height: height,
            float: 'left'
        });
    };

    const changePage = function () {
        $container.stop().animate({
            left: -currentPage * width
        }, 500);
        updateButtons();
    };

    $('#left-button').click(function () {
        if (currentPage > 0) {
            currentPage = currentPage - 1;
            changePage();
        }
    });
    $('#right-button').click(function () {
        if (currentPage < count - 1) {
            currentPage = currentPage + 1;
            changePage();
        }
    });
    $('#dots').on('click', 'span', function () {
        currentPage = Number($(this).attr('data-page'));
        changePage();
    });

    layoutSlider();
    updateButtons();
    // 8장: 화면 크기가 바뀌면 슬라이더 크기도 다시 계산
    $(window).resize(layoutSlider);
});
