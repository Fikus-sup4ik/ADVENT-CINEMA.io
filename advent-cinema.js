(function () {
    'use strict';

    if (window.advent_cinema_2026_v4) return;
    window.advent_cinema_2026_v4 = true;

    var PLUGIN_ID = 'advent_cinema_2026';
    var STORAGE_KEY = 'advent_cinema_2026_v4_31days';

    // 31 уникальный фильм, мультфильм и праздничный выпуск (1 — 31 декабря, строго 1 день = 1 шедевр, без повторов)
    var CALENDAR_31 = [
        { day: 1,  tmdb_id: 771,    type: 'movie', title: 'Один дома', orig: 'Home Alone', year: 1990, rating: '8.3', genre: 'Новогодняя комедия', poster: '/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', desc: 'Восьмилетний Кевин случайно остаётся один в огромном чикагском доме на Рождество и превращает его в неприступную крепость для двух грабителей.' },
        { day: 2,  tmdb_id: 508965, type: 'movie', title: 'Клаус', orig: 'Klaus', year: 2019, rating: '8.2', genre: 'Мультфильм, Сказка', poster: '/q125RHUDgR4gjwh1QkfYuJLYkL.jpg', desc: 'Эгоистичный почтальон отправляется на крайний север и вместе с загадочным лесным мастером игрушек случайно создаёт легенду о Санта-Клаусе.' },
        { day: 3,  tmdb_id: 1581,   type: 'movie', title: 'Отпуск по обмену', orig: 'The Holiday', year: 2006, rating: '7.1', genre: 'Романтическая комедия', poster: '/6fbqG49badxtLpJGslEy5kvAH2vi.jpg', desc: 'Две женщины из Англии и Калифорнии меняются домами на рождественские каникулы и неожиданно находят настоящую любовь.' },
        { day: 4,  tmdb_id: 360920, type: 'movie', title: 'Гринч', orig: 'The Grinch', year: 2018, rating: '6.8', genre: 'Мультфильм, Семейный', poster: '/stAu0oFieXFopeQwHfKU24o2b0d.jpg', desc: 'Зелёный ворчун решает украсть Рождество у весёлых жителей Ктограда, но встречает девочку с самым добрым сердцем.' },
        { day: 5,  tmdb_id: 5255,   type: 'movie', title: 'Полярный экспресс', orig: 'The Polar Express', year: 2004, rating: '6.7', genre: 'Мультфильм, Фэнтези', poster: '/eOoCzH0MqeGr2taUZO4SwG416PF.jpg', desc: 'В канун Рождества мальчик, усомнившийся в чудесах, садится на волшебный поезд, мчащийся сквозь снега прямо на Северный полюс.' },
        { day: 6,  tmdb_id: 562,    type: 'movie', title: 'Крепкий орешек', orig: 'Die Hard', year: 1988, rating: '8.2', genre: 'Зимний экшн', poster: '/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg', desc: 'Полицейский Джон Макклейн прилетает в Лос-Анджелес на рождественскую вечеринку, но вынужден в одиночку спасать заложников в небоскрёбе.' },
        { day: 7,  tmdb_id: 10719,  type: 'movie', title: 'Эльф', orig: 'Elf', year: 2003, rating: '7.0', genre: 'Рождественская комедия', poster: '/oOleziEempUPu96jkGs0Pj6tKxj.jpg', desc: 'Бадди вырос на Северном полюсе среди эльфов Санты. Узнав правду о своём происхождении, он отправляется в Нью-Йорк дарить людям веру в чудо.' },
        { day: 8,  tmdb_id: 109445, type: 'movie', title: 'Холодное сердце', orig: 'Frozen', year: 2013, rating: '7.4', genre: 'Мультфильм, Мюзикл', poster: '/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg', desc: 'Принцесса Анна и снеговик Олаф отправляются в заснеженные горы, чтобы снять вечное зимнее заклятие с королевства Эренделл.' },
        { day: 9,  tmdb_id: 508,    type: 'movie', title: 'Реальная любовь', orig: 'Love Actually', year: 2003, rating: '7.6', genre: 'Новогодняя классика', poster: '/7QPeVsr9rcFU9Gl90yg0gWjpNmS.jpg', desc: 'Трогательный калейдоскоп из девяти переплетающихся историй любви в украшенном огнями предрождественском Лондоне.' },
        { day: 10, tmdb_id: 17979,  type: 'movie', title: 'Рождественская история', orig: 'A Christmas Carol', year: 2009, rating: '6.8', genre: 'Мультфильм, Фэнтези', poster: '/tVaE6230820611081523915.jpg', desc: 'Викторианская притча Чарльза Диккенса о скупом старом скряге Эбенезере Скрудже, которому за одну ночь предстоит переосмыслить всю свою жизнь.' },
        { day: 11, tmdb_id: 81188,  type: 'movie', title: 'Хранители снов', orig: 'Rise of the Guardians', year: 2012, rating: '7.3', genre: 'Мультфильм, Приключения', poster: '/s3kc00ekbvNMchkZR0QaHFCAZB4.jpg', desc: 'Северянин, Ледяной Джек, Пасхальный Кролик и Зубная Фея объединяют силы, чтобы защитить детские мечты от злого духа Кромешника.' },
        { day: 12, tmdb_id: 772,    type: 'movie', title: 'Один дома 2: Затерянный в Нью-Йорке', orig: 'Home Alone 2: Lost in New York', year: 1992, rating: '6.8', genre: 'Семейная комедия', poster: '/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg', desc: 'Кевин Маккаллистер по ошибке садится не на тот самолёт и оказывается один в праздничном Нью-Йорке с кредитной картой отца.' },
        { day: 13, tmdb_id: 51052,  type: 'movie', title: 'Секретная служба Санта-Клауса', orig: 'Arthur Christmas', year: 2011, rating: '7.1', genre: 'Мультфильм, Семейный', poster: '/y8e4201053151052.jpg', desc: 'Младший сын Санты отправляется в срочную высокотехнологичную миссию ради одного забытого подарка до рассвета.' },
        { day: 14, tmdb_id: 11881,  type: 'movie', title: 'Чудо на 34-й улице', orig: 'Miracle on 34th Street', year: 1994, rating: '6.6', genre: 'Рождественская сказка', poster: '/f11881.jpg', desc: 'Добрая сказка о том, как маленькая девочка и молодой адвокат доказывают в суде, что Санта-Клаус существует.' },
        { day: 15, tmdb_id: 671,    type: 'movie', title: 'Гарри Поттер и философский камень', orig: 'Harry Potter and the Philosopher\'s Stone', year: 2001, rating: '7.9', genre: 'Фэнтези, Приключения', poster: '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg', desc: 'Первое волшебное Рождество Гарри в заснеженном замке Хогвартс, свитер от миссис Уизли и тайны зеркала Еиналеж.' },
        { day: 16, tmdb_id: 88329,  type: 'tv',    title: 'Соколиный глаз', orig: 'Hawkeye', year: 2021, rating: '7.5', genre: 'Праздничный сериал', poster: '/pqzjCxPVc9TkVgGRWeAoMmyqkZV.jpg', desc: 'Предновогодние приключения Клинта Бартона и Кейт Бишоп в украшенном огнями заснеженном Нью-Йорке.' },
        { day: 17, tmdb_id: 5994,   type: 'movie', title: 'Семьянин', orig: 'The Family Man', year: 2000, rating: '6.8', genre: 'Фэнтези, Мелодрама', poster: '/5994.jpg', desc: 'Успешный финансист с Уолл-стрит просыпается в рождественское утро в альтернативной жизни обычного семьянина.' },
        { day: 18, tmdb_id: 411,    type: 'movie', title: 'Хроники Нарнии: Лев, колдунья и волшебный шкаф', orig: 'The Chronicles of Narnia', year: 2005, rating: '6.9', genre: 'Зимнее фэнтези', poster: '/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg', desc: 'Четверо детей попадают через платяной шкаф в сказочную Нарнию, где всегда зима и никогда не бывает Рождества.' },
        { day: 19, tmdb_id: 527435, type: 'movie', title: 'Рождественские хроники', orig: 'The Christmas Chronicles', year: 2018, rating: '7.0', genre: 'Семейные приключения', poster: '/527435.jpg', desc: 'Брат и сестра случайно разбивают волшебные сани Санты и помогают ему спасти главный праздник года.' },
        { day: 20, tmdb_id: 111837, type: 'tv',    title: 'Дэш и Лили', orig: 'Dash & Lily', year: 2020, rating: '7.5', genre: 'Новогодний сериал', poster: '/32234.jpg', desc: 'Романтический предновогодний квест по Нью-Йорку через красный блокнот, оставленный на полке книжного магазина.' },
        { day: 21, tmdb_id: 13631,  type: 'movie', title: 'Снеговик', orig: 'The Snowman', year: 1982, rating: '8.2', genre: 'Анимационная классика', poster: '/13631.jpg', desc: 'Волшебная рождественская короткометражка о мальчике и ожившем снеговике, улетающих в ночное зимнее небо.' },
        { day: 22, tmdb_id: 9479,   type: 'movie', title: 'Кошмар перед Рождеством', orig: 'The Nightmare Before Christmas', year: 1993, rating: '7.8', genre: 'Мультфильм, Мюзикл', poster: '/oQffRNjK8e19rF7xVYEN8ew0j7b.jpg', desc: 'Культовая музыкальная сказка Тима Бёртона о том, как Джек Скеллингтон открыл для себя праздник Рождества.' },
        { day: 23, tmdb_id: 162,    type: 'movie', title: 'Эдвард Руки-ножницы', orig: 'Edward Scissorhands', year: 1990, rating: '7.7', genre: 'Зимняя сказка', poster: '/1RFIbuW9Z3eN9USl2FjarHD2pZv.jpg', desc: 'Трогательная притча о необычном юноше в замке на холме, подарившем тихому городку первый настоящий снегопад.' },
        { day: 24, tmdb_id: 11395,  type: 'movie', title: 'Санта-Клаус', orig: 'The Santa Clause', year: 1994, rating: '6.5', genre: 'Семейная комедия', poster: '/11395.jpg', desc: 'Обычный продавец игрушек в сочельник случайно занимает место самого Санта-Клауса на Северном полюсе.' },
        { day: 25, tmdb_id: 9279,   type: 'movie', title: 'Подарок на Рождество', orig: 'Jingle All the Way', year: 1996, rating: '6.0', genre: 'Новогодняя комедия', poster: '/9279.jpg', desc: 'Безумная предпраздничная гонка отца по всему городу за последней дефицитной игрушкой Турбомена для сына.' },
        { day: 26, tmdb_id: 438695, type: 'movie', title: 'Мальчик по имени Рождество', orig: 'A Boy Called Christmas', year: 2021, rating: '6.8', genre: 'Рождественская сказка', poster: '/1sRejtiHOFvGG50.jpg', desc: 'Юный Николас отправляется на заснеженный север на поиски легендарной деревни эльфов Эльфхельм.' },
        { day: 27, tmdb_id: 9444,   type: 'movie', title: 'Анастасия', orig: 'Anastasia', year: 1997, rating: '7.6', genre: 'Мультфильм, Приключения', poster: '/9444.jpg', desc: 'Красивая зимняя анимационная история с незабываемой музыкой и атмосферой заснеженного Петербурга.' },
        { day: 28, tmdb_id: 460793, type: 'movie', title: 'Олаф и холодное приключение', orig: 'Olaf\'s Frozen Adventure', year: 2017, rating: '6.5', genre: 'Спецвыпуск, Мультфильм', poster: '/460793.jpg', desc: 'Обаятельный снеговик Олаф объезжает всё королевство, чтобы собрать лучшие праздничные традиции для Анны и Эльзы.' },
        { day: 29, tmdb_id: 13394,  type: 'movie', title: 'Шрек Мороз, Зелёный нос', orig: 'Shrek the Halls', year: 2007, rating: '6.4', genre: 'Спецвыпуск, Комедия', poster: '/13394.jpg', desc: 'Шрек пытается устроить идеальное семейное Рождество на болоте, но незваные гости вносят свои коррективы.' },
        { day: 30, tmdb_id: 5825,   type: 'movie', title: 'Рождественские каникулы', orig: 'National Lampoon\'s Christmas Vacation', year: 1989, rating: '7.5', genre: 'Новогодняя классика', poster: '/gL8ZDtAy8vO95aAnv1H5CR4CGMA.jpg', desc: 'Кларк Гризвольд мечтает зажечь 25 тысяч лампочек на крыше дома и провести образцовые зимние праздники.' },
        { day: 31, tmdb_id: 1585,   type: 'movie', title: 'Эта замечательная жизнь', orig: 'It\'s a Wonderful Life', year: 1946, rating: '8.6', genre: 'Главная новогодняя классика', poster: '/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg', desc: 'Главный праздничный шедевр мирового кино — волшебная история о том, как важен каждый человек в этом мире.' }
    ];

    // Деликатный звуковой движок (Web Audio API, тихая фоновая музыка 10-15% громкости)
    var SoundStudio = {
        ctx: null,
        musicLoop: null,
        playing: false,
        init: function () {
            if (!this.ctx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) this.ctx = new AudioCtx();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        },
        bell: function (freq, dur, vol, delay) {
            this.init();
            if (!this.ctx) return;
            var t = this.ctx.currentTime + (delay || 0);
            var osc = this.ctx.createOscillator();
            var overtone = this.ctx.createOscillator();
            var gain = this.ctx.createGain();
            osc.type = 'sine';
            overtone.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            overtone.frequency.setValueAtTime(freq * 2, t);
            var safeVol = Math.min(0.15, Math.max(0.005, vol || 0.03));
            gain.gain.setValueAtTime(safeVol, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(gain);
            overtone.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            overtone.start(t);
            osc.stop(t + dur);
            overtone.stop(t + dur);
        },
        playSelect: function () {
            if (!Store.sound) return;
            this.bell(1046.50, 0.14, 0.025, 0);
        },
        playLocked: function () {
            if (!Store.sound) return;
            this.bell(261.63, 0.18, 0.04, 0);
            this.bell(220.00, 0.28, 0.04, 0.12);
        },
        playUnbox: function () {
            if (!Store.sound) return;
            // Звон рождественских колокольчиков при открытии крышки
            var notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
            for (var i = 0; i < notes.length; i++) {
                this.bell(notes[i], 0.55, 0.055, i * 0.085);
            }
        },
        playMovieReveal: function () {
            if (!Store.sound) return;
            // Магический аккорд появления постера фильма
            this.bell(659.25, 0.9, 0.045, 0);
            this.bell(987.77, 1.0, 0.045, 0.08);
            this.bell(1318.51, 1.2, 0.05, 0.16);
        },
        startMusic: function () {
            var self = this;
            if (this.playing || !Store.music) return;
            this.init();
            this.playing = true;
            // Спокойная инструментальная музыкальная шкатулка (Silent Night / Jingle Bells мягко, ~12% громкости)
            var lullaby = [
                { f: 392.00, d: 0.45 }, { f: 440.00, d: 0.22 }, { f: 392.00, d: 0.45 }, { f: 329.63, d: 0.9 },
                { f: 392.00, d: 0.45 }, { f: 440.00, d: 0.22 }, { f: 392.00, d: 0.45 }, { f: 329.63, d: 0.9 },
                { f: 587.33, d: 0.65 }, { f: 587.33, d: 0.35 }, { f: 493.88, d: 0.9 },
                { f: 523.25, d: 0.65 }, { f: 523.25, d: 0.35 }, { f: 392.00, d: 0.9 },
                { f: 440.00, d: 0.65 }, { f: 440.00, d: 0.35 }, { f: 523.25, d: 0.45 }, { f: 493.88, d: 0.22 }, { f: 440.00, d: 0.45 },
                { f: 392.00, d: 0.45 }, { f: 440.00, d: 0.22 }, { f: 392.00, d: 0.45 }, { f: 329.63, d: 1.1 }
            ];
            var idx = 0;
            function tick() {
                if (!self.playing || !Store.music) {
                    self.playing = false;
                    return;
                }
                var n = lullaby[idx];
                self.bell(n.f, n.d * 1.4, 0.014, 0);
                idx = (idx + 1) % lullaby.length;
                self.musicLoop = setTimeout(tick, (n.d * 1000) + (idx === 0 ? 2200 : 120));
            }
            tick();
        },
        stopMusic: function () {
            this.playing = false;
            if (this.musicLoop) clearTimeout(this.musicLoop);
        }
    };

    // Хранилище настроек и прогресса
    var Store = {
        opened: [],
        favorites: [],
        selectedDay: 1,
        section: 'calendar', // calendar | favorites | settings | about
        testMode: false,     // false = Праздничный режим, true = Тестовый режим
        snowLevel: 2,        // 0 = выкл, 1 = лёгкий, 2 = средний, 3 = метель
        music: false,
        sound: true,
        load: function () {
            try {
                var raw = Lampa.Storage.get(STORAGE_KEY, '');
                if (raw) {
                    var d = typeof raw === 'string' ? JSON.parse(raw) : raw;
                    if (Array.isArray(d.opened)) this.opened = d.opened;
                    if (Array.isArray(d.favorites)) this.favorites = d.favorites;
                    if (typeof d.selectedDay === 'number' && d.selectedDay >= 1 && d.selectedDay <= 31) this.selectedDay = d.selectedDay;
                    if (typeof d.testMode === 'boolean') this.testMode = d.testMode;
                    if (typeof d.snowLevel === 'number') this.snowLevel = d.snowLevel;
                    if (typeof d.music === 'boolean') this.music = d.music;
                    if (typeof d.sound === 'boolean') this.sound = d.sound;
                }
            } catch (e) {}
        },
        save: function () {
            try {
                Lampa.Storage.set(STORAGE_KEY, JSON.stringify({
                    opened: this.opened,
                    favorites: this.favorites,
                    selectedDay: this.selectedDay,
                    testMode: this.testMode,
                    snowLevel: this.snowLevel,
                    music: this.music,
                    sound: this.sound
                }));
            } catch (e) {}
        },
        isAvailable: function (day) {
            if (this.testMode) return true;
            var now = new Date();
            var m = now.getMonth(); // 11 = Декабрь
            var d = now.getDate();
            if (m === 11) return d >= day;
            if (m === 0) return true; // После 31 декабря доступны все 31
            return false;
        },
        isOpened: function (day) {
            return this.opened.indexOf(day) !== -1;
        },
        setOpened: function (day) {
            if (this.opened.indexOf(day) === -1) {
                this.opened.push(day);
                this.save();
            }
        },
        toggleFav: function (item) {
            var idx = -1;
            for (var i = 0; i < this.favorites.length; i++) {
                if (this.favorites[i].day === item.day) { idx = i; break; }
            }
            if (idx === -1) this.favorites.push(item);
            else this.favorites.splice(idx, 1);
            this.save();
            return idx === -1;
        },
        isFav: function (day) {
            for (var i = 0; i < this.favorites.length; i++) {
                if (this.favorites[i].day === day) return true;
            }
            return false;
        }
    };

    // Кинематографический зимний фон (сказочный заснеженный город, тёплые окна, ели, северное сияние)
    function renderWinterSceneSVG() {
        return '<svg class="ac4-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
                '<linearGradient id="ac4Sky" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#020714"/>' +
                    '<stop offset="45%" stop-color="#081b38"/>' +
                    '<stop offset="100%" stop-color="#112f59"/>' +
                '</linearGradient>' +
                '<radialGradient id="ac4Aurora" cx="52%" cy="18%" r="58%">' +
                    '<stop offset="0%" stop-color="#14f195" stop-opacity="0.28"/>' +
                    '<stop offset="48%" stop-color="#00bbf9" stop-opacity="0.14"/>' +
                    '<stop offset="100%" stop-color="#081b38" stop-opacity="0"/>' +
                '</radialGradient>' +
                '<radialGradient id="ac4WarmGlow" cx="50%" cy="50%" r="50%">' +
                    '<stop offset="0%" stop-color="#ffcf56" stop-opacity="0.9"/>' +
                    '<stop offset="100%" stop-color="#ff8800" stop-opacity="0"/>' +
                '</radialGradient>' +
                '<linearGradient id="ac4SnowGround" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#cbe2fa"/>' +
                    '<stop offset="55%" stop-color="#87b0dc"/>' +
                    '<stop offset="100%" stop-color="#486e9c"/>' +
                '</linearGradient>' +
            '</defs>' +
            '<rect width="1920" height="1080" fill="url(#ac4Sky)"/>' +
            '<ellipse class="ac4-aurora" cx="960" cy="170" rx="920" ry="260" fill="url(#ac4Aurora)"/>' +
            // Далёкие заснеженные горы
            '<path d="M0 650 L280 430 L560 630 L900 400 L1240 620 L1600 420 L1920 640 L1920 1080 L0 1080 Z" fill="#0b2242" opacity="0.8"/>' +
            '<path d="M0 780 Q480 680 960 790 T1920 755 L1920 1080 L0 1080 Z" fill="url(#ac4SnowGround)" opacity="0.45"/>' +
            // Сказочный заснеженный городок (домики с тёплыми окнами)
            '<g transform="translate(260, 445)">' +
                '<ellipse cx="95" cy="95" rx="135" ry="90" fill="url(#ac4WarmGlow)" opacity="0.32"/>' +
                '<rect x="135" y="-12" width="18" height="38" fill="#291712"/>' +
                '<polygon points="20,45 95,-5 170,45 170,125 20,125" fill="#261510"/>' +
                '<path d="M8,50 L95,-12 L182,50 L172,62 L95,7 L18,62 Z" fill="#eef6ff"/>' +
                '<rect x="52" y="56" width="30" height="30" rx="3" fill="#ffb703" class="ac4-win"/>' +
                '<rect x="106" y="56" width="30" height="30" rx="3" fill="#ff9f1c" class="ac4-win"/>' +
            '</g>' +
            '<g transform="translate(1420, 495) scale(0.9)">' +
                '<ellipse cx="110" cy="90" rx="140" ry="85" fill="url(#ac4WarmGlow)" opacity="0.28"/>' +
                '<polygon points="15,50 85,5 155,50 155,120 15,120" fill="#22130f"/>' +
                '<path d="M5,53 L85,-2 L165,53 L157,63 L85,10 L13,63 Z" fill="#e6f2ff"/>' +
                '<rect x="48" y="60" width="26" height="26" rx="2" fill="#ffb703" class="ac4-win"/>' +
                '<rect x="92" y="60" width="26" height="26" rx="2" fill="#ffb703" class="ac4-win"/>' +
                '<polygon points="145,65 200,25 255,65 255,125 145,125" fill="#1d110e"/>' +
                '<path d="M137,68 L200,19 L263,68 L256,77 L200,30 L144,77 Z" fill="#eef6ff"/>' +
                '<rect x="184" y="74" width="28" height="28" rx="2" fill="#ff9f1c" class="ac4-win"/>' +
            '</g>' +
            // Заснеженные ели
            '<g fill="#071830">' +
                '<polygon points="60,810 115,550 170,810"/>' +
                '<polygon points="145,830 215,510 285,830"/>' +
                '<polygon points="1650,815 1715,525 1780,815"/>' +
                '<polygon points="1755,835 1830,490 1905,835"/>' +
            '</g>' +
            // Сугробы переднего плана
            '<path d="M0 955 Q480 915 960 960 T1920 940 L1920 1080 L0 1080 Z" fill="#d9ebfc"/>' +
            '<path d="M0 995 Q540 970 1100 1005 T1920 985 L1920 1080 L0 1080 Z" fill="#f0f7ff"/>' +
            // Старинный фонарь слева
            '<g transform="translate(145, 765)">' +
                '<ellipse cx="55" cy="145" rx="95" ry="95" fill="url(#ac4WarmGlow)" opacity="0.6"/>' +
                '<rect x="49" y="205" width="12" height="75" fill="#18202e"/>' +
                '<polygon points="22,95 55,68 88,95" fill="#18202e"/>' +
                '<path d="M20,95 Q55,64 90,95 Z" fill="#ffffff"/>' +
                '<polygon points="28,95 82,95 74,195 36,195" fill="#ffb703" opacity="0.88"/>' +
                '<ellipse cx="55" cy="148" rx="14" ry="24" fill="#fff9db"/>' +
                '<rect x="32" y="195" width="46" height="10" rx="3" fill="#18202e"/>' +
            '</g>' +
        '</svg>';
    }

    // Фирменный логотип ANDRPROD с инеем, объёмом, свечением и новогодней шапочкой
    function renderAndrprodBrandSVG() {
        return '<div class="ac4-brand-wrap">' +
            '<svg class="ac4-brand-svg" viewBox="0 0 640 128" xmlns="http://www.w3.org/2000/svg">' +
                '<defs>' +
                    '<linearGradient id="ac4MetalIce" x1="0" y1="0" x2="0" y2="1">' +
                        '<stop offset="0%" stop-color="#ffffff"/>' +
                        '<stop offset="38%" stop-color="#d4ecff"/>' +
                        '<stop offset="72%" stop-color="#68a8e8"/>' +
                        '<stop offset="100%" stop-color="#275b99"/>' +
                    '</linearGradient>' +
                    '<linearGradient id="ac4SnowCap" x1="0" y1="0" x2="0" y2="1">' +
                        '<stop offset="0%" stop-color="#ffffff"/>' +
                        '<stop offset="100%" stop-color="#cfe6ff"/>' +
                    '</linearGradient>' +
                    '<linearGradient id="ac4SantaCap" x1="0" y1="0" x2="1" y2="1">' +
                        '<stop offset="0%" stop-color="#ff3b4e"/>' +
                        '<stop offset="65%" stop-color="#c41225"/>' +
                        '<stop offset="100%" stop-color="#780612"/>' +
                    '</linearGradient>' +
                    '<filter id="ac4LogoGlow" x="-15%" y="-15%" width="130%" height="130%">' +
                        '<feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0b2242" flood-opacity="0.95"/>' +
                        '<feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#9ad0ff" flood-opacity="0.55"/>' +
                    '</filter>' +
                '</defs>' +
                // Объёмная подложка букв (3D экструзия)
                '<text x="305" y="96" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="76" letter-spacing="4" fill="#13335c">ANDRPROD</text>' +
                // Основные ледяные буквы ANDRPROD
                '<text x="305" y="91" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="76" letter-spacing="4" fill="url(#ac4MetalIce)" stroke="#ffffff" stroke-width="1.5" filter="url(#ac4LogoGlow)">ANDRPROD</text>' +
                // Иней и снежные шапочки на верхних гранях букв
                '<path d="M74 36 Q95 28 118 36 Q135 30 156 36 Q178 28 205 36 Q230 29 258 36 Q285 28 315 36 Q345 29 375 36 Q405 28 435 36 Q465 30 492 36 Q470 43 440 40 Q410 44 380 40 Q345 45 315 40 Q280 44 250 40 Q215 45 180 40 Q140 44 105 40 Q88 43 74 36 Z" fill="url(#ac4SnowCap)" opacity="0.92"/>' +
                // Маленькие сосульки и звёздочки инея
                '<polygon points="122,40 126,53 130,40" fill="#e6f4ff" opacity="0.9"/>' +
                '<polygon points="248,40 251,51 254,40" fill="#e6f4ff" opacity="0.9"/>' +
                '<polygon points="376,40 380,54 384,40" fill="#e6f4ff" opacity="0.9"/>' +
                '<circle cx="96" cy="24" r="2.5" fill="#ffffff"/>' +
                '<circle cx="310" cy="20" r="3" fill="#ffe484"/>' +
                // Праздничная шапочка Санты на правой букве D
                '<g transform="translate(476, 4) rotate(10)">' +
                    '<path d="M12 46 C20 10, 62 0, 90 26 C100 35, 100 48, 96 56 C88 46, 80 37, 67 37 C45 37, 25 44, 12 46 Z" fill="url(#ac4SantaCap)"/>' +
                    '<path d="M5 44 Q32 35 66 43 Q72 50 66 56 Q32 50 5 56 Q-1 50 5 44 Z" fill="#ffffff"/>' +
                    '<circle cx="96" cy="57" r="11" fill="#ffffff"/>' +
                '</g>' +
            '</svg>' +
        '</div>';
    }

    // Объёмный золотой бант подарка
    function renderGiftBowSVG() {
        return '<svg class="ac4-gift-bow" viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
                '<linearGradient id="ac4BowGrad" x1="0" y1="0" x2="1" y2="1">' +
                    '<stop offset="0%" stop-color="#fff3b0"/>' +
                    '<stop offset="45%" stop-color="#f7b733"/>' +
                    '<stop offset="100%" stop-color="#b57107"/>' +
                '</linearGradient>' +
            '</defs>' +
            '<path d="M48 26 C22 2, 6 18, 21 29 C31 35, 44 30, 48 26 Z" fill="url(#ac4BowGrad)" stroke="#7a4700" stroke-width="1"/>' +
            '<path d="M52 26 C78 2, 94 18, 79 29 C69 35, 56 30, 52 26 Z" fill="url(#ac4BowGrad)" stroke="#7a4700" stroke-width="1"/>' +
            '<rect x="44" y="20" width="12" height="13" rx="4" fill="#ffd166" stroke="#7a4700" stroke-width="1"/>' +
        '</svg>';
    }

    // Стили всего приложения
    function injectCSS() {
        if (document.getElementById('ac4-styles')) return;
        var css = '\
        .ac4-app { position: relative; width: 100%; min-height: 100vh; overflow: hidden; color: #fff; font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; user-select: none; }\
        .ac4-bg-svg { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }\
        .ac4-snow-canvas { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; }\
        @keyframes ac4AuroraMove { 0%, 100% { transform: translateX(-3%) scaleY(1); opacity: 0.85; } 50% { transform: translateX(3%) scaleY(1.12); opacity: 1; } }\
        .ac4-aurora { animation: ac4AuroraMove 12s ease-in-out infinite; }\
        @keyframes ac4WinPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }\
        .ac4-win { animation: ac4WinPulse 3.6s ease-in-out infinite; }\
        \
        /* Верхняя гирлянда */\
        .ac4-garland { position: fixed; top: -4px; left: 0; right: 0; height: 32px; z-index: 3; pointer-events: none; display: flex; justify-content: space-around; padding: 0 24px; }\
        .ac4-bulb { width: 10px; height: 14px; border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%; animation: ac4Bulb 2.4s infinite alternate; }\
        .ac4-bulb:nth-child(odd) { background: #ffd166; box-shadow: 0 2px 14px 4px rgba(255, 209, 102, 0.85); margin-top: 7px; }\
        .ac4-bulb:nth-child(even) { background: #ff9f1c; box-shadow: 0 2px 14px 4px rgba(255, 159, 28, 0.85); margin-top: 14px; animation-delay: 1.1s; }\
        @keyframes ac4Bulb { 0% { opacity: 0.55; transform: scale(0.92); } 100% { opacity: 1; transform: scale(1.14); } }\
        \
        /* Основной слой */\
        .ac4-layout { position: relative; z-index: 4; display: flex; flex-direction: column; justify-content: space-between; min-height: 100vh; padding: 14px 34px 18px; box-sizing: border-box; }\
        \
        /* Шапка */\
        .ac4-header { display: grid; grid-template-columns: 230px 1fr 330px; align-items: center; gap: 16px; margin-bottom: 6px; }\
        .ac4-left-emblem { display: flex; align-items: center; gap: 12px; padding-left: 8px; }\
        .ac4-left-emblem svg { width: 38px; height: 38px; filter: drop-shadow(0 0 10px rgba(190,230,255,0.85)); }\
        .ac4-left-emblem div { font-size: 14px; font-weight: 800; letter-spacing: 1.5px; line-height: 1.15; color: #f0f7ff; text-shadow: 0 2px 8px rgba(0,0,0,0.85); }\
        \
        .ac4-center-brand { display: flex; flex-direction: column; align-items: center; text-align: center; }\
        .ac4-brand-wrap { height: 74px; display: flex; align-items: center; justify-content: center; }\
        .ac4-brand-svg { height: 84px; width: auto; overflow: visible; }\
        .ac4-subtitle-gold { font-size: 21px; font-weight: 900; letter-spacing: 2.2px; background: linear-gradient(180deg, #fff6c7 0%, #ffd166 50%, #d48c17 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.9)); }\
        \
        /* Капсула таймера справа */\
        .ac4-timer-box { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 11px 18px; border-radius: 18px; background: rgba(10, 22, 44, 0.76); border: 1px solid rgba(185, 220, 255, 0.3); backdrop-filter: blur(10px); box-shadow: 0 10px 26px rgba(0,0,0,0.55); }\
        .ac4-timer-box::before { content: ""; position: absolute; top: -6px; left: 12px; right: 12px; height: 11px; background: linear-gradient(180deg, #ffffff 55%, #cce3fa 100%); border-radius: 12px; }\
        .ac4-timer-col { display: flex; align-items: center; gap: 9px; }\
        .ac4-timer-sep { width: 1px; height: 32px; background: rgba(255,255,255,0.16); }\
        .ac4-t-lbl { font-size: 11px; color: #b8d0eb; }\
        .ac4-t-gold { font-size: 19px; font-weight: 800; color: #ffd166; letter-spacing: 0.8px; }\
        .ac4-t-white { font-size: 15px; font-weight: 700; color: #ffffff; }\
        \
        /* Рабочая зона: Слева меню (4 пункта) | Справа 31 подарок или выбранный раздел */\
        .ac4-body { display: grid; grid-template-columns: 230px 1fr; gap: 24px; align-items: stretch; flex: 1; margin: 6px 0 12px; }\
        \
        /* Боковое меню (ровно 4 пункта) */\
        .ac4-menu { display: flex; flex-direction: column; justify-content: space-between; padding: 18px 14px; border-radius: 22px; background: rgba(11, 24, 48, 0.72); border: 1px solid rgba(185, 220, 255, 0.24); backdrop-filter: blur(12px); box-shadow: 0 14px 34px rgba(0,0,0,0.5); }\
        .ac4-menu-items { display: flex; flex-direction: column; gap: 10px; }\
        .ac4-menu-btn { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 14px; color: #dbeafe; font-size: 16px; font-weight: 700; cursor: pointer; border: 1.5px solid transparent; transition: all 0.2s ease; }\
        .ac4-menu-btn.is-current { background: rgba(255, 209, 102, 0.14); border-color: rgba(255, 209, 102, 0.55); color: #ffffff; }\
        .ac4-menu-btn.focus, .ac4-menu-btn:hover { background: linear-gradient(90deg, rgba(255,209,102,0.32), rgba(255,170,40,0.14)); border-color: #ffd166; color: #ffffff; box-shadow: 0 0 20px rgba(255,209,102,0.5); transform: translateX(4px); }\
        \
        .ac4-menu-hint { padding: 12px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); font-size: 12px; color: #cbd5e1; line-height: 1.45; }\
        .ac4-menu-hint b { color: #ffd166; }\
        \
        /* Симметричная сетка на 31 подарок (8 колонок x 4 ряда, последний ряд центрирован) */\
        .ac4-calendar-area { display: flex; flex-direction: column; justify-content: center; }\
        .ac4-grid-31 { display: grid; grid-template-columns: repeat(8, 1fr); gap: 16px 14px; align-items: center; justify-items: center; padding: 8px 6px; }\
        \
        /* Объёмная 3D подарочная коробка */\
        .ac4-box { position: relative; width: 100%; max-width: 132px; height: 102px; border-radius: 12px; background: linear-gradient(155deg, #db1f37 0%, #9c0c1f 62%, #660511 100%); box-shadow: 0 10px 20px rgba(0,0,0,0.62), inset 0 2px 6px rgba(255,150,160,0.35); cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; transition: transform 0.22s ease, box-shadow 0.22s ease; }\
        .ac4-box-lid { position: absolute; top: -4px; left: -4px; right: -4px; height: 21px; border-radius: 8px; background: linear-gradient(180deg, #eb263e 0%, #a80d22 100%); box-shadow: 0 4px 8px rgba(0,0,0,0.45); z-index: 2; }\
        .ac4-box-snow { position: absolute; top: -7px; left: -2px; right: -2px; height: 10px; background: linear-gradient(180deg, #ffffff 60%, #d4e8ff 100%); border-radius: 10px 10px 5px 5px; z-index: 3; }\
        .ac4-box-ribbon { position: absolute; top: -4px; bottom: 0; left: 50%; width: 15px; transform: translateX(-50%); background: linear-gradient(90deg, #b57b0c 0%, #ffd56b 45%, #fff0b3 55%, #c78810 100%); z-index: 2; }\
        .ac4-gift-bow { position: absolute; top: -23px; left: 50%; transform: translateX(-50%); width: 62px; height: 25px; z-index: 4; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.5)); pointer-events: none; }\
        .ac4-box-day { position: relative; z-index: 5; margin-top: 8px; font-size: 27px; font-weight: 900; color: #fff8e7; text-shadow: 0 2px 6px rgba(55, 5, 10, 0.95); line-height: 1; }\
        .ac4-box-status { position: relative; z-index: 5; margin-top: 4px; font-size: 11px; font-weight: 700; color: #ffe8a3; text-shadow: 0 1px 4px rgba(0,0,0,0.9); }\
        .ac4-box-check { position: absolute; bottom: 6px; right: 6px; z-index: 6; width: 20px; height: 20px; border-radius: 50%; background: rgba(16, 185, 129, 0.9); border: 1.5px solid #ffffff; color: #fff; font-size: 12px; font-weight: 900; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,0.6); }\
        \
        /* Состояния подарка: закрытый, доступный, открытый, выбранный */\
        .ac4-box.st-locked { filter: brightness(0.84); }\
        .ac4-box.st-avail { box-shadow: 0 10px 22px rgba(0,0,0,0.65), 0 0 14px rgba(255, 209, 102, 0.35); }\
        .ac4-box.st-opened { background: linear-gradient(155deg, #c92a2a 0%, #8a1919 52%, #b5691d 100%); }\
        .ac4-box.focus, .ac4-box:hover { transform: scale(1.1) translateY(-3px); box-shadow: 0 0 30px 7px rgba(255, 209, 102, 0.92), 0 14px 26px rgba(0,0,0,0.75); z-index: 12; }\
        .ac4-box.focus::after { content: ""; position: absolute; inset: -3px; border-radius: 14px; border: 2px solid #fff0a8; pointer-events: none; z-index: 8; }\
        \
        /* Нижняя панель прогресса и 2 режимов */\
        .ac4-footer { display: flex; align-items: center; justify-content: space-between; gap: 22px; padding: 10px 22px; border-radius: 18px; background: rgba(10, 22, 44, 0.78); border: 1px solid rgba(185, 220, 255, 0.26); backdrop-filter: blur(10px); margin-left: 254px; }\
        .ac4-prog-wrap { display: flex; align-items: center; gap: 14px; flex: 1; }\
        .ac4-prog-col { display: flex; flex-direction: column; gap: 5px; flex: 1; }\
        .ac4-prog-txt { font-size: 13px; color: #e2e8f0; }\
        .ac4-prog-txt b { color: #ffd166; }\
        .ac4-prog-bar { width: 100%; height: 9px; border-radius: 10px; background: rgba(255,255,255,0.12); overflow: hidden; border: 1px solid rgba(255,255,255,0.15); }\
        .ac4-prog-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #f59e0b, #ffd166); box-shadow: 0 0 12px rgba(255,209,102,0.85); transition: width 0.4s ease; }\
        .ac4-modes { display: flex; align-items: center; gap: 10px; }\
        .ac4-mode-pill { padding: 9px 16px; border-radius: 12px; background: rgba(255,255,255,0.07); border: 1.5px solid rgba(255,255,255,0.2); color: #cbd5e1; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; }\
        .ac4-mode-pill.on-test { background: rgba(255, 209, 102, 0.24); border-color: #ffd166; color: #fff; box-shadow: 0 0 14px rgba(255,209,102,0.4); }\
        .ac4-mode-pill.on-holiday { background: rgba(16, 185, 129, 0.22); border-color: #34d399; color: #fff; box-shadow: 0 0 14px rgba(52,211,153,0.4); }\
        .ac4-mode-pill.focus, .ac4-mode-pill:hover { transform: scale(1.05); border-color: #ffd166; background: rgba(255,209,102,0.34); color: #fff; }\
        \
        /* МНОГОСТУПЕНЧАТАЯ АНИМАЦИЯ РАСПАКОВКИ ПОДАРКА (10 шагов) */\
        .ac4-unbox-overlay { position: fixed; inset: 0; background: rgba(3, 8, 22, 0.9); backdrop-filter: blur(10px); z-index: 9999; display: flex; align-items: center; justify-content: center; overflow: hidden; }\
        .ac4-unbox-stage { position: relative; width: 340px; height: 340px; display: flex; align-items: center; justify-content: center; }\
        .ac4-unbox-aura { position: absolute; width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, rgba(255,220,110,0.95) 0%, rgba(255,165,30,0.4) 45%, rgba(255,165,30,0) 75%); opacity: 0; transform: scale(0.4); transition: all 0.7s ease; }\
        .ac4-unbox-aura.active { opacity: 1; transform: scale(2.1); }\
        .ac4-unbox-box { position: relative; width: 190px; height: 165px; border-radius: 18px; background: linear-gradient(155deg, #e6223a 0%, #9b0b1e 70%, #630410 100%); box-shadow: 0 20px 50px rgba(0,0,0,0.85); transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }\
        .ac4-unbox-box::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 26px; transform: translateX(-50%); background: linear-gradient(90deg, #b57b0c, #ffd56b, #fff0b3, #c78810); }\
        .ac4-unbox-lid { position: absolute; top: -18px; left: -10px; right: -10px; height: 38px; border-radius: 12px; background: linear-gradient(180deg, #ff2e48, #b00e23); box-shadow: 0 8px 18px rgba(0,0,0,0.6); transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease; z-index: 4; }\
        .ac4-unbox-lid::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 26px; transform: translateX(-50%); background: linear-gradient(90deg, #b57b0c, #ffd56b, #fff0b3, #c78810); }\
        .ac4-unbox-bow { position: absolute; top: -44px; left: 50%; transform: translateX(-50%); width: 110px; height: 44px; transition: transform 0.35s ease; z-index: 5; }\
        @keyframes ac4Wobble { 0%, 100% { transform: scale(1.18) rotate(0deg); } 20% { transform: scale(1.22) rotate(-5deg); } 40% { transform: scale(1.22) rotate(5deg); } 60% { transform: scale(1.24) rotate(-4deg); } 80% { transform: scale(1.24) rotate(4deg); } }\
        @keyframes ac4BowDance { 0%, 100% { transform: translateX(-50%) scale(1); } 50% { transform: translateX(-50%) scale(1.22) rotate(8deg); } }\
        .ac4-unbox-box.step-grow { transform: scale(1.18); }\
        .ac4-unbox-box.step-wobble { animation: ac4Wobble 0.65s ease-in-out; transform: scale(1.22); }\
        .ac4-unbox-bow.step-dance { animation: ac4BowDance 0.45s ease-in-out infinite; }\
        .ac4-unbox-lid.step-open { transform: translateY(-135px) rotate(-18deg) scale(1.05); opacity: 0; }\
        .ac4-spark { position: absolute; width: 10px; height: 10px; border-radius: 50%; pointer-events: none; z-index: 10; transition: transform 0.95s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.95s ease; }\
        \
        /* КИНЕМАТОГРАФИЧЕСКАЯ СТРАНИЦА ОТКРЫТОГО ФИЛЬМА */\
        .ac4-reveal-card { position: relative; width: 100%; max-width: 880px; border-radius: 26px; padding: 30px 34px; background: linear-gradient(155deg, rgba(16, 34, 66, 0.96) 0%, rgba(8, 17, 36, 0.98) 100%); border: 2px solid #ffd166; box-shadow: 0 24px 70px rgba(0,0,0,0.9), 0 0 40px rgba(255,209,102,0.28); display: grid; grid-template-columns: 250px 1fr; gap: 30px; align-items: center; opacity: 0; transform: scale(0.9) translateY(18px); transition: all 0.55s cubic-bezier(0.22, 1, 0.36, 1); }\
        .ac4-reveal-card.visible { opacity: 1; transform: scale(1) translateY(0); }\
        .ac4-reveal-poster { width: 250px; height: 370px; border-radius: 18px; background-size: cover; background-position: center; background-color: #0b162c; border: 2px solid rgba(255, 225, 140, 0.7); box-shadow: 0 16px 38px rgba(0,0,0,0.85); }\
        .ac4-reveal-badge { display: inline-block; padding: 5px 14px; border-radius: 20px; background: rgba(255,209,102,0.16); border: 1px solid rgba(255,209,102,0.5); color: #ffd166; font-size: 13px; font-weight: 800; letter-spacing: 1px; margin-bottom: 10px; }\
        .ac4-reveal-title { font-size: 32px; font-weight: 900; color: #ffffff; line-height: 1.15; margin: 0 0 10px; }\
        .ac4-reveal-meta { font-size: 15px; color: #ffd166; font-weight: 700; margin-bottom: 14px; }\
        .ac4-reveal-desc { font-size: 15px; color: #dbeafe; line-height: 1.55; margin-bottom: 24px; }\
        .ac4-reveal-actions { display: flex; flex-wrap: wrap; gap: 12px; }\
        .ac4-r-btn { padding: 13px 22px; border-radius: 14px; background: rgba(255,255,255,0.1); border: 1.5px solid rgba(255,255,255,0.25); color: #fff; font-size: 15px; font-weight: 800; cursor: pointer; transition: all 0.2s ease; }\
        .ac4-r-btn.primary { background: linear-gradient(180deg, #f6c453 0%, #c98a1e 100%); border-color: #fff2b2; text-shadow: 0 1px 3px rgba(60,35,0,0.8); }\
        .ac4-r-btn.focus, .ac4-r-btn:hover { transform: scale(1.06); border-color: #ffd166; box-shadow: 0 0 22px rgba(255,209,102,0.85); }\
        \
        /* Внутренние разделы: Избранное, Настройки, О проекте */\
        .ac4-panel { padding: 22px 26px; border-radius: 22px; background: rgba(11, 24, 48, 0.78); border: 1px solid rgba(185, 220, 255, 0.26); backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: 14px; overflow-y: auto; max-height: 560px; }\
        .ac4-panel h2 { margin: 0 0 6px; font-size: 24px; color: #ffd166; }\
        .ac4-fav-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }\
        .ac4-fav-item { display: flex; gap: 12px; padding: 12px; border-radius: 16px; background: rgba(20, 38, 72, 0.85); border: 1px solid rgba(255,255,255,0.16); }\
        .ac4-fav-thumb { width: 76px; height: 112px; border-radius: 10px; background-size: cover; background-position: center; flex-shrink: 0; }\
        .ac4-set-line { display: flex; justify-content: space-between; align-items: center; padding: 13px 18px; border-radius: 14px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); }\
        ';
        var st = document.createElement('style');
        st.id = 'ac4-styles';
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    // Непрерывный многослойный снегопад (мелкие и крупные снежинки, глубина, настраиваемая интенсивность)
    function startSnowEngine(canvas) {
        var ctx = canvas.getContext('2d');
        var w = canvas.width = window.innerWidth;
        var h = canvas.height = window.innerHeight;
        var maxFlakes = 180;
        var flakes = [];

        for (var i = 0; i < maxFlakes; i++) {
            var depth = Math.random(); // 0 = далеко (мелкие, медленные), 1 = близко (крупные, заметные на ТВ)
            flakes.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 1.4 + depth * 3.4,
                vy: 0.45 + depth * 1.45,
                vx: (Math.random() - 0.5) * 0.6,
                alpha: 0.35 + depth * 0.55,
                phase: Math.random() * Math.PI * 2
            });
        }

        var rafId;
        function renderLoop() {
            if (!document.body.contains(canvas)) {
                cancelAnimationFrame(rafId);
                return;
            }
            ctx.clearRect(0, 0, w, h);

            var activeCount = Store.snowLevel === 0 ? 0 : (Store.snowLevel === 1 ? 55 : (Store.snowLevel === 2 ? 115 : 180));
            if (activeCount > 0) {
                for (var i = 0; i < activeCount; i++) {
                    var f = flakes[i];
                    ctx.beginPath();
                    ctx.fillStyle = 'rgba(255, 255, 255, ' + f.alpha + ')';
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fill();

                    f.phase += 0.015;
                    f.y += f.vy * (Store.snowLevel === 3 ? 1.3 : 1);
                    f.x += f.vx + Math.sin(f.phase) * 0.45;

                    if (f.y > h + 8) {
                        f.y = -8;
                        f.x = Math.random() * w;
                    }
                    if (f.x > w + 8) f.x = -8;
                    if (f.x < -8) f.x = w + 8;
                }
            }
            rafId = requestAnimationFrame(renderLoop);
        }
        renderLoop();
    }

    // Таймер обратного отсчёта и сегодняшняя дата
    function getClockInfo() {
        var now = new Date();
        var nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        var diff = Math.max(0, nextMidnight - now);
        var hh = Math.floor(diff / 3600000);
        var mm = Math.floor((diff % 3600000) / 60000);
        var ss = Math.floor((diff % 60000) / 1000);
        var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
        var months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        return {
            timer: pad(hh) + ':' + pad(mm) + ':' + pad(ss),
            date: now.getDate() + ' ' + months[now.getMonth()]
        };
    }

    // Главный компонент Lampa
    function Advent31Component() {
        var scroll = new Lampa.Scroll({ mask: false, over: false });
        var app = $('<div class="ac4-app"></div>');
        var canvas = document.createElement('canvas');
        canvas.className = 'ac4-snow-canvas';
        var clockTimer = null;

        var zone = 'grid'; // menu | grid | footer | panel
        var menuIdx = 0;
        var footerIdx = 1;
        var panelIdx = 0;

        var posterBase = (Lampa.TMDB && Lampa.TMDB.image) ? Lampa.TMDB.image('t/p/w500') : 'https://image.tmdb.org/t/p/w500';

        function getDayItem(day) {
            for (var i = 0; i < CALENDAR_31.length; i++) {
                if (CALENDAR_31[i].day === day) return CALENDAR_31[i];
            }
            return CALENDAR_31[0];
        }

        // Открытие штатной карточки фильма/сериала в Lampa
        function openLampaFullCard(movie) {
            var isTv = movie.type === 'tv';
            var fallback = {
                id: movie.tmdb_id,
                title: isTv ? undefined : movie.title,
                name: isTv ? movie.title : undefined,
                original_title: isTv ? undefined : movie.orig,
                original_name: isTv ? movie.orig : undefined,
                release_date: isTv ? undefined : (movie.year + '-01-01'),
                first_air_date: isTv ? (movie.year + '-01-01') : undefined,
                overview: movie.desc,
                poster_path: movie.poster || '',
                vote_average: parseFloat(movie.rating) || 7.5,
                source: 'tmdb'
            };

            function pushCard(cardObj) {
                Lampa.Activity.push({
                    url: '',
                    component: 'full',
                    id: movie.tmdb_id,
                    method: isTv ? 'tv' : 'movie',
                    card: cardObj,
                    source: 'tmdb'
                });
            }

            if (Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb) {
                Lampa.Api.sources.tmdb.get((isTv ? 'tv/' : 'movie/') + movie.tmdb_id, {}, function (res) {
                    if (res && res.id) {
                        res.source = 'tmdb';
                        pushCard(res);
                    } else {
                        pushCard(fallback);
                    }
                }, function () {
                    pushCard(fallback);
                });
            } else {
                pushCard(fallback);
            }
        }

        // Кинематографическая страница открытого фильма (после распаковки или при повторном просмотре)
        function showMovieRevealScreen(item, overlay) {
            SoundStudio.playMovieReveal();
            var isFav = Store.isFav(item.day);

            var card = $('<div class="ac4-reveal-card">\
                <div class="ac4-reveal-poster" style="background-image:url(\'' + posterBase + item.poster + '\')"></div>\
                <div>\
                    <div class="ac4-reveal-badge">🎁 ПОДАРОК №' + item.day + ' • ' + item.day + ' ДЕКАБРЯ</div>\
                    <h2 class="ac4-reveal-title">' + item.title + '</h2>\
                    <div class="ac4-reveal-meta">★ ' + item.rating + ' • ' + item.year + ' • ' + item.genre + '</div>\
                    <div class="ac4-reveal-desc">' + item.desc + '</div>\
                    <div class="ac4-reveal-actions">\
                        <div class="ac4-r-btn primary selector r-watch">▶ Смотреть</div>\
                        <div class="ac4-r-btn selector r-fav">' + (isFav ? '❤️ В избранном' : '🤍 В избранное') + '</div>\
                        <div class="ac4-r-btn selector r-back">← К календарю</div>\
                    </div>\
                </div>\
            </div>');

            overlay.empty().append(card);
            setTimeout(function () {
                card.addClass('visible');
            }, 30);

            var btns = card.find('.selector');
            var rFocus = 0;

            function focusR(i) {
                rFocus = (i + btns.length) % btns.length;
                Lampa.Controller.collectionFocus(btns[rFocus], card);
            }

            function closeReveal() {
                overlay.remove();
                render();
                bindController();
            }

            card.find('.r-watch').on('hover:enter click', function () {
                SoundStudio.playSelect();
                overlay.remove();
                openLampaFullCard(item);
            });

            card.find('.r-fav').on('hover:enter click', function () {
                var added = Store.toggleFav(item);
                SoundStudio.playSelect();
                $(this).text(added ? '❤️ В избранном' : '🤍 В избранное');
                Lampa.Noty.show(added ? 'Добавлено в Избранное' : 'Удалено из Избранного');
            });

            card.find('.r-back').on('hover:enter click', function () {
                SoundStudio.playSelect();
                closeReveal();
            });

            Lampa.Controller.add('ac4_reveal', {
                toggle: function () {
                    Lampa.Controller.collectionSet(card);
                    focusR(0);
                },
                left: function () { focusR(rFocus - 1); },
                right: function () { focusR(rFocus + 1); },
                up: function () { focusR(rFocus - 1); },
                down: function () { focusR(rFocus + 1); },
                back: function () { closeReveal(); }
            });
            Lampa.Controller.toggle('ac4_reveal');
        }

        // Полная 10-шаговая анимация открытия подарка
        function playGiftUnboxingAnimation(item) {
            var overlay = $('<div class="ac4-unbox-overlay"></div>');
            var stage = $('<div class="ac4-unbox-stage">\
                <div class="ac4-unbox-aura"></div>\
                <div class="ac4-unbox-box">\
                    <div class="ac4-unbox-lid"></div>\
                    <div class="ac4-unbox-bow">' + renderGiftBowSVG().replace('ac4-gift-bow', '') + '</div>\
                </div>\
            </div>');

            overlay.append(stage);
            $('body').append(overlay);

            var aura = stage.find('.ac4-unbox-aura');
            var box = stage.find('.ac4-unbox-box');
            var lid = stage.find('.ac4-unbox-lid');
            var bow = stage.find('.ac4-unbox-bow');

            // Шаг 1-2: Плавно увеличивается + золотое свечение
            setTimeout(function () {
                box.addClass('step-grow');
                aura.addClass('active');
            }, 60);

            // Шаг 3-4: Коробка покачивается + бант начинает двигаться
            setTimeout(function () {
                box.addClass('step-wobble');
                bow.addClass('step-dance');
            }, 420);

            // Шаг 5-8: Крышка открывается + яркое тёплое свечение + золотые частицы и снежинки + звук распаковки
            setTimeout(function () {
                SoundStudio.playUnbox();
                lid.addClass('step-open');

                for (var i = 0; i < 42; i++) {
                    var spark = $('<div class="ac4-spark"></div>');
                    var isSnow = i % 3 === 0;
                    spark.css({
                        background: isSnow ? '#ffffff' : '#ffd166',
                        boxShadow: isSnow ? '0 0 8px #fff' : '0 0 12px #ffae00',
                        width: (isSnow ? 6 : 8) + 'px',
                        height: (isSnow ? 6 : 8) + 'px'
                    });
                    stage.append(spark);

                    (function (el) {
                        var angle = Math.random() * Math.PI * 2;
                        var dist = 120 + Math.random() * 240;
                        var tx = Math.cos(angle) * dist;
                        var ty = Math.sin(angle) * dist - 60;
                        setTimeout(function () {
                            el.css({
                                transform: 'translate(' + tx + 'px, ' + ty + 'px) scale(0.2)',
                                opacity: 0
                            });
                        }, 20);
                    })(spark);
                }
            }, 1050);

            // Шаг 9-10: Плавно появляется постер, название и описание фильма
            setTimeout(function () {
                Store.setOpened(item.day);
                showMovieRevealScreen(item, overlay);
            }, 1950);
        }

        // Обработка нажатия на подарок
        function onGiftPress(dayNum) {
            var item = getDayItem(dayNum);
            if (!Store.isAvailable(dayNum)) {
                SoundStudio.playLocked();
                Lampa.Noty.show('Подарок №' + dayNum + ' откроется ' + dayNum + ' декабря! Включите «Тестовый режим» внизу для предпросмотра.');
                return;
            }
            // В тестовом режиме можно повторять анимацию; в праздничном — анимация при первом открытии, повторно открывается сразу
            if (!Store.isOpened(dayNum) || Store.testMode) {
                playGiftUnboxingAnimation(item);
            } else {
                SoundStudio.playSelect();
                var overlay = $('<div class="ac4-unbox-overlay"></div>');
                $('body').append(overlay);
                showMovieRevealScreen(item, overlay);
            }
        }

        // Отрисовка центрального контента (Календарь 31 день / Избранное / Настройки / О проекте)
        function buildMainWorkspace() {
            if (Store.section === 'calendar') {
                var wrap = $('<div class="ac4-calendar-area"></div>');
                var grid = $('<div class="ac4-grid-31"></div>');

                CALENDAR_31.forEach(function (item) {
                    var avail = Store.isAvailable(item.day);
                    var opened = Store.isOpened(item.day);

                    var stateClass = opened ? 'st-opened' : (avail ? 'st-avail' : 'st-locked');
                    var statusText = opened ? 'Открыт' : (avail ? 'Доступен' : '🔒 ' + item.day + ' дек');
                    var checkBadge = opened ? '<div class="ac4-box-check">✓</div>' : '';

                    var box = $('<div class="ac4-box selector ' + stateClass + '" data-day="' + item.day + '">\
                        <div class="ac4-box-snow"></div>\
                        <div class="ac4-box-lid"></div>\
                        <div class="ac4-box-ribbon"></div>\
                        ' + renderGiftBowSVG() + '\
                        <div class="ac4-box-day">' + item.day + '</div>\
                        <div class="ac4-box-status">' + statusText + '</div>\
                        ' + checkBadge + '\
                    </div>');

                    box.on('hover:focus', function () {
                        Store.selectedDay = item.day;
                        SoundStudio.playSelect();
                    });

                    box.on('hover:enter click', function () {
                        Store.selectedDay = item.day;
                        onGiftPress(item.day);
                    });

                    grid.append(box);
                });

                wrap.append(grid);
                return wrap;
            }

            if (Store.section === 'favorites') {
                var favPanel = $('<div class="ac4-panel"><h2>❤️ Избранное (' + Store.favorites.length + ')</h2></div>');
                if (!Store.favorites.length) {
                    favPanel.append('<div style="font-size:15px;color:#cbd5e1;">Список избранного пока пуст. Откройте любой подарок в календаре и нажмите «В избранное».</div>');
                } else {
                    var fGrid = $('<div class="ac4-fav-grid"></div>');
                    Store.favorites.forEach(function (m) {
                        var card = $('<div class="ac4-fav-item">\
                            <div class="ac4-fav-thumb" style="background-image:url(\'' + posterBase + m.poster + '\')"></div>\
                            <div style="display:flex;flex-direction:column;justify-content:space-between;flex:1;">\
                                <div>\
                                    <div style="font-size:11px;color:#ffd166;font-weight:800;">День ' + m.day + ' • ★ ' + m.rating + '</div>\
                                    <div style="font-size:15px;font-weight:800;margin:2px 0;">' + m.title + '</div>\
                                    <div style="font-size:12px;color:#cbd5e1;">' + m.year + ' • ' + m.genre + '</div>\
                                </div>\
                                <div style="display:flex;gap:8px;margin-top:8px;">\
                                    <div class="ac4-r-btn primary p-sel f-play" data-day="' + m.day + '" style="padding:7px 12px;font-size:12px;">▶ Смотреть</div>\
                                    <div class="ac4-r-btn p-sel f-rem" data-day="' + m.day + '" style="padding:7px 12px;font-size:12px;">Удалить</div>\
                                </div>\
                            </div>\
                        </div>');
                        fGrid.append(card);
                    });
                    favPanel.append(fGrid);

                    favPanel.find('.f-play').on('hover:enter click', function () {
                        var d = parseInt($(this).data('day'), 10);
                        openLampaFullCard(getDayItem(d));
                    });
                    favPanel.find('.f-rem').on('hover:enter click', function () {
                        var d = parseInt($(this).data('day'), 10);
                        Store.toggleFav(getDayItem(d));
                        SoundStudio.playSelect();
                        render();
                        bindController();
                    });
                }
                return favPanel;
            }

            if (Store.section === 'settings') {
                var snowLabels = ['Выключен', 'Лёгкий снежок', 'Средний снегопад', 'Новогодняя метель'];
                var setPanel = $('<div class="ac4-panel">\
                    <h2>⚙️ Настройки ADVENT CINEMA AI 2026</h2>\
                    <div class="ac4-set-line"><span>Режим календаря</span><div class="ac4-r-btn primary p-sel st-mode">' + (Store.testMode ? '🧪 Тестовый режим (все 31)' : '🎄 Праздничный режим (по датам)') + '</div></div>\
                    <div class="ac4-set-line"><span>Интенсивность снегопада</span><div class="ac4-r-btn p-sel st-snow">❄️ ' + snowLabels[Store.snowLevel] + '</div></div>\
                    <div class="ac4-set-line"><span>Фоновая рождественская музыка (12%)</span><div class="ac4-r-btn p-sel st-music">' + (Store.music ? '🎵 Включена' : '🔇 Выключена') + '</div></div>\
                    <div class="ac4-set-line"><span>Звуковые эффекты подарков</span><div class="ac4-r-btn p-sel st-sound">' + (Store.sound ? '🔔 Включены' : '🔕 Выключены') + '</div></div>\
                    <div class="ac4-set-line"><span>Прогресс открытия календаря</span><div class="ac4-r-btn p-sel st-reset">🔄 Сбросить открытые подарки</div></div>\
                </div>');

                setPanel.find('.st-mode').on('hover:enter click', function () {
                    Store.testMode = !Store.testMode; Store.save(); SoundStudio.playSelect(); render(); bindController();
                });
                setPanel.find('.st-snow').on('hover:enter click', function () {
                    Store.snowLevel = (Store.snowLevel + 1) % 4; Store.save(); SoundStudio.playSelect(); render(); bindController();
                });
                setPanel.find('.st-music').on('hover:enter click', function () {
                    Store.music = !Store.music; Store.save();
                    if (Store.music) SoundStudio.startMusic(); else SoundStudio.stopMusic();
                    render(); bindController();
                });
                setPanel.find('.st-sound').on('hover:enter click', function () {
                    Store.sound = !Store.sound; Store.save(); if (Store.sound) SoundStudio.playSelect(); render(); bindController();
                });
                setPanel.find('.st-reset').on('hover:enter click', function () {
                    Store.opened = []; Store.save(); SoundStudio.playSelect();
                    Lampa.Noty.show('Прогресс календаря сброшен');
                    render(); bindController();
                });
                return setPanel;
            }

            return $('<div class="ac4-panel">\
                <h2>ℹ️ О проекте ADVENT CINEMA AI 2026</h2>\
                <p style="font-size:15px;color:#e2e8f0;line-height:1.6;"><b>ADVENT CINEMA AI 2026</b> — праздничный новогодний кино-календарь на 31 день декабря для медиацентра <b>Lampa</b> от студии <b>ANDRPROD</b>.</p>\
                <p style="font-size:14px;color:#cbd5e1;line-height:1.6;">Каждый день с 1 по 31 декабря скрывает один тщательно подобранный новогодний фильм, мультфильм, сказку или праздничный спецвыпуск с красивой анимацией распаковки и мгновенным переходом к просмотру в Lampa.</p>\
                <div style="font-size:13px;color:#ffd166;font-weight:700;">Версия 4.0.0 • 31 Day Edition • Разработка: ANDRPROD</div>\
            </div>');
        }

        // Полная отрисовка экрана
        function render() {
            app.empty();
            app.append(renderWinterSceneSVG());
            app.append(canvas);

            var garland = $('<div class="ac4-garland"></div>');
            for (var g = 0; g < 28; g++) garland.append('<div class="ac4-bulb"></div>');
            app.append(garland);

            var clock = getClockInfo();
            var openedCount = Store.opened.length;
            var pct = Math.round((openedCount / 31) * 100);

            var layout = $('<div class="ac4-layout"></div>');

            // Верхняя шапка
            var header = $('<div class="ac4-header">\
                <div class="ac4-left-emblem">\
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/><polyline points="9 4 12 7 15 4"/><polyline points="9 20 12 17 15 20"/><polyline points="4 9 7 12 4 15"/><polyline points="20 9 17 12 20 15"/></svg>\
                    <div>ADVENT<br>CINEMA 2026</div>\
                </div>\
                <div class="ac4-center-brand">\
                    ' + renderAndrprodBrandSVG() + '\
                    <div class="ac4-subtitle-gold">ADVENT CINEMA AI 2026 • 31 ДЕНЬ ЧУДЕС</div>\
                </div>\
                <div class="ac4-timer-box">\
                    <div class="ac4-timer-col">\
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>\
                        <div>\
                            <div class="ac4-t-lbl">До нового подарка:</div>\
                            <div class="ac4-t-gold ac4-clock-val">' + clock.timer + '</div>\
                        </div>\
                    </div>\
                    <div class="ac4-timer-sep"></div>\
                    <div class="ac4-timer-col">\
                        <div>\
                            <div class="ac4-t-lbl">Сегодня:</div>\
                            <div class="ac4-t-white">' + clock.date + '</div>\
                        </div>\
                    </div>\
                </div>\
            </div>');

            // Боковое меню строго из 4 пунктов
            var menuDefs = [
                { id: 'calendar', title: '🎁 Календарь' },
                { id: 'favorites', title: '❤️ Избранное' },
                { id: 'settings', title: '⚙️ Настройки' },
                { id: 'about', title: 'ℹ️ О проекте' }
            ];

            var menu = $('<div class="ac4-menu"><div class="ac4-menu-items"></div><div class="ac4-menu-hint">Нажмите <b>OK</b> на любой доступный подарок, чтобы распаковать фильм дня.</div></div>');
            var menuList = menu.find('.ac4-menu-items');

            menuDefs.forEach(function (m, idx) {
                var btn = $('<div class="ac4-menu-btn selector ' + (Store.section === m.id ? 'is-current' : '') + '">' + m.title + '</div>');
                btn.on('hover:enter click', function () {
                    Store.section = m.id;
                    menuIdx = idx;
                    zone = (m.id === 'calendar') ? 'grid' : 'panel';
                    panelIdx = 0;
                    SoundStudio.playSelect();
                    render();
                    bindController();
                });
                menuList.append(btn);
            });

            var body = $('<div class="ac4-body"></div>');
            body.append(menu);
            body.append(buildMainWorkspace());

            // Нижний прогресс-бар на 31 день и 2 переключателя режимов
            var footer = $('<div class="ac4-footer">\
                <div class="ac4-prog-wrap">\
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>\
                    <div class="ac4-prog-col">\
                        <div class="ac4-prog-txt">Открыто подарков: <b>' + openedCount + ' из 31</b></div>\
                        <div class="ac4-prog-bar"><div class="ac4-prog-fill" style="width:' + pct + '%"></div></div>\
                    </div>\
                </div>\
                <div class="ac4-modes">\
                    <div class="ac4-mode-pill selector f-test ' + (Store.testMode ? 'on-test' : '') + '">🧪 Тестовый режим</div>\
                    <div class="ac4-mode-pill selector f-holiday ' + (!Store.testMode ? 'on-holiday' : '') + '">🎄 Праздничный режим</div>\
                </div>\
            </div>');

            footer.find('.f-test').on('hover:enter click', function () {
                Store.testMode = true; Store.save(); SoundStudio.playSelect();
                Lampa.Noty.show('Тестовый режим: доступны все 31 подарок');
                render(); bindController();
            });

            footer.find('.f-holiday').on('hover:enter click', function () {
                Store.testMode = false; Store.save(); SoundStudio.playSelect();
                Lampa.Noty.show('Праздничный режим: открытие строго по календарным датам декабря');
                render(); bindController();
            });

            layout.append(header);
            layout.append(body);
            layout.append(footer);
            app.append(layout);
        }

        // Навигация пультом Lampa по сетке 31 дня (8 колонок) и боковому меню
        function bindController() {
            var container = scroll.render();

            function applyFocus() {
                Lampa.Controller.collectionSet(container);
                if (zone === 'menu') {
                    var mBtns = app.find('.ac4-menu-btn');
                    if (mBtns.length) Lampa.Controller.collectionFocus(mBtns[menuIdx % mBtns.length], container);
                } else if (zone === 'grid' && Store.section === 'calendar') {
                    var box = app.find('.ac4-box[data-day="' + Store.selectedDay + '"]');
                    if (box.length) Lampa.Controller.collectionFocus(box[0], container);
                } else if (zone === 'footer') {
                    var fBtns = app.find('.ac4-mode-pill');
                    if (fBtns.length) Lampa.Controller.collectionFocus(fBtns[footerIdx % fBtns.length], container);
                } else {
                    var pBtns = app.find('.p-sel');
                    if (pBtns.length) {
                        panelIdx = Math.max(0, Math.min(panelIdx, pBtns.length - 1));
                        Lampa.Controller.collectionFocus(pBtns[panelIdx], container);
                    } else {
                        zone = 'menu';
                        applyFocus();
                    }
                }
            }

            Lampa.Controller.add('content', {
                toggle: function () {
                    applyFocus();
                },
                left: function () {
                    if (zone === 'menu') {
                        Lampa.Controller.toggle('menu');
                    } else if (zone === 'grid') {
                        var col = (Store.selectedDay - 1) % 8;
                        if (col === 0) {
                            zone = 'menu';
                        } else {
                            Store.selectedDay -= 1;
                            Store.save();
                        }
                        applyFocus();
                    } else if (zone === 'footer') {
                        if (footerIdx > 0) footerIdx--;
                        else zone = 'menu';
                        applyFocus();
                    } else if (zone === 'panel') {
                        if (panelIdx > 0) panelIdx--;
                        else zone = 'menu';
                        applyFocus();
                    }
                },
                right: function () {
                    if (zone === 'menu') {
                        zone = (Store.section === 'calendar') ? 'grid' : 'panel';
                        applyFocus();
                    } else if (zone === 'grid') {
                        if (Store.selectedDay < 31) {
                            Store.selectedDay += 1;
                            Store.save();
                            applyFocus();
                        }
                    } else if (zone === 'footer') {
                        if (footerIdx < 1) { footerIdx++; applyFocus(); }
                    } else if (zone === 'panel') {
                        var pBtns = app.find('.p-sel');
                        if (panelIdx < pBtns.length - 1) { panelIdx++; applyFocus(); }
                    }
                },
                up: function () {
                    if (zone === 'menu') {
                        menuIdx = (menuIdx - 1 + 4) % 4;
                        applyFocus();
                    } else if (zone === 'grid') {
                        if (Store.selectedDay > 8) {
                            Store.selectedDay -= 8;
                            Store.save();
                            applyFocus();
                        }
                    } else if (zone === 'footer') {
                        zone = (Store.section === 'calendar') ? 'grid' : 'panel';
                        applyFocus();
                    } else if (zone === 'panel') {
                        if (panelIdx > 0) { panelIdx--; applyFocus(); }
                    }
                },
                down: function () {
                    if (zone === 'menu') {
                        menuIdx = (menuIdx + 1) % 4;
                        applyFocus();
                    } else if (zone === 'grid') {
                        if (Store.selectedDay + 8 <= 31) {
                            Store.selectedDay += 8;
                            Store.save();
                            applyFocus();
                        } else {
                            zone = 'footer';
                            applyFocus();
                        }
                    } else if (zone === 'panel') {
                        var pBtns = app.find('.p-sel');
                        if (panelIdx < pBtns.length - 1) { panelIdx++; applyFocus(); }
                        else { zone = 'footer'; applyFocus(); }
                    }
                },
                back: function () {
                    SoundStudio.stopMusic();
                    Lampa.Activity.backward();
                }
            });
            Lampa.Controller.toggle('content');
        }

        this.create = function () {
            Store.load();
            injectCSS();
            render();
            scroll.append(app);
            startSnowEngine(canvas);
            if (Store.music) SoundStudio.startMusic();

            clockTimer = setInterval(function () {
                var c = getClockInfo();
                app.find('.ac4-clock-val').text(c.timer);
            }, 1000);

            return this.render();
        };

        this.render = function () {
            return scroll.render();
        };

        this.start = function () {
            bindController();
        };

        this.pause = function () {
            SoundStudio.stopMusic();
        };

        this.stop = function () {
            SoundStudio.stopMusic();
        };

        this.destroy = function () {
            if (clockTimer) clearInterval(clockTimer);
            SoundStudio.stopMusic();
            scroll.destroy();
            app.remove();
        };
    }

    // Регистрация в манифесте и левом меню Lampa
    function addLampaMenuEntry() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length || list.find('[data-action="' + PLUGIN_ID + '"]').length) return;

        var entry = $('<li class="menu__item selector" data-action="' + PLUGIN_ID + '">\
            <div class="menu__ico">\
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\
                    <polyline points="20 12 20 22 4 22 4 12"></polyline>\
                    <rect x="2" y="7" width="20" height="5"></rect>\
                    <line x1="12" y1="22" x2="12" y2="7"></line>\
                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>\
                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>\
                </svg>\
            </div>\
            <div class="menu__text">Advent 2026</div>\
        </li>');

        entry.on('hover:enter click', function () {
            Lampa.Activity.push({
                url: '',
                title: 'ADVENT CINEMA AI 2026',
                component: PLUGIN_ID,
                page: 1
            });
        });

        list.append(entry);
    }

    function bootstrap() {
        if (Lampa.Manifest && Lampa.Manifest.plugins) {
            Lampa.Manifest.plugins = Lampa.Manifest.plugins || [];
            Lampa.Manifest.plugins.push({
                type: 'other',
                version: '4.0.0',
                name: 'ADVENT CINEMA AI 2026',
                description: 'Новогодний адвент-календарь на 31 день от ANDRPROD',
                component: PLUGIN_ID
            });
        }

        Lampa.Component.add(PLUGIN_ID, Advent31Component);
        addLampaMenuEntry();

        Lampa.Listener.follow('menu', function (e) {
            if (e.type === 'end') addLampaMenuEntry();
        });
    }

    if (window.appready) {
        bootstrap();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') bootstrap();
        });
    }
})();
