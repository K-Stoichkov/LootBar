/* Фильтрация категорий и цвета бейджей — базовый JavaScript */
(function () {
    var chips = document.querySelectorAll('.allitems h3');
    var cards = document.querySelectorAll('.fullcads .card');

    /* цвет бейджа: «Хит» — зелёный, скидка — красный, «Новинка» — акцентный */
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var paras = [];
        for (var j = 0; j < card.children.length; j++) {
            if (card.children[j].tagName === 'P') paras.push(card.children[j]);
        }
        if (paras.length < 2) continue; // один <p> — это категория, не бейдж

        var badge = paras[0];
        var text = badge.textContent.trim().toLowerCase();
        if (text.indexOf('хит') !== -1) {
            badge.classList.add('hit');
        } else if (text.charAt(0) === '-' || text.charAt(0) === '\u2212') {
            badge.classList.add('sale');
        } else if (text.indexOf('новинка') !== -1) {
            badge.classList.add('new');
        }
    }

    /* выбор категории */
    function activate(chip) {
        for (var k = 0; k < chips.length; k++) chips[k].classList.remove('active');
        chip.classList.add('active');

        var cat = chip.getAttribute('data-cat');
        for (var n = 0; n < cards.length; n++) {
            var item = cards[n];
            if (cat === 'all' || item.getAttribute('data-cat') === cat) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        }
    }

    for (var c = 0; c < chips.length; c++) {
        chips[c].addEventListener('click', function () {
            activate(this);
        });
    }
    if (chips.length > 0) activate(chips[0]);
})();

/* год в футере */
(function () {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
