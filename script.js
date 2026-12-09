// ============================================
// 10장: window.onload - 문서 객체가 모두 만들어진 뒤 실행
// (순수 자바스크립트 부분)
// ============================================
window.onload = function () {
    // ---- 10장: setInterval로 1초마다 시계 갱신 ----
    let clock = document.getElementById('clock');
    let pad = function (n) {
        if (n < 10) {
            return '0' + n;
        }
        return n;
    };
    let updateClock = function () {
        let now = new Date();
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
    let $slider = $('[data-role="slider"]');
    let $container = $slider.find('.container');
    let $items = $slider.find('.item');
    let count = $items.length;
    let height = $slider.attr('data-height');
    let width = 0;
    let currentPage = 0;

    let updateButtons = function () {
        $('#left-button').prop('disabled', currentPage === 0);
        $('#right-button').prop('disabled', currentPage === count - 1);
    };

    // 7장 공식: 자손이 absolute면 부모는 relative + overflow: hidden
    let layoutSlider = function () {
        width = $slider.parent().width();
        $slider.css({
            position: 'relative',
            overflow: 'hidden',
            width: width,
            height: height
        });
        $container.css({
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

    let changePage = function () {
        $container.animate({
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

    layoutSlider();
    updateButtons();
    // 8장: 화면 크기가 바뀌면 슬라이더 크기도 다시 계산
    $(window).resize(layoutSlider);
});
