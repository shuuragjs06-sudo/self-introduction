// ============================================
// 10장: window.onload - 문서 객체가 모두 만들어진 뒤 실행
// (순수 자바스크립트 부분)
// ============================================
window.onload = function () {
    // ---- 9장: 조건문으로 시간대별 인사말 ----
    const greeting = document.getElementById('greeting');
    const hours = new Date().getHours();
    if (hours < 6) {
        greeting.textContent = '늦은 밤까지 방문해 주셔서 고마워요 🌙';
    } else if (hours < 12) {
        greeting.textContent = '좋은 아침이에요 ☀️';
    } else if (hours < 18) {
        greeting.textContent = '좋은 오후예요 🌤';
    } else {
        greeting.textContent = '편안한 저녁 보내세요 🌆';
    }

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
    // ---- 11장: fadeToggle()로 더 알아보기 ----
    $('#more_button').click(function () {
        $('#more').fadeToggle('slow');
        // 9장: 조건에 따라 버튼 글자 바꾸기
        if ($(this).text().indexOf('▾') >= 0) {
            $(this).text('접기 ▴');
        } else {
            $(this).text('더 알아보기 ▾');
        }
    });

    // ---- 9장: 객체 배열 + for 반복문 / 12장: 문서 객체 생성과 추가 ----
    const skills = [
        { name: 'HTML5', level: 85 },
        { name: 'CSS3', level: 75 },
        { name: 'JavaScript', level: 60 },
        { name: 'jQuery', level: 55 },
        { name: '반응형 웹', level: 65 }
    ];
    for (let i = 0; i < skills.length; i++) {
        const skill = skills[i];
        $('<li>' +
            '<div class="skill_name">' + skill.name + '<span>' + skill.level + '%</span></div>' +
            '<div class="bar_bg"><div class="bar" data-level="' + skill.level + '"></div></div>' +
          '</li>').appendTo('#skill_list');
    }

    // 11장: animate() - 기술 섹션이 화면에 보이면 막대가 늘어남
    let skillsShown = false;
    const showSkills = function () {
        if (skillsShown) { return; }
        const top = $('#skills').offset().top;
        const bottom = $(window).scrollTop() + $(window).height();
        if (bottom > top + 80) {
            skillsShown = true;
            $('.bar').each(function (index) {
                $(this).delay(index * 150).animate({
                    width: $(this).attr('data-level') + '%'
                }, 800);
            });
        }
    };
    $(window).scroll(showSkills);
    showSkills();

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

    // ---- 11장: 기본 이벤트 제거를 활용한 유효성 검사 ----
    $('#guest_form').submit(function (event) {
        // 페이지가 새로 고쳐지지 않도록 기본 이벤트 제거
        event.preventDefault();

        const name = $.trim($('#guest_name').val());
        const relation = $('input[name="relation"]:checked').val();
        const topic = $('#guest_topic').val();
        const message = $.trim($('#guest_message').val());

        // 한글만 입력했는지 검사 (교재 예제의 정규 표현식)
        if (name.length === 0 || name.replace(/[가-힣]/g, '').length !== 0) {
            $('#guest_name').addClass('error').focus();
            $('#form_error').text('한글 이름을 입력해 주세요.');
            return;
        }
        $('#guest_name').removeClass('error');
        $('#form_error').text('');

        const now = new Date();
        const time = (now.getMonth() + 1) + '/' + now.getDate() + ' '
            + now.getHours() + ':' + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();

        // 12장: 문서 객체를 생성하고 추가 (text()로 넣어 태그가 실행되지 않게)
        const $entry = $('<li></li>');
        $('<span class="time"></span>').text(time).appendTo($entry);
        $('<span class="who"></span>').text(name).appendTo($entry);
        $('<span class="tag"></span>').text(relation).appendTo($entry);
        $('<p></p>').text(topic + (message ? ' — ' + message : '')).appendTo($entry);
        $entry.hide().prependTo('#guest_list').fadeIn('slow');

        // 입력 양식 비우기
        $('#guest_name').val('');
        $('#guest_message').val('');
    });

    // 입력하는 동안 오류 표시 지우기
    $('#guest_name').on('keyup', function () {
        if ($(this).hasClass('error')) {
            $(this).removeClass('error');
            $('#form_error').text('');
        }
    });
});
