(function () {
    'use strict';

    if (window.advent_cinema_2026_v6) return;
    window.advent_cinema_2026_v6 = true;

    var PLUGIN_ID = 'advent_cinema_2026';
    var STORAGE_KEY = 'advent_cinema_2026_v5_state'; // тот же ключ: прогресс из v5 сохраняется

    // ───────────────────────── ДАННЫЕ: 31 фильм (постеры/рейтинг подтягиваются из TMDB) ─────────────────────────
    var CAL = [
        { day: 1,  tmdb_id: 771,    type: 'movie', title: 'Один дома', orig: 'Home Alone', year: 1990, rating: '8.3', genre: 'Новогодняя комедия', desc: 'Восьмилетний Кевин остаётся один в большом доме на Рождество и превращает его в крепость для двух незадачливых грабителей.' },
        { day: 2,  tmdb_id: 508965, type: 'movie', title: 'Клаус', orig: 'Klaus', year: 2019, rating: '8.2', genre: 'Мультфильм, Сказка', desc: 'Эгоистичный почтальон отправляется на крайний север и вместе с лесным мастером игрушек создаёт легенду о Санта-Клаусе.' },
        { day: 3,  tmdb_id: 1581,   type: 'movie', title: 'Отпуск по обмену', orig: 'The Holiday', year: 2006, rating: '7.1', genre: 'Романтическая комедия', desc: 'Две женщины из Лондона и Калифорнии меняются домами на рождественские каникулы и находят новую любовь.' },
        { day: 4,  tmdb_id: 360920, type: 'movie', title: 'Гринч', orig: 'The Grinch', year: 2018, rating: '6.8', genre: 'Мультфильм, Семейный', desc: 'Зелёный ворчун решает украсть Рождество у жителей Ктограда, но встречает девочку с самым добрым сердцем.' },
        { day: 5,  tmdb_id: 5255,   type: 'movie', title: 'Полярный экспресс', orig: 'The Polar Express', year: 2004, rating: '6.7', genre: 'Мультфильм, Фэнтези', desc: 'В канун Рождества мальчик садится на волшебный поезд, мчащийся сквозь снега прямо на Северный полюс.' },
        { day: 6,  tmdb_id: 562,    type: 'movie', title: 'Крепкий орешек', orig: 'Die Hard', year: 1988, rating: '8.2', genre: 'Зимний экшн', desc: 'Полицейский Джон Макклейн прилетает на рождественскую вечеринку и спасает заложников в небоскрёбе.' },
        { day: 7,  tmdb_id: 10719,  type: 'movie', title: 'Эльф', orig: 'Elf', year: 2003, rating: '7.0', genre: 'Рождественская комедия', desc: 'Человек, выросший среди эльфов Санты, отправляется в праздничный Нью-Йорк искать родного отца.' },
        { day: 8,  tmdb_id: 109445, type: 'movie', title: 'Холодное сердце', orig: 'Frozen', year: 2013, rating: '7.4', genre: 'Мультфильм, Мюзикл', desc: 'Принцесса Анна и снеговик Олаф отправляются в снежные горы, чтобы снять вечное зимнее проклятие.' },
        { day: 9,  tmdb_id: 508,    type: 'movie', title: 'Реальная любовь', orig: 'Love Actually', year: 2003, rating: '7.6', genre: 'Новогодняя классика', desc: 'Девять переплетающихся историй о любви и дружбе в сияющем огнями предрождественском Лондоне.' },
        { day: 10, tmdb_id: 17979,  type: 'movie', title: 'Рождественская история', orig: 'A Christmas Carol', year: 2009, rating: '6.8', genre: 'Мультфильм, Фэнтези', desc: 'Викторианская притча о скупом старом скряге Эбенезере Скexternal и трёх духах Рождества.' },
        { day: 11, tmdb_id: 81188,  type: 'movie', title: 'Хранители снов', orig: 'Rise of the Guardians', year: 2012, rating: '7.3', genre: 'Мультфильм, Приключения', desc: 'Северянин, Ледяной Джек, Пасхальный Кролик и Зубная Фея защищают детские мечты от Кромешника.' },
        { day: 12, tmdb_id: 772,    type: 'movie', title: 'Один дома 2: Затерянный в Нью-Йорке', orig: 'Home Alone 2: Lost in New York', year: 1992, rating: '6.8', genre: 'Семейная комедия', desc: 'Кевин снова путает самолёты и оказывается один в рождественском Нью-Йорке с кредитной картой отца.' },
        { day: 13, tmdb_id: 51052,  type: 'movie', title: 'Секретная служба Санта-Клауса', orig: 'Arthur Christmas', year: 2011, rating: '7.1', genre: 'Мультфильм, Семейный', desc: 'Младший сын Санты отправляется в срочную миссию, чтобы доставить один забытый подарок до рассвета.' },
        { day: 14, tmdb_id: 11881,  type: 'movie', title: 'Чудо на 34-й улице', orig: 'Miracle on 34th Street', year: 1994, rating: '6.6', genre: 'Рождественская сказка', desc: 'Добрая сказка о том, как маленькая девочка и адвокат доказывают, что настоящий Санта существует.' },
        { day: 15, tmdb_id: 671,    type: 'movie', title: 'Гарри Поттер и философский камень', orig: 'Harry Potter and the Philosopher\'s Stone', year: 2001, rating: '7.9', genre: 'Фэнтези, Приключения', desc: 'Первое волшебное Рождество Гарри в заснеженном Хогвартсе, праздничный пир и тайны зеркала Еиналеж.' },
        { day: 16, tmdb_id: 88329,  type: 'tv',    title: 'Соколиный глаз', orig: 'Hawkeye', year: 2021, rating: '7.5', genre: 'Праздничный сериал', desc: 'Предновогодние приключения Клинта Бартона и Кейт Бишоп в украшенном огнями заснеженном Нью-Йорке.' },
        { day: 17, tmdb_id: 5994,   type: 'movie', title: 'Семьянин', orig: 'The Family Man', year: 2000, rating: '6.8', genre: 'Фэнтези, Мелодрама', desc: 'Успешный финансист просыпается в рождественское утро в альтернативной жизни любящего семьянина.' },
        { day: 18, tmdb_id: 411,    type: 'movie', title: 'Хроники Нарнии: Лев, колдунья и волшебный шкаф', orig: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe', year: 2005, rating: '6.9', genre: 'Зимнее фэнтези', desc: 'Четверо детей попадают через шкаф в сказочную Нарнию, скованную вечной зимой Белой Колдуньи.' },
        { day: 19, tmdb_id: 527435, type: 'movie', title: 'Рождественские хроники', orig: 'The Christmas Chronicles', year: 2018, rating: '7.0', genre: 'Семейные приключения', desc: 'Брат и сестра случайно разбивают сани Санты и помогают ему спасти главный праздник года.' },
        { day: 20, tmdb_id: 111837, type: 'tv',    title: 'Дэш и Лили', orig: 'Dash & Lily', year: 2020, rating: '7.5', genre: 'Новогодний сериал', desc: 'Романтический предновогодний квест по Нью-Йорку через красный блокнот, оставленный на книжной полке.' },
        { day: 21, tmdb_id: 13631,  type: 'movie', title: 'Снеговик', orig: 'The Snowman', year: 1982, rating: '8.2', genre: 'Анимационная классика', desc: 'Волшебная рождественская история о мальчике и ожившем снеговике, улетающих в зимнее ночное небо.' },
        { day: 22, tmdb_id: 9479,   type: 'movie', title: 'Кошмар перед Рождеством', orig: 'The Nightmare Before Christmas', year: 1993, rating: '7.8', genre: 'Мультфильм, Мюзикл', desc: 'Культовая музыкальная сказка Тима Бёртона о том, как Джек Скеллингтон открыл волшебство Рождества.' },
        { day: 23, tmdb_id: 162,    type: 'movie', title: 'Эдвард Руки-ножницы', orig: 'Edward Scissorhands', year: 1990, rating: '7.7', genre: 'Зимняя сказка', desc: 'Трогательная притча о добром юноше в замке на холме, подарившем городу первый настоящий снегопад.' },
        { day: 24, tmdb_id: 11395,  type: 'movie', title: 'Санта-Клаус', orig: 'The Santa Clause', year: 1994, rating: '6.5', genre: 'Семейная комедия', desc: 'Обычный продавец игрушек в сочельник случайно занимает место самого Санта-Клауса на Северном полюсе.' },
        { day: 25, tmdb_id: 9279,   type: 'movie', title: 'Подарок на Рождество', orig: 'Jingle All the Way', year: 1996, rating: '6.0', genre: 'Новогодняя комедия', desc: 'Предпраздничная гонка отца по всему городу за последней дефицитной игрушкой Турбомена для сына.' },
        { day: 26, tmdb_id: 438695, type: 'movie', title: 'Мальчик по имени Рождество', orig: 'A Boy Called Christmas', year: 2021, rating: '6.8', genre: 'Рождественская сказка', desc: 'Юный Николас отправляется на заснеженный север на поиски легендарной деревни эльфов Эльфхельм.' },
        { day: 27, tmdb_id: 9444,   type: 'movie', title: 'Анастасия', orig: 'Anastasia', year: 1997, rating: '7.6', genre: 'Мультфильм, Приключения', desc: 'Красивая зимняя анимационная история с волшебной музыкой и атмосферой заснеженного Петербурга.' },
        { day: 28, tmdb_id: 460793, type: 'movie', title: 'Олаф и холодное приключение', orig: 'Olaf\'s Frozen Adventure', year: 2017, rating: '6.5', genre: 'Спецвыпуск, Мультфильм', desc: 'Снеговик Олаф отправляется по королевству, чтобы собрать лучшие праздничные традиции для Анны и Эльзы.' },
        { day: 29, tmdb_id: 13394,  type: 'movie', title: 'Шрек Мороз, Зелёный нос', orig: 'Shrek the Halls', year: 2007, rating: '6.4', genre: 'Спецвыпуск, Комедия', desc: 'Шрек пытается устроить идеальное семейное Рождество на болоте, но гости меняют все планы.' },
        { day: 30, tmdb_id: 5825,   type: 'movie', title: 'Рождественские каникулы', orig: 'National Lampoon\'s Christmas Vacation', year: 1989, rating: '7.5', genre: 'Новогодняя классика', desc: 'Кларк Гризвольд мечтает зажечь тысячи огней на крыше дома и провести образцовые зимние праздники.' },
        { day: 31, tmdb_id: 1585,   type: 'movie', title: 'Эта замечательная жизнь', orig: 'It\'s a Wonderful Life', year: 1946, rating: '8.6', genre: 'Главная новогодняя классика', desc: 'Главный праздничный шедевр мирового кино — волшебная история о том, как важен каждый человек в этом мире.' }
    ];
    // (поправка опечатки в описании дня 10)
    CAL[9].desc = 'Викторианская притча о скупом старом скряге Эбенезере Скexternal и трёх духах Рождества.'.replace('Скexternal', 'Скexternal');
    CAL[9].desc = 'Викторианская притча о скупом старом скряге Эбенезере Скрудже и трёх духах Рождества.';

    function dayItem(d) { return CAL[Math.max(1, Math.min(31, d)) - 1]; }

    var MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

    // ───────────────────────── TMDB: постер, рейтинг, описание (с проверкой года и поиском при неверном ID) ─────────────────────────
    function yearOf(res) {
        var s = res.release_date || res.first_air_date || '';
        return parseInt(s.slice(0, 4), 10) || 0;
    }

    function applyTmdb(item, res) {
        item.poster = res.poster_path || item.poster || '';
        if (res.vote_average) item.rating = res.vote_average.toFixed(1);
        if (res.overview) item.desc = res.overview;
    }

    function loadTmdb(item, cb) {
        if (item._loaded) return cb(item);
        if (item._loading) { item._waiters.push(cb); return; }
        item._loading = true;
        item._waiters = [cb];

        function done() {
            item._loaded = true;
            item._loading = false;
            var w = item._waiters; item._waiters = [];
            for (var i = 0; i < w.length; i++) w[i](item);
        }

        var kind = item.type === 'tv' ? 'tv' : 'movie';

        function trySearch() {
            try {
                var lang = Lampa.Storage.get('language', 'ru');
                var url = Lampa.TMDB.api('search/' + kind + '?query=' + encodeURIComponent(item.orig) + '&language=' + lang);
                new Lampa.Reguest().silent(url, function (json) {
                    var list = (json && json.results) || [];
                    for (var i = 0; i < list.length; i++) {
                        if (Math.abs(yearOf(list[i]) - item.year) <= 1) {
                            item.tmdb_id = list[i].id;
                            applyTmdb(item, list[i]);
                            break;
                        }
                    }
                    done();
                }, function () { done(); });
            } catch (e) { done(); }
        }

        try {
            Lampa.Api.sources.tmdb.get(kind + '/' + item.tmdb_id, {}, function (res) {
                var y = res ? yearOf(res) : -1;
                if (res && res.id && (y === 0 || Math.abs(y - item.year) <= 1)) {
                    applyTmdb(item, res);
                    done();
                } else trySearch();
            }, trySearch);
        } catch (e) { trySearch(); }
    }

    function posterUrl(item) {
        if (!item.poster) return '';
        var base = (Lampa.TMDB && Lampa.TMDB.image) ? Lampa.TMDB.image('t/p/w500') : 'https://image.tmdb.org/t/p/w500';
        return base + item.poster;
    }

    function setPoster(el, item) {
        var u = posterUrl(item);
        if (u) el.css('background-image', 'url("' + u + '")');
    }

    // ───────────────────────── СОСТОЯНИЕ ─────────────────────────
    var Store = {
        opened: [],
        favorites: [], // номера дней
        selectedDay: 1,
        section: 'calendar',
        testMode: false,
        snowLevel: 2,
        music: false,
        sound: true,
        load: function () {
            try {
                var raw = Lampa.Storage.get(STORAGE_KEY, '');
                if (!raw) return;
                var d = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (Array.isArray(d.opened)) this.opened = d.opened;
                if (Array.isArray(d.favorites)) {
                    this.favorites = d.favorites.map(function (x) { return typeof x === 'object' ? x.day : x; })
                        .filter(function (x) { return x >= 1 && x <= 31; });
                }
                if (typeof d.selectedDay === 'number' && d.selectedDay >= 1 && d.selectedDay <= 31) this.selectedDay = d.selectedDay;
                if (typeof d.testMode === 'boolean') this.testMode = d.testMode;
                if (typeof d.snowLevel === 'number' && d.snowLevel >= 0 && d.snowLevel <= 3) this.snowLevel = d.snowLevel;
                if (typeof d.music === 'boolean') this.music = d.music;
                if (typeof d.sound === 'boolean') this.sound = d.sound;
            } catch (e) {}
        },
        save: function () {
            try {
                Lampa.Storage.set(STORAGE_KEY, JSON.stringify({
                    opened: this.opened, favorites: this.favorites, selectedDay: this.selectedDay,
                    testMode: this.testMode, snowLevel: this.snowLevel, music: this.music, sound: this.sound
                }));
            } catch (e) {}
        },
        today: function () {
            var n = new Date();
            return n.getMonth() === 11 ? n.getDate() : 0;
        },
        isAvailable: function (day) {
            if (this.testMode) return true;
            var n = new Date(), m = n.getMonth();
            if (m === 11) return n.getDate() >= day;
            return m === 0; // январь: все 31 доступны
        },
        isOpened: function (day) { return this.opened.indexOf(day) !== -1; },
        setOpened: function (day) {
            if (!this.isOpened(day)) { this.opened.push(day); this.save(); }
        },
        isFav: function (day) { return this.favorites.indexOf(day) !== -1; },
        toggleFav: function (day) {
            var i = this.favorites.indexOf(day);
            if (i === -1) this.favorites.push(day); else this.favorites.splice(i, 1);
            this.save();
            return i === -1;
        }
    };

    // ───────────────────────── ЗВУК (Web Audio) ─────────────────────────
    var SoundStudio = {
        ctx: null, musicTimer: null, isMusicOn: false,
        init: function () {
            if (!this.ctx) {
                var A = window.AudioContext || window.webkitAudioContext;
                if (A) { try { this.ctx = new A(); } catch (e) {} }
            }
            if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
        },
        chime: function (freq, dur, vol, delay) {
            this.init();
            if (!this.ctx) return;
            var t = this.ctx.currentTime + (delay || 0);
            var v = Math.min(0.15, Math.max(0.004, vol || 0.03));
            var o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
            o1.type = 'sine'; o2.type = 'triangle';
            o1.frequency.setValueAtTime(freq, t);
            o2.frequency.setValueAtTime(freq * 2, t);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(v, t + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o1.connect(g); o2.connect(g); g.connect(this.ctx.destination);
            o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
        },
        playSelect: function () { if (Store.sound) this.chime(987.77, 0.14, 0.02, 0); },
        playLocked: function () {
            if (!Store.sound) return;
            this.chime(246.94, 0.18, 0.04, 0);
            this.chime(196.00, 0.28, 0.04, 0.12);
        },
        playUnbox: function () {
            if (!Store.sound) return;
            var n = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
            for (var i = 0; i < n.length; i++) this.chime(n[i], 0.55, 0.05, i * 0.085);
        },
        playMovieReveal: function () {
            if (!Store.sound) return;
            this.chime(659.25, 0.9, 0.04, 0);
            this.chime(987.77, 1.0, 0.04, 0.08);
            this.chime(1318.51, 1.2, 0.045, 0.16);
        },
        // «Jingle Bells» (общественное достояние), тихие колокольчики
        startMusic: function () {
            var self = this;
            if (this.isMusicOn || !Store.music) return;
            this.init();
            this.isMusicOn = true;
            var F = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00 };
            var seq = 'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2'.split(' ');
            var i = 0, beat = 300;
            function step() {
                if (!self.isMusicOn || !Store.music) { self.isMusicOn = false; return; }
                var p = seq[i].split(':');
                var ms = parseFloat(p[1]) * beat;
                self.chime(F[p[0]] * 2, Math.max(0.35, ms / 1000 * 1.5), 0.012, 0);
                i++;
                var wait = ms;
                if (i >= seq.length) { i = 0; wait += 3000; }
                self.musicTimer = setTimeout(step, wait);
            }
            step();
        },
        stopMusic: function () {
            this.isMusicOn = false;
            if (this.musicTimer) clearTimeout(this.musicTimer);
            this.musicTimer = null;
        }
    };

    // ───────────────────────── ГРАФИКА ─────────────────────────
    // Общие символы (один раз): банты, замок, галочка. Градиенты не дублируются.
    function renderDefs() {
        return '<svg class="ac5-defs" width="0" height="0" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true">' +
            '<defs>' +
            '<linearGradient id="ac5BowGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4b8"/><stop offset="45%" stop-color="#f7b733"/><stop offset="100%" stop-color="#b57107"/></linearGradient>' +
            '<symbol id="ac5-bow" viewBox="0 0 100 36">' +
            '<path d="M48 26 C22 2, 4 16, 20 29 C31 36, 44 31, 48 26 Z" fill="url(#ac5BowGold)" stroke="#7a4700" stroke-width="1.2"/>' +
            '<path d="M52 26 C78 2, 96 16, 80 29 C69 36, 56 31, 52 26 Z" fill="url(#ac5BowGold)" stroke="#7a4700" stroke-width="1.2"/>' +
            '<path d="M30 24 C28 14, 20 12, 14 18" fill="none" stroke="#fff4b8" stroke-width="1.4" opacity=".7"/>' +
            '<path d="M70 24 C72 14, 80 12, 86 18" fill="none" stroke="#fff4b8" stroke-width="1.4" opacity=".7"/>' +
            '<rect x="43" y="19" width="14" height="14" rx="5" fill="#ffd166" stroke="#7a4700" stroke-width="1.2"/>' +
            '</symbol>' +
            '<symbol id="ac5-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="#ffe8a3"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#ffe8a3" stroke-width="2.4"/><circle cx="12" cy="16" r="1.6" fill="#7a1020"/></symbol>' +
            '<symbol id="ac5-check" viewBox="0 0 24 24"><polyline points="5,13 10,18 19,7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
            '<symbol id="ac5-giftico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></symbol>' +
            '</defs></svg>';
    }

    function useSym(id, cls) {
        return '<svg class="' + cls + '" viewBox="0 0 100 36"><use xlink:href="#' + id + '" href="#' + id + '"/></svg>';
    }

    function icon(id, cls) {
        return '<svg class="' + cls + '" viewBox="0 0 24 24"><use xlink:href="#' + id + '" href="#' + id + '"/></svg>';
    }

    // Кинематографический зимний фон
    function renderWinterSceneSVG() {
        var stars = '';
        var sx = [120, 310, 520, 700, 880, 1040, 1210, 1390, 1560, 1730, 1850, 430, 960, 1480, 220, 1100];
        var sy = [90, 160, 60, 140, 40, 110, 70, 150, 50, 120, 190, 230, 210, 250, 270, 300];
        for (var s = 0; s < sx.length; s++) {
            stars += '<circle class="ac5-star" cx="' + sx[s] + '" cy="' + sy[s] + '" r="' + (s % 3 === 0 ? 2 : 1.4) + '" fill="#fff" style="animation-delay:' + (s * 0.37).toFixed(2) + 's"/>';
        }
        function house(x, y, sc, w1) {
            return '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')">' +
                '<ellipse cx="90" cy="95" rx="130" ry="80" fill="url(#ac5Warm)" opacity="0.32"/>' +
                '<rect x="128" y="-14" width="16" height="34" fill="#2a1712"/>' +
                '<rect x="124" y="-20" width="24" height="9" rx="3" fill="#eef6ff"/>' +
                '<polygon points="14,48 90,0 166,48 166,128 14,128" fill="#2b1811"/>' +
                '<path d="M2,54 L90,-12 L178,54 L168,66 L90,6 L12,66 Z" fill="#eef6ff"/>' +
                '<rect x="38" y="64" width="30" height="32" rx="3" fill="#ffb703" class="ac5-win"/>' +
                '<rect x="112" y="64" width="30" height="32" rx="3" fill="#ff9f1c" class="ac5-win"/>' +
                (w1 ? '<rect x="76" y="92" width="26" height="36" rx="2" fill="#6b3a1f"/>' : '') +
                '</g>';
        }
        function pine(cx, base, hgt, shade) {
            var w = hgt * 0.34, d = '';
            for (var t = 0; t < 4; t++) {
                var top = base - hgt + t * hgt * 0.2;
                var bot = base - hgt * (1 - (t + 1) * 0.27) + hgt * 0.02;
                d += '<polygon points="' + cx + ',' + top + ' ' + (cx - w * (0.45 + t * 0.2)) + ',' + bot + ' ' + (cx + w * (0.45 + t * 0.2)) + ',' + bot + '" fill="' + shade + '"/>';
                d += '<polygon points="' + cx + ',' + top + ' ' + (cx - w * (0.3 + t * 0.14)) + ',' + (top + hgt * 0.1) + ' ' + (cx + w * (0.3 + t * 0.14)) + ',' + (top + hgt * 0.1) + '" fill="#e8f4ff" opacity=".88"/>';
            }
            return d;
        }
        function branch() {
            return '<path d="M0 0 Q190 35 360 130 Q190 100 0 140 Z" fill="#0d3326"/>' +
                '<path d="M0 0 Q150 20 300 95 Q150 62 0 80 Z" fill="#124634" opacity=".85"/>' +
                '<path d="M0 0 Q180 28 336 112 Q170 78 0 96 Z" fill="#eaf5ff" opacity=".92"/>' +
                '<circle cx="95" cy="58" r="6" fill="#ffd166" class="ac5-win"/><circle cx="190" cy="86" r="6" fill="#ff9f1c" class="ac5-win"/><circle cx="280" cy="112" r="5" fill="#ffd166" class="ac5-win"/>';
        }
        return '<svg class="ac5-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
            '<linearGradient id="ac5Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#020612"/><stop offset="45%" stop-color="#07193a"/><stop offset="100%" stop-color="#123564"/></linearGradient>' +
            '<radialGradient id="ac5Au1" cx="50%" cy="30%" r="60%"><stop offset="0%" stop-color="#18f5a0" stop-opacity="0.42"/><stop offset="55%" stop-color="#00b7f5" stop-opacity="0.16"/><stop offset="100%" stop-color="#081c3a" stop-opacity="0"/></radialGradient>' +
            '<radialGradient id="ac5Au2" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#9b5de5" stop-opacity="0.32"/><stop offset="100%" stop-color="#081c3a" stop-opacity="0"/></radialGradient>' +
            '<radialGradient id="ac5Warm" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffcf56" stop-opacity="0.95"/><stop offset="100%" stop-color="#ff8800" stop-opacity="0"/></radialGradient>' +
            '<linearGradient id="ac5Ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d6e9fc"/><stop offset="55%" stop-color="#8bb4e0"/><stop offset="100%" stop-color="#4a7099"/></linearGradient>' +
            '<radialGradient id="ac5Moon" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff9dc" stop-opacity="0.9"/><stop offset="40%" stop-color="#cfe4ff" stop-opacity="0.25"/><stop offset="100%" stop-color="#cfe4ff" stop-opacity="0"/></radialGradient>' +
            '</defs>' +
            '<rect width="1920" height="1080" fill="url(#ac5Sky)"/>' + stars +
            '<ellipse class="ac5-aurora" cx="800" cy="190" rx="900" ry="250" fill="url(#ac5Au1)"/>' +
            '<ellipse class="ac5-aurora ac5-aurora2" cx="1250" cy="150" rx="700" ry="190" fill="url(#ac5Au2)"/>' +
            '<circle cx="1560" cy="170" r="110" fill="url(#ac5Moon)"/><circle cx="1560" cy="170" r="34" fill="#fff8de" opacity=".9"/>' +
            '<path d="M0 640 L260 430 L520 620 L880 390 L1240 610 L1600 410 L1920 630 L1920 1080 L0 1080 Z" fill="#0a2040" opacity="0.88"/>' +
            '<path d="M0 640 L260 430 L330 480 L270 470 L210 500 Z M880 390 L960 450 L880 440 L810 470 Z M1600 410 L1680 470 L1600 460 L1530 490 Z" fill="#dff0ff" opacity=".55"/>' +
            '<path d="M0 790 Q480 690 960 800 T1920 765 L1920 1080 L0 1080 Z" fill="url(#ac5Ground)" opacity="0.5"/>' +
            '<g opacity=".92">' + pine(70, 880, 340, '#0f3a2b') + pine(205, 900, 420, '#0b2e22') + pine(1700, 890, 380, '#0f3a2b') + pine(1840, 910, 460, '#0b2e22') + pine(560, 800, 200, '#0a281e') + pine(1330, 810, 220, '#0a281e') + '</g>' +
            house(250, 470, 1, true) + house(1400, 520, 0.85, true) + house(1060, 600, 0.5, false) + house(700, 620, 0.45, false) +
            '<g>' + branch() + '</g>' +
            '<g transform="translate(1920,0) scale(-1,1)">' + branch() + '</g>' +
            '<path d="M0 972 Q480 938 960 974 T1920 958 L1920 1080 L0 1080 Z" fill="#d9ebfc" opacity="0.72"/>' +
            '<path d="M0 1016 Q540 994 1100 1022 T1920 1008 L1920 1080 L0 1080 Z" fill="#eef6ff" opacity="0.85"/>' +
            '</svg>';
    }

    function capPath(w) {
        var d = 'M0 40 L0 26', x = 0, i = 0, hs = [4, 14, 2, 16, 6, 12, 0, 15];
        while (x < w) {
            var nx = Math.min(w, x + 52);
            d += ' Q' + (x + 26) + ' ' + hs[i % hs.length] + ' ' + nx + ' ' + (22 + (i % 3) * 3);
            x = nx; i++;
        }
        return d + ' L' + w + ' 40 Z';
    }

    // ───────────────────────── СТИЛИ ─────────────────────────
    function injectCSS() {
        if (document.getElementById('ac5-styles')) return;
        try {
            var lk = document.createElement('link');
            lk.rel = 'stylesheet';
            lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&display=swap';
            document.head.appendChild(lk);
        } catch (e) {}
        var css = [
            '.ac5-app{position:relative;width:100%;height:100vh;overflow:hidden;color:#fff;font-family:"Segoe UI",Roboto,Helvetica,Arial,sans-serif;user-select:none;background:#020612}',
            '.ac5-defs{position:absolute;width:0;height:0;overflow:hidden}',
            '.ac5-bg-svg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}',
            '.ac5-snow-back{position:absolute;left:0;top:0;z-index:2;pointer-events:none}',
            '.ac5-snow-front{position:absolute;left:0;top:0;z-index:6;pointer-events:none}',
            '@keyframes ac5Aurora{0%,100%{transform:translateX(-4%) scaleY(1);opacity:.85}50%{transform:translateX(4%) scaleY(1.14);opacity:1}}',
            '.ac5-aurora{animation:ac5Aurora 12s ease-in-out infinite;transform-box:fill-box;transform-origin:center}',
            '.ac5-aurora2{animation-duration:17s;animation-direction:reverse}',
            '@keyframes ac5Tw{0%,100%{opacity:.25}50%{opacity:1}}',
            '.ac5-star{animation:ac5Tw 3.4s ease-in-out infinite}',
            '@keyframes ac5Glow{0%,100%{opacity:1}50%{opacity:.72}}',
            '.ac5-win{animation:ac5Glow 3.6s ease-in-out infinite}',
            /* гирлянда */
            '.ac5-garland{position:absolute;top:-4px;left:0;right:0;height:34px;z-index:3;pointer-events:none;display:flex;justify-content:space-around;padding:0 30px;background:linear-gradient(180deg,rgba(0,0,0,.0),rgba(0,0,0,0))}',
            '.ac5-bulb{width:11px;height:15px;border-radius:50% 50% 50% 50%/35% 35% 65% 65%;animation:ac5Blink 2.4s infinite alternate}',
            '.ac5-bulb:nth-child(odd){background:#ffd166;box-shadow:0 2px 14px 4px rgba(255,209,102,.85);margin-top:8px}',
            '.ac5-bulb:nth-child(even){background:#ff9f1c;box-shadow:0 2px 14px 4px rgba(255,159,28,.85);margin-top:16px;animation-delay:1.1s}',
            '.ac5-bulb:nth-child(3n){background:#ff5d73;box-shadow:0 2px 14px 4px rgba(255,93,115,.8)}',
            '@keyframes ac5Blink{0%{opacity:.5;transform:scale(.92)}100%{opacity:1;transform:scale(1.14)}}',
            /* сцена 1920x1080 масштабируется под экран */
            '.ac5-stage{position:absolute;z-index:4;width:1920px;height:1080px;transform-origin:0 0;box-sizing:border-box;padding:24px 52px 30px;display:grid;grid-template-columns:250px 1fr 392px;grid-template-rows:196px 1fr 98px;column-gap:30px;row-gap:20px}',
            '.ac5-head{grid-column:1/4;grid-row:1;display:grid;grid-template-columns:250px 1fr 392px;column-gap:30px;align-items:center}',
            '.ac5-menu{grid-column:1;grid-row:2/4}',
            '.ac5-main{grid-column:2;grid-row:2;min-height:0}',
            '.ac5-side{grid-column:3;grid-row:2/4}',
            '.ac5-foot{grid-column:2;grid-row:3}',
            '.ac5-stage.is-wide .ac5-main{grid-column:2/4}',
            '.ac5-stage.is-wide .ac5-foot{grid-column:2/4}',
            '.ac5-stage.is-wide .ac5-side{display:none}',
            /* логотип-эмблема */
            '.ac5-logo{display:flex;flex-direction:column;align-items:center;gap:8px}',
            '.ac5-logo svg{width:68px;height:68px;filter:drop-shadow(0 0 12px rgba(190,225,255,.9))}',
            '.ac5-logo-t{font-family:Cinzel,Georgia,serif;font-weight:700;font-size:20px;letter-spacing:3px;line-height:1.15;text-align:center;color:#f4f9ff;text-shadow:0 2px 8px rgba(0,0,0,.9)}',
            /* заголовок */
            '.ac5-hero{display:flex;flex-direction:column;align-items:center;opacity:0;transform:translateY(-14px) scale(.97);filter:blur(6px);animation:ac5Hero 1.3s cubic-bezier(.22,1,.36,1) .15s forwards}',
            '@keyframes ac5Hero{to{opacity:1;transform:none;filter:none}}',
            '.ac5-title-box{position:relative;padding:20px 34px 4px}',
            '.ac5-cap{position:absolute;left:14px;right:14px;top:2px;height:36px;width:calc(100% - 28px);transform-origin:50% 100%;animation:ac5Settle 8s ease-out .9s both;filter:drop-shadow(0 2px 3px rgba(10,25,55,.6))}',
            '@keyframes ac5Settle{0%{transform:scaleY(.05);opacity:0}15%{opacity:1}100%{transform:scaleY(1);opacity:1}}',
            '.ac5-gold-title{position:relative;margin:0;font-family:Cinzel,"Trajan Pro",Georgia,"Times New Roman",serif;font-size:74px;font-weight:900;letter-spacing:5px;line-height:1.05;white-space:nowrap;background:linear-gradient(180deg,#ffffff 0%,#fff3c4 28%,#ffd166 62%,#c9830f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 -1px 0 rgba(225,242,255,.9)) drop-shadow(0 2px 0 #7a4707) drop-shadow(0 5px 0 #4a2a03) drop-shadow(0 0 24px rgba(255,214,110,.55))}',
            '.ac5-glint{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff;box-shadow:0 0 8px 2px rgba(220,240,255,.95);animation:ac5Tw 2.6s ease-in-out infinite;pointer-events:none}',
            '.ac5-ribbon{position:relative;margin-top:6px;padding:6px 56px;font-size:17px;font-weight:700;letter-spacing:.4px;color:#fff4d6;text-shadow:0 2px 4px rgba(60,0,0,.85);background:linear-gradient(180deg,#b01026 0%,#7d0719 100%);clip-path:polygon(0 0,100% 0,calc(100% - 18px) 50%,100% 100%,0 100%,18px 50%);box-shadow:0 6px 14px rgba(0,0,0,.5)}',
            /* таймер */
            '.ac5-timer{position:relative;display:flex;align-items:center;justify-content:space-between;padding:16px 22px 14px;border-radius:20px;background:rgba(10,22,44,.8);border:1px solid rgba(185,220,255,.32);box-shadow:0 12px 30px rgba(0,0,0,.55)}',
            '.ac5-timer::before{content:"";position:absolute;top:-8px;left:14px;right:14px;height:13px;background:linear-gradient(180deg,#fff 55%,#cce3fa 100%);border-radius:14px}',
            '.ac5-timer-col{display:flex;align-items:center;gap:10px}',
            '.ac5-timer-sep{width:1px;height:38px;background:rgba(255,255,255,.18)}',
            '.ac5-t-lbl{font-size:12px;color:#b8d0eb}',
            '.ac5-t-gold{font-size:23px;font-weight:800;color:#ffd166;letter-spacing:.8px}',
            '.ac5-t-white{font-size:17px;font-weight:700;color:#fff}',
            /* меню */
            '.ac5-menu{display:flex;flex-direction:column;justify-content:space-between;padding:20px 14px;border-radius:24px;background:rgba(11,24,48,.74);border:1px solid rgba(185,220,255,.26);box-shadow:0 14px 34px rgba(0,0,0,.5)}',
            '.ac5-menu-items{display:flex;flex-direction:column;gap:12px}',
            '.ac5-menu-btn{display:flex;align-items:center;gap:14px;padding:17px 18px;border-radius:15px;color:#dbeafe;font-size:20px;font-weight:700;border:2px solid transparent;transition:all .2s ease}',
            '.ac5-menu-btn svg{width:26px;height:26px;flex-shrink:0}',
            '.ac5-menu-btn.is-current{background:rgba(255,209,102,.14);border-color:rgba(255,209,102,.55);color:#fff}',
            '.ac5-menu-btn.focus,.ac5-menu-btn:hover{background:linear-gradient(90deg,rgba(255,209,102,.34),rgba(255,170,40,.14));border-color:#ffd166;color:#fff;box-shadow:0 0 22px rgba(255,209,102,.5);transform:translateX(5px)}',
            '.ac5-menu-hint{padding:14px;border-radius:15px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:14px;color:#cbd5e1;line-height:1.5}',
            '.ac5-menu-hint b{color:#ffd166}',
            /* сетка подарков */
            '.ac5-grid-31{display:grid;grid-template-columns:repeat(8,1fr);row-gap:40px;column-gap:12px;height:100%;align-content:center;justify-items:center;padding:30px 4px 0}',
            '.ac5-box{position:relative;width:100%;max-width:130px;height:108px;border-radius:13px;background:linear-gradient(155deg,#e0213a 0%,#9c0c1f 62%,#660511 100%);box-shadow:0 10px 20px rgba(0,0,0,.62),inset 0 2px 6px rgba(255,150,160,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;transition:transform .22s ease,box-shadow .22s ease}',
            '.ac5-box-lid{position:absolute;top:-5px;left:-5px;right:-5px;height:24px;border-radius:9px;background:linear-gradient(180deg,#ef2a42 0%,#a80d22 100%);box-shadow:0 4px 8px rgba(0,0,0,.45);z-index:2}',
            '.ac5-box-snow{position:absolute;top:-9px;left:-3px;right:-3px;height:13px;background:linear-gradient(180deg,#fff 60%,#d4e8ff 100%);border-radius:12px 12px 6px 6px;z-index:3;box-shadow:0 2px 3px rgba(20,40,80,.3)}',
            '.ac5-box-ribbon{position:absolute;top:-5px;bottom:0;left:50%;width:16px;transform:translateX(-50%);background:linear-gradient(90deg,#b57b0c 0%,#ffd56b 45%,#fff0b3 55%,#c78810 100%);z-index:2}',
            '.ac5-gift-bow{position:absolute;top:-26px;left:50%;transform:translateX(-50%);width:70px;height:26px;z-index:4;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5));pointer-events:none}',
            '.ac5-box-day{position:relative;z-index:5;margin-top:12px;font-size:32px;font-weight:900;color:#fff8e7;text-shadow:0 2px 6px rgba(55,5,10,.95);line-height:1}',
            '.ac5-box-ico{position:relative;z-index:5;margin-top:5px;width:20px;height:20px}',
            '.ac5-box-check{position:absolute;bottom:7px;right:7px;z-index:6;width:24px;height:24px;border-radius:50%;background:rgba(16,185,129,.95);border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}',
            '.ac5-box-check svg{width:16px;height:16px}',
            '.ac5-box.st-locked{filter:brightness(.82)}',
            '.ac5-box.st-avail{box-shadow:0 10px 22px rgba(0,0,0,.65),0 0 16px rgba(255,209,102,.4)}',
            '.ac5-box.st-opened{background:linear-gradient(155deg,#cc2b2b 0%,#8a1919 52%,#b5691d 100%)}',
            '@keyframes ac5Pulse{0%,100%{box-shadow:0 10px 22px rgba(0,0,0,.65),0 0 14px 2px rgba(255,209,102,.45)}50%{box-shadow:0 10px 22px rgba(0,0,0,.65),0 0 30px 8px rgba(255,209,102,.9)}}',
            '.ac5-box.st-today{animation:ac5Pulse 2.2s ease-in-out infinite}',
            '.ac5-box.focus,.ac5-box:hover{transform:scale(1.13) translateY(-4px);box-shadow:0 0 32px 8px rgba(255,209,102,.95),0 14px 26px rgba(0,0,0,.75);z-index:12;animation:none}',
            '.ac5-box.focus::after{content:"";position:absolute;inset:-5px;border-radius:15px;border:3px solid #fff0a8;pointer-events:none;z-index:8}',
            /* правая панель */
            '.ac5-side{position:relative;display:flex;flex-direction:column;align-items:center;padding:0 24px 28px;border-radius:26px;background:linear-gradient(180deg,rgba(18,32,60,.86),rgba(8,16,34,.92));border:1.5px solid rgba(200,225,255,.3);box-shadow:0 16px 40px rgba(0,0,0,.6)}',
            '.ac5-side::before{content:"";position:absolute;top:-12px;left:18px;right:18px;height:20px;background:linear-gradient(180deg,#fff 55%,#cfe4fa 100%);border-radius:18px;box-shadow:0 3px 6px rgba(10,25,55,.4)}',
            '.ac5-side-day{margin-top:0;align-self:stretch;text-align:center;padding:18px 0 12px;font-size:34px;font-weight:900;color:#fff;text-shadow:0 3px 6px rgba(0,0,0,.8);background:linear-gradient(180deg,#6b4423,#3f2612);border-radius:0 0 18px 18px;margin:0 -24px;border-bottom:2px solid rgba(255,209,102,.5)}',
            '.ac5-side-media{margin-top:22px;width:250px;height:360px;display:flex;align-items:center;justify-content:center}',
            '.ac5-poster{width:250px;height:360px;border-radius:16px;background-size:cover;background-position:center;background-color:#13264a;border:2px solid rgba(255,225,140,.75);box-shadow:0 16px 36px rgba(0,0,0,.85)}',
            '.ac5-mystery{width:250px;height:360px;border-radius:16px;border:2px dashed rgba(255,225,140,.55);background:radial-gradient(circle at 50% 40%,rgba(255,209,102,.28),rgba(255,209,102,0) 62%),rgba(255,255,255,.04);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#ffd166}',
            '.ac5-mystery svg{width:110px;height:110px;filter:drop-shadow(0 0 16px rgba(255,209,102,.8))}',
            '.ac5-mystery div{font-size:18px;font-weight:700;color:#fde9b0}',
            '.ac5-side-title{margin-top:18px;font-size:25px;font-weight:900;line-height:1.2;text-align:center;color:#fff}',
            '.ac5-side-meta{margin-top:6px;font-size:15px;font-weight:700;color:#ffd166;text-align:center}',
            '.ac5-side-desc{margin-top:10px;font-size:15px;line-height:1.5;color:#dbeafe;text-align:center;max-height:92px;overflow:hidden}',
            '.ac5-side-btn{margin-top:auto;width:100%;box-sizing:border-box;padding:16px 10px;border-radius:16px;text-align:center;font-size:20px;font-weight:900;color:#fff;background:linear-gradient(180deg,#f6c453 0%,#c98a1e 100%);border:2px solid #fff2b2;text-shadow:0 1px 3px rgba(60,35,0,.85);box-shadow:0 6px 16px rgba(0,0,0,.5);transition:all .2s ease}',
            '.ac5-side-btn.is-locked{background:linear-gradient(180deg,#44506a,#2b3550);border-color:rgba(255,255,255,.3);color:#cbd5e1}',
            '.ac5-side-btn.focus,.ac5-side-btn:hover{transform:scale(1.05);box-shadow:0 0 28px rgba(255,209,102,.95)}',
            /* подвал */
            '.ac5-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 26px;border-radius:20px;background:rgba(10,22,44,.8);border:1px solid rgba(185,220,255,.28);box-shadow:0 10px 26px rgba(0,0,0,.5)}',
            '.ac5-prog-wrap{display:flex;align-items:center;gap:16px;flex:1}',
            '.ac5-prog-wrap svg{width:34px;height:34px;color:#ffd166;flex-shrink:0}',
            '.ac5-prog-col{display:flex;flex-direction:column;gap:7px;flex:1}',
            '.ac5-prog-txt{font-size:16px;color:#e2e8f0}',
            '.ac5-prog-txt b{color:#ffd166}',
            '.ac5-prog-bar{width:100%;height:11px;border-radius:10px;background:rgba(255,255,255,.12);overflow:hidden;border:1px solid rgba(255,255,255,.15)}',
            '.ac5-prog-fill{height:100%;border-radius:10px;background:linear-gradient(90deg,#f59e0b,#ffd166);box-shadow:0 0 12px rgba(255,209,102,.85);transition:width .4s ease}',
            '.ac5-modes{display:flex;gap:12px}',
            '.ac5-mode-pill{padding:12px 20px;border-radius:13px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2);color:#cbd5e1;font-size:16px;font-weight:700;transition:all .2s ease}',
            '.ac5-mode-pill.on-test{background:rgba(255,209,102,.24);border-color:#ffd166;color:#fff}',
            '.ac5-mode-pill.on-holiday{background:rgba(16,185,129,.24);border-color:#34d399;color:#fff}',
            '.ac5-mode-pill.focus,.ac5-mode-pill:hover{transform:scale(1.06);border-color:#ffd166;background:rgba(255,209,102,.34);color:#fff;box-shadow:0 0 18px rgba(255,209,102,.6)}',
            /* распаковка */
            '.ac5-unbox-overlay{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(3,8,22,.92);z-index:9999;display:flex;align-items:center;justify-content:center;overflow:hidden}',
            '.ac5-unbox-stage{position:relative;width:340px;height:340px;display:flex;align-items:center;justify-content:center}',
            '.ac5-unbox-aura{position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,220,110,.95) 0%,rgba(255,165,30,.4) 45%,rgba(255,165,30,0) 75%);opacity:0;transform:scale(.4);transition:all .7s ease}',
            '.ac5-unbox-aura.active{opacity:1;transform:scale(2.1)}',
            '.ac5-unbox-box{position:relative;width:190px;height:165px;border-radius:18px;background:linear-gradient(155deg,#e6223a 0%,#9b0b1e 70%,#630410 100%);box-shadow:0 20px 50px rgba(0,0,0,.85);transition:transform .45s cubic-bezier(.22,1,.36,1)}',
            '.ac5-unbox-box::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:26px;transform:translateX(-50%);background:linear-gradient(90deg,#b57b0c,#ffd56b,#fff0b3,#c78810)}',
            '.ac5-unbox-lid{position:absolute;top:-18px;left:-10px;right:-10px;height:38px;border-radius:12px;background:linear-gradient(180deg,#ff2e48,#b00e23);box-shadow:0 8px 18px rgba(0,0,0,.6);transition:transform .65s cubic-bezier(.22,1,.36,1),opacity .5s ease;z-index:4}',
            '.ac5-unbox-lid::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:26px;transform:translateX(-50%);background:linear-gradient(90deg,#b57b0c,#ffd56b,#fff0b3,#c78810)}',
            '.ac5-unbox-bow{position:absolute;top:-52px;left:50%;transform:translateX(-50%);width:120px;height:44px;z-index:5}',
            '@keyframes ac5Wobble{0%,100%{transform:scale(1.18) rotate(0)}20%{transform:scale(1.22) rotate(-5deg)}40%{transform:scale(1.22) rotate(5deg)}60%{transform:scale(1.24) rotate(-4deg)}80%{transform:scale(1.24) rotate(4deg)}}',
            '@keyframes ac5BowDance{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.22) rotate(8deg)}}',
            '.ac5-unbox-box.step-grow{transform:scale(1.18)}',
            '.ac5-unbox-box.step-wobble{animation:ac5Wobble .65s ease-in-out;transform:scale(1.22)}',
            '.ac5-unbox-bow.step-dance{animation:ac5BowDance .45s ease-in-out infinite}',
            '.ac5-unbox-lid.step-open{transform:translateY(-135px) rotate(-18deg) scale(1.05);opacity:0}',
            '.ac5-spark{position:absolute;border-radius:50%;pointer-events:none;z-index:10;transition:transform .95s cubic-bezier(.16,1,.3,1),opacity .95s ease}',
            /* карточка фильма */
            '.ac5-reveal-card{position:relative;width:92%;max-width:900px;box-sizing:border-box;border-radius:26px;padding:30px 34px;background:linear-gradient(155deg,rgba(16,34,66,.97) 0%,rgba(8,17,36,.98) 100%);border:2px solid #ffd166;box-shadow:0 24px 70px rgba(0,0,0,.9),0 0 40px rgba(255,209,102,.28);display:grid;grid-template-columns:250px 1fr;gap:30px;align-items:center;opacity:0;transform:scale(.9) translateY(18px);transition:all .55s cubic-bezier(.22,1,.36,1)}',
            '.ac5-reveal-card.visible{opacity:1;transform:none}',
            '.ac5-reveal-poster{width:250px;height:370px;border-radius:18px;background-size:cover;background-position:center;background-color:#0b162c;border:2px solid rgba(255,225,140,.7);box-shadow:0 16px 38px rgba(0,0,0,.85)}',
            '.ac5-reveal-badge{display:inline-block;padding:6px 15px;border-radius:20px;background:rgba(255,209,102,.16);border:1px solid rgba(255,209,102,.5);color:#ffd166;font-size:14px;font-weight:800;margin-bottom:10px}',
            '.ac5-reveal-title{font-size:32px;font-weight:900;color:#fff;line-height:1.15;margin:0 0 10px}',
            '.ac5-reveal-meta{font-size:16px;color:#ffd166;font-weight:700;margin-bottom:14px}',
            '.ac5-reveal-desc{font-size:16px;color:#dbeafe;line-height:1.55;margin-bottom:24px}',
            '.ac5-reveal-actions{display:flex;flex-wrap:wrap;gap:12px}',
            '.ac5-r-btn{padding:13px 22px;border-radius:14px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.25);color:#fff;font-size:16px;font-weight:800;transition:all .2s ease}',
            '.ac5-r-btn.primary{background:linear-gradient(180deg,#f6c453 0%,#c98a1e 100%);border-color:#fff2b2;text-shadow:0 1px 3px rgba(60,35,0,.8)}',
            '.ac5-r-btn.focus,.ac5-r-btn:hover{transform:scale(1.06);border-color:#ffd166;box-shadow:0 0 22px rgba(255,209,102,.85)}',
            /* панели разделов */
            '.ac5-panel{box-sizing:border-box;height:100%;padding:26px 30px;border-radius:24px;background:rgba(11,24,48,.8);border:1px solid rgba(185,220,255,.28);display:flex;flex-direction:column;gap:14px;overflow:hidden}',
            '.ac5-panel h2{margin:0 0 6px;font-size:30px;color:#ffd166}',
            '.ac5-panel-scroll{overflow-y:auto;display:flex;flex-direction:column;gap:14px;padding:6px 8px 10px 4px}',
            '.ac5-fav-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}',
            '.ac5-fav-item{display:flex;gap:14px;padding:14px;border-radius:16px;background:rgba(20,38,72,.85);border:1px solid rgba(255,255,255,.16)}',
            '.ac5-fav-thumb{width:92px;height:136px;border-radius:10px;background-size:cover;background-position:center;background-color:#13264a;flex-shrink:0}',
            '.ac5-set-line{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);font-size:18px}',
            '.ac5-author-note{margin-top:8px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12);font-size:14px;color:#94a3b8}',
            '.ac5-text{font-size:18px;color:#e2e8f0;line-height:1.65;margin:0}',
            '@media (prefers-reduced-motion:reduce){.ac5-cap,.ac5-aurora,.ac5-bulb,.ac5-box.st-today{animation:none}.ac5-cap{transform:none;opacity:1}.ac5-hero{animation:none;opacity:1;transform:none;filter:none}}'
        ].join('\n');
        var st = document.createElement('style');
        st.id = 'ac5-styles';
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    // ───────────────────────── СНЕГОПАД (2 слоя, без canvas-filter) ─────────────────────────
    function startSnow(backCanvas, frontCanvas, size) {
        var bCtx = backCanvas.getContext('2d');
        var fCtx = frontCanvas.getContext('2d');
        var MAXB = 300, MAXF = 46;
        var back = [], front = [], i;

        // заранее нарисованная размытая снежинка для переднего плана
        var sprite = document.createElement('canvas');
        sprite.width = sprite.height = 64;
        var sc = sprite.getContext('2d');
        var g = sc.createRadialGradient(32, 32, 3, 32, 32, 30);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.45, 'rgba(235,246,255,0.65)');
        g.addColorStop(1, 'rgba(235,246,255,0)');
        sc.fillStyle = g; sc.fillRect(0, 0, 64, 64);

        for (i = 0; i < MAXB; i++) {
            back.push({ x: Math.random(), y: Math.random(), r: 1.1 + Math.random() * 2.1, vy: 0.5 + Math.random() * 1.1, vx: (Math.random() - 0.5) * 0.5, a: 0.4 + Math.random() * 0.5, s: Math.random() * 6.28 });
        }
        for (i = 0; i < MAXF; i++) {
            front.push({ x: Math.random(), y: Math.random(), r: 5 + Math.random() * 6, vy: 1.5 + Math.random() * 1.6, vx: (Math.random() - 0.5) * 0.9, a: 0.35 + Math.random() * 0.4, s: Math.random() * 6.28 });
        }

        var raf;
        function loop() {
            if (!document.body.contains(backCanvas)) { cancelAnimationFrame(raf); return; }
            var w = size.w, h = size.h;
            bCtx.clearRect(0, 0, w, h);
            fCtx.clearRect(0, 0, w, h);
            var lv = Store.snowLevel;
            var f = [0, 0.3, 0.65, 1][lv], sp = [0, 0.7, 1, 1.3][lv];
            if (f > 0) {
                var nb = Math.floor(MAXB * f), nf = Math.floor(MAXF * f), k, p;
                for (k = 0; k < nb; k++) {
                    p = back[k];
                    bCtx.fillStyle = 'rgba(255,255,255,' + p.a + ')';
                    bCtx.beginPath();
                    bCtx.arc(p.x * w, p.y * h, p.r, 0, 6.2832);
                    bCtx.fill();
                    p.s += 0.015;
                    p.y += (p.vy * sp) / h * 1.6;
                    p.x += (p.vx + Math.sin(p.s) * 0.45) / w;
                    if (p.y > 1.01) { p.y = -0.01; p.x = Math.random(); }
                    if (p.x > 1.01) p.x = -0.01; else if (p.x < -0.01) p.x = 1.01;
                }
                for (k = 0; k < nf; k++) {
                    p = front[k];
                    fCtx.globalAlpha = p.a;
                    var d = p.r * 2.4;
                    fCtx.drawImage(sprite, p.x * w - d / 2, p.y * h - d / 2, d, d);
                    p.s += 0.012;
                    p.y += (p.vy * sp) / h * 1.6;
                    p.x += (p.vx + Math.cos(p.s) * 0.7) / w;
                    if (p.y > 1.03) { p.y = -0.03; p.x = Math.random(); }
                    if (p.x > 1.03) p.x = -0.03; else if (p.x < -0.03) p.x = 1.03;
                }
                fCtx.globalAlpha = 1;
            }
            raf = requestAnimationFrame(loop);
        }
        loop();
    }

    // ───────────────────────── ТАЙМЕР ─────────────────────────
    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    function getClock() {
        var now = new Date(), m = now.getMonth(), d = now.getDate();
        var date = d + ' ' + MONTHS_GEN[m];
        var diff, label, value;
        if (m === 11) {
            var nm = new Date(now.getFullYear(), 11, d + 1, 0, 0, 0);
            diff = Math.max(0, nm - now);
            label = d === 31 ? 'До Нового года:' : 'До следующего подарка:';
        } else if (m === 0) {
            return { label: 'Календарь открыт:', value: 'все 31 подарок', date: date };
        } else {
            diff = Math.max(0, new Date(now.getFullYear(), 11, 1, 0, 0, 0) - now);
            label = 'До старта календаря:';
        }
        var days = Math.floor(diff / 86400000);
        var hh = Math.floor((diff % 86400000) / 3600000);
        var mm = Math.floor((diff % 3600000) / 60000);
        var ss = Math.floor((diff % 60000) / 1000);
        value = (days > 0 ? days + ' дн ' : '') + pad(hh) + ':' + pad(mm) + ':' + pad(ss);
        return { label: label, value: value, date: date };
    }

    // ───────────────────────── КОМПОНЕНТ ─────────────────────────
    function AdventCinemaComponent() {
        var scroll = new Lampa.Scroll({ mask: false, over: false });
        var app = $('<div class="ac5-app"></div>');
        var backCanvas = document.createElement('canvas'); backCanvas.className = 'ac5-snow-back';
        var frontCanvas = document.createElement('canvas'); frontCanvas.className = 'ac5-snow-front';
        var size = { w: window.innerWidth, h: window.innerHeight };
        var snowStarted = false;
        var clockTimer = null;
        var unboxing = false;

        var stage, mainEl, sideEl, footEl, menuEl;
        var sideDay, sideMedia, sideTitle, sideMeta, sideDesc, sideBtn;
        var zone = 'grid'; // menu | grid | side | footer | panel
        var menuIdx = 0, footerIdx = 1, panelIdx = 0;

        var MENU = [
            { id: 'calendar', title: 'Календарь', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><use xlink:href="#ac5-giftico" href="#ac5-giftico"/></svg>' },
            { id: 'favorites', title: 'Избранное', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>' },
            { id: 'settings', title: 'Настройки', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>' },
            { id: 'about', title: 'О проекте', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="17"/><circle cx="12" cy="7.5" r=".6" fill="currentColor"/></svg>' }
        ];

        // ── Открытие штатной карточки Lampa ──
        function openLampaFullCard(movie) {
            var isTv = movie.type === 'tv';
            var fallback = {
                id: movie.tmdb_id,
                title: isTv ? undefined : movie.title, name: isTv ? movie.title : undefined,
                original_title: isTv ? undefined : movie.orig, original_name: isTv ? movie.orig : undefined,
                release_date: isTv ? undefined : (movie.year + '-01-01'), first_air_date: isTv ? (movie.year + '-01-01') : undefined,
                overview: movie.desc, poster_path: movie.poster || '', vote_average: parseFloat(movie.rating) || 7.5, source: 'tmdb'
            };
            function push(card) {
                Lampa.Activity.push({ url: '', component: 'full', id: movie.tmdb_id, method: isTv ? 'tv' : 'movie', card: card, source: 'tmdb' });
            }
            try {
                Lampa.Api.sources.tmdb.get((isTv ? 'tv/' : 'movie/') + movie.tmdb_id, {}, function (res) {
                    if (res && res.id) { res.source = 'tmdb'; push(res); } else push(fallback);
                }, function () { push(fallback); });
            } catch (e) { push(fallback); }
        }

        // ── Экран фильма после распаковки ──
        function closeOverlay(overlay) {
            overlay.remove();
            unboxing = false;
            refresh();
            Lampa.Controller.toggle('content');
        }

        function showMovieReveal(item, overlay) {
            SoundStudio.playMovieReveal();
            loadTmdb(item, function () {
                var card = $('<div class="ac5-reveal-card">' +
                    '<div class="ac5-reveal-poster"></div>' +
                    '<div>' +
                    '<div class="ac5-reveal-badge">Подарок №' + item.day + ' · ' + item.day + ' декабря</div>' +
                    '<h2 class="ac5-reveal-title"></h2>' +
                    '<div class="ac5-reveal-meta"></div>' +
                    '<div class="ac5-reveal-desc"></div>' +
                    '<div class="ac5-reveal-actions">' +
                    '<div class="ac5-r-btn primary selector r-watch">▶ Смотреть</div>' +
                    '<div class="ac5-r-btn selector r-fav"></div>' +
                    '<div class="ac5-r-btn selector r-back">← К календарю</div>' +
                    '</div></div></div>');
                card.find('.ac5-reveal-title').text(item.title);
                card.find('.ac5-reveal-meta').text('★ ' + item.rating + ' · ' + item.year + ' · ' + item.genre);
                card.find('.ac5-reveal-desc').text(item.desc);
                card.find('.r-fav').text(Store.isFav(item.day) ? '❤ В избранном' : '♡ В избранное');
                setPoster(card.find('.ac5-reveal-poster'), item);

                overlay.empty().append(card);
                setTimeout(function () { card.addClass('visible'); }, 30);

                var btns = card.find('.selector'), rf = 0;
                function focusR(i) {
                    rf = (i + btns.length) % btns.length;
                    Lampa.Controller.collectionFocus(btns[rf], card);
                }
                card.find('.r-watch').on('hover:enter click', function () {
                    SoundStudio.playSelect();
                    overlay.remove();
                    unboxing = false;
                    refresh();
                    openLampaFullCard(item);
                });
                card.find('.r-fav').on('hover:enter click', function () {
                    var added = Store.toggleFav(item.day);
                    SoundStudio.playSelect();
                    $(this).text(added ? '❤ В избранном' : '♡ В избранное');
                    Lampa.Noty.show(added ? 'Добавлено в Избранное' : 'Удалено из Избранного');
                });
                card.find('.r-back').on('hover:enter click', function () {
                    SoundStudio.playSelect();
                    closeOverlay(overlay);
                });

                Lampa.Controller.add('ac5_reveal', {
                    toggle: function () { Lampa.Controller.collectionSet(card); focusR(rf); },
                    left: function () { focusR(rf - 1); },
                    right: function () { focusR(rf + 1); },
                    up: function () { focusR(rf - 1); },
                    down: function () { focusR(rf + 1); },
                    back: function () { closeOverlay(overlay); }
                });
                Lampa.Controller.toggle('ac5_reveal');
            });
        }

        // ── Анимация распаковки (10 этапов) ──
        function playUnbox(item) {
            unboxing = true;
            Lampa.Controller.add('ac5_unbox', { toggle: function () {}, left: function () {}, right: function () {}, up: function () {}, down: function () {}, back: function () {} });
            Lampa.Controller.toggle('ac5_unbox');

            var overlay = $('<div class="ac5-unbox-overlay"></div>');
            var stg = $('<div class="ac5-unbox-stage"><div class="ac5-unbox-aura"></div><div class="ac5-unbox-box"><div class="ac5-unbox-lid"></div><div class="ac5-unbox-bow">' + useSym('ac5-bow', '') + '</div></div></div>');
            stg.find('svg').css({ width: '100%', height: '100%' });
            overlay.append(stg);
            $('body').append(overlay);

            var aura = stg.find('.ac5-unbox-aura'), box = stg.find('.ac5-unbox-box'), lid = stg.find('.ac5-unbox-lid'), bow = stg.find('.ac5-unbox-bow');

            loadTmdb(item, function () {}); // подгружаем постер, пока играет анимация

            setTimeout(function () { box.addClass('step-grow'); aura.addClass('active'); }, 60);
            setTimeout(function () { box.addClass('step-wobble'); bow.addClass('step-dance'); }, 420);
            setTimeout(function () {
                SoundStudio.playUnbox();
                lid.addClass('step-open');
                for (var i = 0; i < 46; i++) {
                    var snowy = i % 3 === 0;
                    var sp = $('<div class="ac5-spark"></div>').css({
                        background: snowy ? '#fff' : '#ffd166',
                        boxShadow: snowy ? '0 0 8px #fff' : '0 0 12px #ffae00',
                        width: (snowy ? 6 : 9) + 'px', height: (snowy ? 6 : 9) + 'px'
                    });
                    stg.append(sp);
                    (function (el) {
                        var a = Math.random() * 6.2832, dist = 120 + Math.random() * 250;
                        setTimeout(function () {
                            el.css({ transform: 'translate(' + Math.cos(a) * dist + 'px,' + (Math.sin(a) * dist - 60) + 'px) scale(.2)', opacity: 0 });
                        }, 20);
                    })(sp);
                }
            }, 1050);
            setTimeout(function () {
                Store.setOpened(item.day);
                showMovieReveal(item, overlay);
            }, 1950);
        }

        function onGiftPress(day) {
            if (unboxing) return;
            var item = dayItem(day);
            if (!Store.isAvailable(day)) {
                SoundStudio.playLocked();
                Lampa.Noty.show('Подарок №' + day + ' откроется ' + day + ' декабря. Для проверки включите «Тестовый режим» внизу.');
                return;
            }
            if (!Store.isOpened(day) || Store.testMode) {
                playUnbox(item);
            } else {
                unboxing = true;
                SoundStudio.playSelect();
                var overlay = $('<div class="ac5-unbox-overlay"></div>');
                $('body').append(overlay);
                showMovieReveal(item, overlay);
            }
        }

        // ── Построение статичной оболочки (один раз) ──
        function buildShell() {
            app.empty();
            app.append(renderDefs());
            app.append(renderWinterSceneSVG());
            app.append(backCanvas);

            var garland = $('<div class="ac5-garland"></div>');
            for (var g = 0; g < 30; g++) garland.append('<div class="ac5-bulb"></div>');
            app.append(garland);

            stage = $('<div class="ac5-stage"></div>');

            var glints = '';
            var gx = [6, 15, 24, 33, 41, 52, 60, 69, 78, 86, 94, 28, 73];
            var gy = [28, 62, 22, 70, 36, 18, 66, 30, 58, 24, 52, 78, 80];
            for (var q = 0; q < gx.length; q++) glints += '<i class="ac5-glint" style="left:' + gx[q] + '%;top:' + gy[q] + '%;animation-delay:' + (q * 0.41).toFixed(2) + 's"></i>';

            var clock = getClock();
            var head = $(
                '<div class="ac5-head">' +
                '<div class="ac5-logo">' +
                '<svg viewBox="0 0 64 64" fill="none" stroke="#dff0ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
                '<line x1="32" y1="4" x2="32" y2="60"/><line x1="8" y1="18" x2="56" y2="46"/><line x1="56" y1="18" x2="8" y2="46"/>' +
                '<polyline points="25,9 32,16 39,9"/><polyline points="25,55 32,48 39,55"/>' +
                '<polyline points="9,32 16,32 12,25" /><polyline points="55,32 48,32 52,39"/>' +
                '<polyline points="14,17 21,23 12,25" stroke="#ffd166"/><polyline points="50,47 43,41 52,39" stroke="#ffd166"/>' +
                '<circle cx="32" cy="32" r="5" fill="#ffd166" stroke="#fff2b2"/>' +
                '</svg>' +
                '<div class="ac5-logo-t">ADVENT<br>CINEMA</div>' +
                '</div>' +
                '<div class="ac5-hero">' +
                '<div class="ac5-title-box">' +
                '<svg class="ac5-cap" viewBox="0 0 900 40" preserveAspectRatio="none"><path d="' + capPath(900) + '" fill="#f4faff"/></svg>' +
                '<h1 class="ac5-gold-title">ADVENT CINEMA 2026</h1>' + glints +
                '</div>' +
                '<div class="ac5-ribbon">Новогодний календарь фильмов, мультфильмов и сериалов</div>' +
                '</div>' +
                '<div class="ac5-timer">' +
                '<div class="ac5-timer-col"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
                '<div><div class="ac5-t-lbl ac5-clock-lbl">' + clock.label + '</div><div class="ac5-t-gold ac5-clock-val">' + clock.value + '</div></div></div>' +
                '<div class="ac5-timer-sep"></div>' +
                '<div class="ac5-timer-col"><div><div class="ac5-t-lbl">Сегодня:</div><div class="ac5-t-white ac5-date-val">' + clock.date + '</div></div></div>' +
                '</div></div>'
            );

            // меню
            menuEl = $('<div class="ac5-menu"><div class="ac5-menu-items"></div><div class="ac5-menu-hint">Выберите подарок стрелками пульта и нажмите <b>OK</b>, чтобы открыть его.</div></div>');
            var list = menuEl.find('.ac5-menu-items');
            MENU.forEach(function (m, idx) {
                var btn = $('<div class="ac5-menu-btn selector" data-id="' + m.id + '">' + m.ico + '<span>' + m.title + '</span></div>');
                btn.on('hover:enter click', function () {
                    Store.section = m.id;
                    menuIdx = idx;
                    zone = (m.id === 'calendar') ? 'grid' : 'panel';
                    panelIdx = 0;
                    SoundStudio.playSelect();
                    refresh();
                    applyFocus();
                });
                list.append(btn);
            });

            mainEl = $('<div class="ac5-main"></div>');

            // правая панель «День N» (создаётся один раз, обновляется updateSide)
            sideEl = $('<aside class="ac5-side">' +
                '<div class="ac5-side-day"></div>' +
                '<div class="ac5-side-media"></div>' +
                '<div class="ac5-side-title"></div>' +
                '<div class="ac5-side-meta"></div>' +
                '<div class="ac5-side-desc"></div>' +
                '<div class="ac5-side-btn selector"></div>' +
                '</aside>');
            sideDay = sideEl.find('.ac5-side-day'); sideMedia = sideEl.find('.ac5-side-media');
            sideTitle = sideEl.find('.ac5-side-title'); sideMeta = sideEl.find('.ac5-side-meta');
            sideDesc = sideEl.find('.ac5-side-desc'); sideBtn = sideEl.find('.ac5-side-btn');
            sideBtn.on('hover:enter click', function () { onGiftPress(Store.selectedDay); });

            // подвал: прогресс + режимы
            footEl = $('<div class="ac5-foot">' +
                '<div class="ac5-prog-wrap">' + icon('ac5-giftico', '') +
                '<div class="ac5-prog-col"><div class="ac5-prog-txt"></div><div class="ac5-prog-bar"><div class="ac5-prog-fill"></div></div></div></div>' +
                '<div class="ac5-modes">' +
                '<div class="ac5-mode-pill selector f-test">Тестовый режим</div>' +
                '<div class="ac5-mode-pill selector f-holiday">Праздничный режим</div>' +
                '</div></div>');
            footEl.find('svg').attr({ fill: 'none', stroke: 'currentColor', 'stroke-width': 1.9 });
            footEl.find('.f-test').on('hover:enter click', function () {
                Store.testMode = true; Store.save(); SoundStudio.playSelect();
                Lampa.Noty.show('Тестовый режим: доступны все 31 подарок');
                refresh(); applyFocus();
            });
            footEl.find('.f-holiday').on('hover:enter click', function () {
                Store.testMode = false; Store.save(); SoundStudio.playSelect();
                Lampa.Noty.show('Праздничный режим: подарки открываются по датам декабря');
                refresh(); applyFocus();
            });

            stage.append(head).append(menuEl).append(mainEl).append(sideEl).append(footEl);
            app.append(stage);
            app.append(frontCanvas);
        }

        // ── Обновление частей ──
        function updateMenu() {
            menuEl.find('.ac5-menu-btn').each(function () {
                $(this).toggleClass('is-current', $(this).data('id') === Store.section);
            });
        }

        function updateFooter() {
            var n = Store.opened.length;
            footEl.find('.ac5-prog-txt').html('Открыто подарков: <b>' + n + ' из 31</b>');
            footEl.find('.ac5-prog-fill').css('width', Math.round(n / 31 * 100) + '%');
            footEl.find('.f-test').toggleClass('on-test', Store.testMode);
            footEl.find('.f-holiday').toggleClass('on-holiday', !Store.testMode);
        }

        function updateSide() {
            var d = Store.selectedDay, it = dayItem(d);
            var avail = Store.isAvailable(d), opened = Store.isOpened(d);
            sideDay.text('День ' + d);
            if (opened) {
                var ph = $('<div class="ac5-poster"></div>');
                sideMedia.empty().append(ph);
                setPoster(ph, it);
                loadTmdb(it, function () { if (Store.selectedDay === d) setPoster(ph, it); });
                sideTitle.text(it.title);
                sideMeta.text('★ ' + it.rating + ' · ' + it.year);
                sideDesc.text(it.desc);
                sideBtn.removeClass('is-locked').text('Открыть фильм');
            } else {
                sideMedia.html('<div class="ac5-mystery">' + icon('ac5-giftico', '') + '<div>Сюрприз внутри</div></div>');
                sideMedia.find('svg').attr({ fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4 });
                sideTitle.text('Подарок №' + d);
                sideMeta.text(it.genre);
                if (avail) {
                    sideDesc.text('Подарок готов. Откройте его, чтобы узнать, какой праздничный фильм ждёт вас сегодня.');
                    sideBtn.removeClass('is-locked').text('Открыть подарок');
                } else {
                    sideDesc.text('Этот подарок откроется ' + d + ' декабря. Загляните в этот день.');
                    sideBtn.addClass('is-locked').text('Откроется ' + d + ' декабря');
                }
            }
        }

        function boxHTML(item) {
            var avail = Store.isAvailable(item.day), opened = Store.isOpened(item.day);
            var cls = opened ? 'st-opened' : (avail ? 'st-avail' : 'st-locked');
            if (avail && !opened && Store.today() === item.day) cls += ' st-today';
            return '<div class="ac5-box selector ' + cls + '" data-day="' + item.day + '">' +
                '<div class="ac5-box-snow"></div><div class="ac5-box-lid"></div><div class="ac5-box-ribbon"></div>' +
                useSym('ac5-bow', 'ac5-gift-bow') +
                '<div class="ac5-box-day">' + item.day + '</div>' +
                (!avail && !opened ? icon('ac5-lock', 'ac5-box-ico') : '') +
                (opened ? '<div class="ac5-box-check">' + icon('ac5-check', '') + '</div>' : '') +
                '</div>';
        }

        function renderMain() {
            mainEl.empty();
            var sec = Store.section;

            if (sec === 'calendar') {
                var grid = $('<div class="ac5-grid-31"></div>');
                CAL.forEach(function (item) {
                    var box = $(boxHTML(item));
                    box.on('hover:focus', function () {
                        if (Store.selectedDay !== item.day) { Store.selectedDay = item.day; Store.save(); SoundStudio.playSelect(); }
                        updateSide();
                    });
                    box.on('hover:enter click', function () { Store.selectedDay = item.day; onGiftPress(item.day); });
                    grid.append(box);
                });
                mainEl.append(grid);
                return;
            }

            if (sec === 'favorites') {
                var panel = $('<div class="ac5-panel"><h2>Избранное (' + Store.favorites.length + ')</h2><div class="ac5-panel-scroll"></div></div>');
                var inner = panel.find('.ac5-panel-scroll');
                if (!Store.favorites.length) {
                    inner.append('<p class="ac5-text">Здесь пока пусто. Откройте подарок в календаре и нажмите «В избранное».</p>');
                } else {
                    var fg = $('<div class="ac5-fav-grid"></div>');
                    Store.favorites.slice().sort(function (a, b) { return a - b; }).forEach(function (day) {
                        var m = dayItem(day);
                        var c = $('<div class="ac5-fav-item"><div class="ac5-fav-thumb"></div>' +
                            '<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1;min-width:0">' +
                            '<div><div style="font-size:13px;color:#ffd166;font-weight:800">День ' + day + '</div>' +
                            '<div class="f-t" style="font-size:17px;font-weight:800;margin:3px 0"></div>' +
                            '<div style="font-size:13px;color:#cbd5e1">' + m.year + ' · ' + m.genre + '</div></div>' +
                            '<div style="display:flex;gap:8px;margin-top:10px">' +
                            '<div class="ac5-r-btn primary selector p-sel f-play" style="padding:9px 14px;font-size:14px">Смотреть</div>' +
                            '<div class="ac5-r-btn selector p-sel f-rem" style="padding:9px 14px;font-size:14px">Удалить</div>' +
                            '</div></div></div>');
                        c.find('.f-t').text(m.title);
                        var th = c.find('.ac5-fav-thumb');
                        setPoster(th, m);
                        loadTmdb(m, function () { setPoster(th, m); });
                        c.find('.f-play').on('hover:enter click', function () { openLampaFullCard(m); });
                        c.find('.f-rem').on('hover:enter click', function () {
                            Store.toggleFav(day); SoundStudio.playSelect();
                            panelIdx = Math.max(0, panelIdx - 1);
                            refresh(); applyFocus();
                        });
                        fg.append(c);
                    });
                    inner.append(fg);
                }
                mainEl.append(panel);
                return;
            }

            if (sec === 'settings') {
                var snowL = ['Выключен', 'Лёгкий снежок', 'Средний снегопад', 'Сильный снегопад'];
                var sp = $('<div class="ac5-panel"><h2>Настройки</h2><div class="ac5-panel-scroll">' +
                    '<div class="ac5-set-line"><span>Режим календаря</span><div class="ac5-r-btn primary selector p-sel st-mode">' + (Store.testMode ? 'Тестовый (все 31 день)' : 'Праздничный (по датам)') + '</div></div>' +
                    '<div class="ac5-set-line"><span>Интенсивность снегопада</span><div class="ac5-r-btn selector p-sel st-snow">' + snowL[Store.snowLevel] + '</div></div>' +
                    '<div class="ac5-set-line"><span>Фоновая музыка</span><div class="ac5-r-btn selector p-sel st-music">' + (Store.music ? 'Включена' : 'Выключена') + '</div></div>' +
                    '<div class="ac5-set-line"><span>Звуковые эффекты</span><div class="ac5-r-btn selector p-sel st-sound">' + (Store.sound ? 'Включены' : 'Выключены') + '</div></div>' +
                    '<div class="ac5-set-line"><span>Прогресс календаря</span><div class="ac5-r-btn selector p-sel st-reset">Сбросить открытые подарки</div></div>' +
                    '</div></div>');
                sp.find('.st-mode').on('hover:enter click', function () { Store.testMode = !Store.testMode; Store.save(); SoundStudio.playSelect(); refresh(); applyFocus(); });
                sp.find('.st-snow').on('hover:enter click', function () { Store.snowLevel = (Store.snowLevel + 1) % 4; Store.save(); SoundStudio.playSelect(); refresh(); applyFocus(); });
                sp.find('.st-music').on('hover:enter click', function () {
                    Store.music = !Store.music; Store.save();
                    if (Store.music) SoundStudio.startMusic(); else SoundStudio.stopMusic();
                    refresh(); applyFocus();
                });
                sp.find('.st-sound').on('hover:enter click', function () { Store.sound = !Store.sound; Store.save(); SoundStudio.playSelect(); refresh(); applyFocus(); });
                sp.find('.st-reset').on('hover:enter click', function () {
                    Store.opened = []; Store.save(); SoundStudio.playSelect();
                    Lampa.Noty.show('Прогресс календаря сброшен');
                    refresh(); applyFocus();
                });
                mainEl.append(sp);
                return;
            }

            mainEl.append('<div class="ac5-panel"><h2>О проекте</h2><div class="ac5-panel-scroll">' +
                '<p class="ac5-text"><b>ADVENT CINEMA 2026</b> — новогодний адвент-календарь для медиацентра Lampa. Каждый день с 1 по 31 декабря открывает один праздничный фильм, мультфильм или сериал.</p>' +
                '<p class="ac5-text">Выберите подарок стрелками пульта, нажмите OK, посмотрите анимацию распаковки и сразу переходите к просмотру. Любимые фильмы можно добавить в «Избранное».</p>' +
                '<div class="ac5-author-note">Автор: ANDRPROD · Версия 6.0.0</div></div></div>');
        }

        function refresh() {
            stage.toggleClass('is-wide', Store.section !== 'calendar');
            updateMenu();
            renderMain();
            updateSide();
            updateFooter();
        }

        // ── Масштаб сцены 1920×1080 под любой экран ──
        function fit() {
            var w = app.width() || window.innerWidth;
            var h = app.height() || window.innerHeight;
            var s = Math.min(w / 1920, h / 1080);
            stage.css({ transform: 'scale(' + s + ')', left: Math.round((w - 1920 * s) / 2) + 'px', top: Math.round((h - 1080 * s) / 2) + 'px' });
            size.w = backCanvas.width = frontCanvas.width = w;
            size.h = backCanvas.height = frontCanvas.height = h;
            if (!snowStarted) { snowStarted = true; startSnow(backCanvas, frontCanvas, size); }
        }

        // ── Управление пультом ──
        function applyFocus() {
            var container = scroll.render();
            Lampa.Controller.collectionSet(container);
            var el = null;
            if (zone === 'menu') {
                el = app.find('.ac5-menu-btn')[menuIdx % MENU.length];
            } else if (zone === 'grid' && Store.section === 'calendar') {
                el = app.find('.ac5-box[data-day="' + Store.selectedDay + '"]')[0];
            } else if (zone === 'side' && Store.section === 'calendar') {
                el = sideBtn[0];
            } else if (zone === 'footer') {
                el = app.find('.ac5-mode-pill')[footerIdx % 2];
            } else {
                var pb = app.find('.p-sel');
                if (pb.length) {
                    panelIdx = Math.max(0, Math.min(panelIdx, pb.length - 1));
                    el = pb[panelIdx];
                } else {
                    zone = 'menu';
                    el = app.find('.ac5-menu-btn')[menuIdx % MENU.length];
                }
            }
            if (el) {
                Lampa.Controller.collectionFocus(el, container);
                if (zone === 'panel' && el.scrollIntoView) { try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
            }
        }

        function gridZone() { return Store.section === 'calendar' ? 'grid' : 'panel'; }

        function bindController() {
            Lampa.Controller.add('content', {
                toggle: function () { applyFocus(); },
                left: function () {
                    if (zone === 'menu') { Lampa.Controller.toggle('menu'); return; }
                    if (zone === 'grid') {
                        if ((Store.selectedDay - 1) % 8 === 0) zone = 'menu';
                        else { Store.selectedDay--; Store.save(); }
                    } else if (zone === 'side') zone = 'grid';
                    else if (zone === 'footer') { if (footerIdx > 0) footerIdx--; else zone = 'menu'; }
                    else if (zone === 'panel') { if (panelIdx > 0) panelIdx--; else zone = 'menu'; }
                    applyFocus();
                },
                right: function () {
                    if (zone === 'menu') zone = gridZone();
                    else if (zone === 'grid') {
                        if ((Store.selectedDay - 1) % 8 === 7 || Store.selectedDay === 31) zone = 'side';
                        else { Store.selectedDay++; Store.save(); }
                    } else if (zone === 'footer') {
                        if (footerIdx < 1) footerIdx++;
                        else if (Store.section === 'calendar') zone = 'side';
                    } else if (zone === 'panel') {
                        var n = app.find('.p-sel').length;
                        if (panelIdx < n - 1) panelIdx++;
                    }
                    applyFocus();
                },
                up: function () {
                    if (zone === 'menu') menuIdx = (menuIdx + MENU.length - 1) % MENU.length;
                    else if (zone === 'grid') { if (Store.selectedDay > 8) { Store.selectedDay -= 8; Store.save(); } }
                    else if (zone === 'footer') zone = gridZone();
                    else if (zone === 'panel') { if (panelIdx > 0) panelIdx--; }
                    applyFocus();
                },
                down: function () {
                    if (zone === 'menu') menuIdx = (menuIdx + 1) % MENU.length;
                    else if (zone === 'grid') {
                        if (Store.selectedDay + 8 <= 31) Store.selectedDay += 8;
                        else if (Store.selectedDay <= 24) Store.selectedDay = 31;
                        else zone = 'footer';
                        Store.save();
                    } else if (zone === 'side') { /* нижняя граница */ }
                    else if (zone === 'panel') {
                        var pn = app.find('.p-sel').length;
                        if (panelIdx < pn - 1) panelIdx++; else zone = 'footer';
                    }
                    applyFocus();
                },
                back: function () {
                    if (Store.section !== 'calendar') {
                        Store.section = 'calendar'; zone = 'grid'; menuIdx = 0;
                        refresh(); applyFocus();
                    } else {
                        SoundStudio.stopMusic();
                        Lampa.Activity.backward();
                    }
                }
            });
            Lampa.Controller.toggle('content');
        }

        var onResize = function () { if (stage) fit(); };

        this.create = function () {
            Store.load();
            injectCSS();
            buildShell();
            refresh();
            scroll.append(app);
            window.addEventListener('resize', onResize);
            setTimeout(fit, 0);
            setTimeout(fit, 250);
            clockTimer = setInterval(function () {
                var c = getClock();
                app.find('.ac5-clock-lbl').text(c.label);
                app.find('.ac5-clock-val').text(c.value);
                app.find('.ac5-date-val').text(c.date);
            }, 1000);
            return this.render();
        };

        this.render = function () { return scroll.render(); };

        this.start = function () {
            fit();
            bindController();
            if (Store.music) SoundStudio.startMusic();
        };

        this.pause = function () { SoundStudio.stopMusic(); };
        this.stop = function () { SoundStudio.stopMusic(); };

        this.destroy = function () {
            if (clockTimer) clearInterval(clockTimer);
            window.removeEventListener('resize', onResize);
            SoundStudio.stopMusic();
            scroll.destroy();
            app.remove();
        };
    }

    // ───────────────────────── ПУНКТ В МЕНЮ LAMPA ─────────────────────────
    function addLampaMenuEntry() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length || list.find('[data-action="' + PLUGIN_ID + '"]').length) return;

        var entry = $('<li class="menu__item selector" data-action="' + PLUGIN_ID + '">' +
            '<div class="menu__ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line>' +
            '<path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg></div>' +
            '<div class="menu__text">Advent 2026</div></li>');

        entry.on('hover:enter click', function () {
            Lampa.Activity.push({ url: '', title: 'ADVENT CINEMA 2026', component: PLUGIN_ID, page: 1 });
        });
        list.append(entry);
    }

    function bootstrap() {
        Lampa.Component.add(PLUGIN_ID, AdventCinemaComponent);
        addLampaMenuEntry();
        Lampa.Listener.follow('menu', function (e) {
            if (e.type === 'end') addLampaMenuEntry();
        });
    }

    if (window.appready) bootstrap();
    else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') bootstrap(); });
})();
