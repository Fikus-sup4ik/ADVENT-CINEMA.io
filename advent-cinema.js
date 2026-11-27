(function () {
    'use strict';

    if (window.advent_cinema_2026_v2) return;
    window.advent_cinema_2026_v2 = true;

    var PLUGIN_ID = 'advent_cinema_2026';
    var STORAGE_KEY = 'advent_cinema_2026_state_v2';

    // Полная база 24 подарков: фильмы, мультфильмы и сериалы
    var GIFTS_DATA = [
        { day: 1, title: 'Один дома', orig: 'Home Alone', year: 1990, tmdb_id: 771, type: 'movie', category: 'movie', rating: '8.3', poster: '/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', genre: 'Комедия, Семейный', desc: 'Восьмилетний Кевин остается один в огромном доме на Рождество и дает отпор грабителям.' },
        { day: 2, title: 'Клаус', orig: 'Klaus', year: 2019, tmdb_id: 508965, type: 'movie', category: 'cartoon', rating: '8.2', poster: '/q125RHUDgR4gjwh1QkfYuJLYkL.jpg', genre: 'Мультфильм, Приключения', desc: 'История дружбы ленивого почтальона и загадочного мастера игрушек на далеком севере.' },
        { day: 3, title: 'Гринч', orig: 'The Grinch', year: 2018, tmdb_id: 360920, type: 'movie', category: 'cartoon', rating: '6.8', poster: '/stAu0oFieXFopeQwHfKU24o2b0d.jpg', genre: 'Мультфильм, Комедия', desc: 'Зеленый ворчун решает украсть Рождество у жителей Ктограда.' },
        { day: 4, title: 'Полярный экспресс', orig: 'The Polar Express', year: 2004, tmdb_id: 5255, type: 'movie', category: 'cartoon', rating: '6.7', poster: '/eOoCzH0MqeGr2taUZO4SwG416PF.jpg', genre: 'Мультфильм, Фэнтези', desc: 'Волшебное путешествие мальчика на Северный полюс в канун Рождества.' },
        { day: 5, title: 'Отпуск по обмену', orig: 'The Holiday', year: 2006, tmdb_id: 1581, type: 'movie', category: 'movie', rating: '7.1', poster: '/6fbqG49badxtLpJGslEy5kvAH2vi.jpg', genre: 'Мелодрама, Комедия', desc: 'Две женщины меняются домами на рождественские каникулы и находят новую любовь.' },
        { day: 6, title: 'Крепкий орешек', orig: 'Die Hard', year: 1988, tmdb_id: 562, type: 'movie', category: 'movie', rating: '8.2', poster: '/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg', genre: 'Боевик, Триллер', desc: 'Классический рождественский боевик с Джоном Макклейном в захваченном небоскребе.' },
        { day: 7, title: 'Эльф', orig: 'Elf', year: 2003, tmdb_id: 10719, type: 'movie', category: 'movie', rating: '7.0', poster: '/oOleziEempUPu96jkGs0Pj6tKxj.jpg', genre: 'Комедия, Фэнтези', desc: 'Человек, воспитанный эльфами Санты, отправляется в Нью-Йорк искать своего отца.' },
        { day: 8, title: 'Холодное сердце', orig: 'Frozen', year: 2013, tmdb_id: 109445, type: 'movie', category: 'cartoon', rating: '7.4', poster: '/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg', genre: 'Мультфильм, Мюзикл', desc: 'Принцесса Анна отправляется в снежные горы, чтобы спасти королевство от вечной зимы.' },
        { day: 9, title: 'Реальная любовь', orig: 'Love Actually', year: 2003, tmdb_id: 508, type: 'movie', category: 'movie', rating: '7.6', poster: '/7QPeVsr9rcFU9Gl90yg0gWjpNmS.jpg', genre: 'Мелодрама, Комедия', desc: 'Девять переплетающихся историй о любви в предрождественском Лондоне.' },
        { day: 10, title: 'Рождественская история', orig: 'A Christmas Carol', year: 2009, tmdb_id: 17979, type: 'movie', category: 'cartoon', rating: '6.8', poster: '/tVaE6230820611081523915.jpg', genre: 'Мультфильм, Драма', desc: 'Викторианская поучительная история о скупом Эбенезере Скрудже и трех духах Рождества.' },
        { day: 11, title: 'Хранители снов', orig: 'Rise of the Guardians', year: 2012, tmdb_id: 81188, type: 'movie', category: 'cartoon', rating: '7.3', poster: '/s3kc00ekbvNMchkZR0QaHFCAZB4.jpg', genre: 'Мультфильм, Фэнтези', desc: 'Санта-Клаус, Ледяной Джек и Пасхальный Кролик объединяются против Кромешника.' },
        { day: 12, title: 'Один дома 2: Затерянный в Нью-Йорке', orig: 'Home Alone 2: Lost in New York', year: 1992, tmdb_id: 772, type: 'movie', category: 'movie', rating: '6.8', poster: '/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg', genre: 'Комедия, Семейный', desc: 'Кевин снова путает рейсы и оказывается один в праздничном Нью-Йорке.' },
        { day: 13, title: 'Секретная служба Санта-Клауса', orig: 'Arthur Christmas', year: 2011, tmdb_id: 51052, type: 'movie', category: 'cartoon', rating: '7.1', poster: '/y8e4201053151052.jpg', genre: 'Мультфильм, Семейный', desc: 'Как Санта успевает развезти миллиарды подарков за одну ночь? Секретная операция Артура.' },
        { day: 14, title: 'Чудо на 34-й улице', orig: 'Miracle on 34th Street', year: 1994, tmdb_id: 11881, type: 'movie', category: 'movie', rating: '6.6', poster: '/f11881.jpg', genre: 'Семейный, Драма', desc: 'Добрая сказка о том, как маленькая девочка и адвокат доказывают, что Санта существует.' },
        { day: 15, title: 'Гарри Поттер и философский камень', orig: 'Harry Potter and the Philosopher\'s Stone', year: 2001, tmdb_id: 671, type: 'movie', category: 'movie', rating: '7.9', poster: '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg', genre: 'Фэнтези, Приключения', desc: 'Первое Рождество Гарри в Хогвартсе, свитер от миссис Уизли и зеркало Еиналеж.' },
        { day: 16, title: 'Плохой Санта', orig: 'Bad Santa', year: 2003, tmdb_id: 10147, type: 'movie', category: 'movie', rating: '7.0', poster: '/rfCl6252.jpg', genre: 'Комедия, Криминал', desc: 'Циничный грабитель в костюме Санты встречает мальчика, который меняет его жизнь.' },
        { day: 17, title: 'Семьянин', orig: 'The Family Man', year: 2000, tmdb_id: 5994, type: 'movie', category: 'movie', rating: '6.8', poster: '/5994.jpg', genre: 'Фэнтези, Драма', desc: 'Успешный бизнесмен просыпается в рождественское утро в альтернативной жизни семьянина.' },
        { day: 18, title: 'Ночь перед Рождеством', orig: 'The Night Before', year: 2015, tmdb_id: 296100, type: 'movie', category: 'movie', rating: '6.4', poster: '/296100.jpg', genre: 'Комедия', desc: 'Трое лучших друзей устраивают финальную легендарную вечеринку в сочельник.' },
        { day: 19, title: 'Хроники Нарнии: Лев, колдунья и волшебный шкаф', orig: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe', year: 2005, tmdb_id: 411, type: 'movie', category: 'movie', rating: '6.9', poster: '/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg', genre: 'Фэнтези, Приключения', desc: 'Четверо детей попадают в заснеженную Нарнию, где всегда зима и никогда не бывает Рождества.' },
        { day: 20, title: 'Рождественские хроники', orig: 'The Christmas Chronicles', year: 2018, tmdb_id: 527435, type: 'movie', category: 'movie', rating: '7.0', poster: '/527435.jpg', genre: 'Приключения, Семейный', desc: 'Брат и сестра случайно разбивают сани Санты и помогают ему спасти праздник.' },
        { day: 21, title: 'Соколиный глаз', orig: 'Hawkeye', year: 2021, tmdb_id: 88329, type: 'tv', category: 'tv', rating: '7.5', poster: '/pqzjCxPVc9TkVgGRWeAoMmyqkZV.jpg', genre: 'Сериал, Боевик', desc: 'Предновогодние приключения Клинта Бартона и Кейт Бишоп в заснеженном Нью-Йорке.' },
        { day: 22, title: 'Дэш и Лили', orig: 'Dash & Lily', year: 2020, tmdb_id: 111837, type: 'tv', category: 'tv', rating: '7.5', poster: '/111837.jpg', genre: 'Сериал, Романтика', desc: 'Новогодний квест по Нью-Йорку через красный блокнот, оставленный на книжной полке.' },
        { day: 23, title: 'Снеговик', orig: 'The Snowman', year: 1982, tmdb_id: 13631, type: 'movie', category: 'cartoon', rating: '8.2', poster: '/13631.jpg', genre: 'Мультфильм, Короткометражка', desc: 'Волшебная анимационная классика о мальчике и ожившем снеговике.' },
        { day: 24, title: 'Эта замечательная жизнь', orig: 'It\'s a Wonderful Life', year: 1946, tmdb_id: 1585, type: 'movie', category: 'movie', rating: '8.6', poster: '/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg', genre: 'Драма, Фэнтези', desc: 'Главный рождественский шедевр мирового кинематографа о ценности каждой жизни.' }
    ];

    // Звуковой движок на Web Audio API
    var SoundEngine = {
        ctx: null,
        bgmTimer: null,
        isPlaying: false,
        init: function () {
            if (!this.ctx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) this.ctx = new AudioCtx();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        },
        playTone: function (freq, duration, type, vol, delay) {
            if (!State.soundEnabled && !this.isPlaying) return;
            this.init();
            if (!this.ctx) return;
            var now = this.ctx.currentTime + (delay || 0);
            var osc = this.ctx.createOscillator();
            var gain = this.ctx.createGain();
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(vol || 0.07, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + duration);
        },
        playClick: function () {
            if (!State.soundEnabled) return;
            this.playTone(880, 0.08, 'sine', 0.04, 0);
        },
        playLocked: function () {
            if (!State.soundEnabled) return;
            this.playTone(220, 0.15, 'triangle', 0.08, 0);
            this.playTone(180, 0.25, 'triangle', 0.08, 0.12);
        },
        playOpenGift: function () {
            if (!State.soundEnabled) return;
            var notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            for (var i = 0; i < notes.length; i++) {
                this.playTone(notes[i], 0.45, 'sine', 0.09, i * 0.08);
            }
        },
        startMusic: function () {
            var self = this;
            if (this.isPlaying || !State.musicEnabled) return;
            this.init();
            this.isPlaying = true;
            var melody = [
                { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.5 },
                { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.5 },
                { f: 659.25, d: 0.25 }, { f: 783.99, d: 0.25 }, { f: 523.25, d: 0.35 }, { f: 587.33, d: 0.15 }, { f: 659.25, d: 0.8 },
                { f: 698.46, d: 0.25 }, { f: 698.46, d: 0.25 }, { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.15 },
                { f: 698.46, d: 0.25 }, { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.25 }, { f: 659.25, d: 0.25 },
                { f: 659.25, d: 0.25 }, { f: 587.33, d: 0.25 }, { f: 587.33, d: 0.25 }, { f: 659.25, d: 0.25 }, { f: 587.33, d: 0.5 }, { f: 783.99, d: 0.6 }
            ];
            var idx = 0;
            function step() {
                if (!self.isPlaying || !State.musicEnabled) {
                    self.isPlaying = false;
                    return;
                }
                var note = melody[idx];
                self.playTone(note.f, note.d * 1.1, 'sine', 0.025, 0);
                idx = (idx + 1) % melody.length;
                self.bgmTimer = setTimeout(step, (note.d * 1000) + (idx === 0 ? 1500 : 60));
            }
            step();
        },
        stopMusic: function () {
            this.isPlaying = false;
            if (this.bgmTimer) clearTimeout(this.bgmTimer);
        }
    };

    // Хранилище прогресса и настроек
    var State = {
        opened: [],
        testMode: true,
        snowEnabled: true,
        soundEnabled: true,
        musicEnabled: false,
        filter: 'all', // all | movie | cartoon | tv
        theme: 'night', // night | gold | aurora
        load: function () {
            try {
                var raw = Lampa.Storage.get(STORAGE_KEY, '{}');
                var data = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (data && Array.isArray(data.opened)) this.opened = data.opened;
                if (typeof data.testMode === 'boolean') this.testMode = data.testMode;
                if (typeof data.snowEnabled === 'boolean') this.snowEnabled = data.snowEnabled;
                if (typeof data.soundEnabled === 'boolean') this.soundEnabled = data.soundEnabled;
                if (typeof data.musicEnabled === 'boolean') this.musicEnabled = data.musicEnabled;
                if (data.filter) this.filter = data.filter;
                if (data.theme) this.theme = data.theme;
            } catch (e) {}
        },
        save: function () {
            try {
                Lampa.Storage.set(STORAGE_KEY, JSON.stringify({
                    opened: this.opened,
                    testMode: this.testMode,
                    snowEnabled: this.snowEnabled,
                    soundEnabled: this.soundEnabled,
                    musicEnabled: this.musicEnabled,
                    filter: this.filter,
                    theme: this.theme
                }));
            } catch (e) {}
        },
        isDayUnlocked: function (day) {
            if (this.testMode) return true;
            var now = new Date();
            var month = now.getMonth();
            var date = now.getDate();
            if (month === 11 && date >= day) return true;
            if (month === 0) return true;
            return false;
        },
        isDayOpened: function (day) {
            return this.opened.indexOf(day) !== -1;
        },
        markOpened: function (day) {
            if (this.opened.indexOf(day) === -1) {
                this.opened.push(day);
                this.save();
            }
        },
        openAll: function () {
            this.opened = [];
            for (var i = 1; i <= 24; i++) this.opened.push(i);
            this.save();
        },
        resetProgress: function () {
            this.opened = [];
            this.save();
        }
    };

    // Стили
    function injectStyles() {
        if (document.getElementById('advent-cinema-2026-css')) return;
        var css = '\
        .advent-wrap { position: relative; min-height: 100%; padding: 24px 36px 70px; color: #fff; overflow-x: hidden; font-family: sans-serif; transition: background 0.4s ease; }\
        .advent-wrap.theme-night { background: radial-gradient(circle at top right, #1b2f4f 0%, #0b1322 55%, #060911 100%); }\
        .advent-wrap.theme-gold { background: radial-gradient(circle at top right, #4a2c11 0%, #1f1209 55%, #0d0704 100%); }\
        .advent-wrap.theme-aurora { background: radial-gradient(circle at top right, #10453e 0%, #091e26 55%, #040c10 100%); }\
        .advent-snow-canvas { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }\
        .advent-header { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid rgba(255,215,130,0.2); }\
        .advent-title-box h1 { margin: 0; font-size: 30px; font-weight: 800; letter-spacing: 1px; background: linear-gradient(90deg, #fff6d6, #ffd166, #ff9f1c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }\
        .advent-subtitle { margin-top: 8px; font-size: 14px; color: #b7c9e2; display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }\
        .advent-brand { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 6px; background: rgba(255,209,102,0.14); border: 1px solid rgba(255,209,102,0.4); color: #ffd166; font-weight: 800; font-size: 12px; letter-spacing: 1.5px; }\
        .advent-toolbar { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }\
        .advent-group { display: flex; flex-wrap: wrap; gap: 8px; }\
        .advent-btn { padding: 9px 15px; border-radius: 10px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.18s ease; }\
        .advent-btn.focus, .advent-btn:hover { background: #ffd166; color: #0b1322; transform: scale(1.04); border-color: #fff; box-shadow: 0 0 16px rgba(255,209,102,0.45); }\
        .advent-btn.is-active { background: rgba(255,209,102,0.22); border-color: #ffd166; color: #ffd166; }\
        .advent-btn.is-active.focus { background: #ffd166; color: #0b1322; }\
        .advent-grid { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }\
        @media (max-width: 1150px) { .advent-grid { grid-template-columns: repeat(4, 1fr); } }\
        @media (max-width: 750px) { .advent-grid { grid-template-columns: repeat(2, 1fr); } }\
        .advent-card { position: relative; height: 175px; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(145deg, rgba(30,48,80,0.88), rgba(14,23,40,0.94)); border: 1px solid rgba(255,255,255,0.14); cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease; overflow: hidden; }\
        .advent-card::before { content: ""; position: absolute; top: 0; left: 50%; width: 14px; height: 100%; transform: translateX(-50%); background: rgba(230, 57, 70, 0.25); pointer-events: none; }\
        .advent-card::after { content: ""; position: absolute; top: 50%; left: 0; width: 100%; height: 14px; transform: translateY(-50%); background: rgba(230, 57, 70, 0.25); pointer-events: none; }\
        .advent-card.opened { background-size: cover; background-position: center; border-color: rgba(74,222,128,0.55); }\
        .advent-card.opened::before, .advent-card.opened::after { display: none; }\
        .advent-card-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,10,18,0.45) 0%, rgba(6,10,18,0.92) 100%); z-index: 1; }\
        .advent-card.locked { opacity: 0.62; }\
        .advent-card.focus { transform: scale(1.06); border: 2px solid #ffd166; box-shadow: 0 10px 28px rgba(255, 209, 102, 0.4); z-index: 4; }\
        .advent-card-top { display: flex; justify-content: space-between; align-items: center; z-index: 2; }\
        .advent-day-num { font-size: 26px; font-weight: 900; color: #ffd166; text-shadow: 0 2px 8px rgba(0,0,0,0.8); }\
        .advent-badge { font-size: 11px; padding: 3px 8px; border-radius: 20px; background: rgba(0,0,0,0.6); color: #f8fafc; font-weight: 600; }\
        .advent-card-body { z-index: 2; }\
        .advent-movie-title { font-size: 15px; font-weight: 700; color: #fff; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-shadow: 0 1px 4px rgba(0,0,0,0.9); }\
        .advent-movie-meta { font-size: 12px; color: #cbd5e1; margin-top: 4px; }\
        .advent-gift-icon { font-size: 38px; text-align: center; margin: 4px 0; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.5)); }\
        .advent-modal-overlay { position: fixed; inset: 0; background: rgba(4,8,16,0.88); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 20px; }\
        .advent-modal { width: 100%; max-width: 600px; background: linear-gradient(160deg, #162642, #0b1322); border: 2px solid #ffd166; border-radius: 20px; padding: 28px; color: #fff; box-shadow: 0 24px 64px rgba(0,0,0,0.85); }\
        .advent-modal h2 { margin: 0 0 8px; font-size: 25px; color: #ffd166; }\
        .advent-modal p { color: #cbd5e1; font-size: 15px; line-height: 1.55; margin: 14px 0 24px; }\
        .advent-modal-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }\
        .advent-settings-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }\
        ';
        var style = document.createElement('style');
        style.id = 'advent-cinema-2026-css';
        style.innerHTML = css;
        document.head.appendChild(style);
    }

    // Снегопад
    function startSnowfall(canvas) {
        var ctx = canvas.getContext('2d');
        var width = canvas.width = window.innerWidth;
        var height = canvas.height = window.innerHeight;
        var flakes = [];
        for (var i = 0; i < 80; i++) {
            flakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 3 + 1,
                d: Math.random() * 1 + 0.4
            });
        }
        var animId;
        function draw() {
            if (!document.body.contains(canvas)) {
                cancelAnimationFrame(animId);
                return;
            }
            ctx.clearRect(0, 0, width, height);
            if (State.snowEnabled) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
                ctx.beginPath();
                for (var i = 0; i < flakes.length; i++) {
                    var f = flakes[i];
                    ctx.moveTo(f.x, f.y);
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
                }
                ctx.fill();
                for (var j = 0; j < flakes.length; j++) {
                    var fl = flakes[j];
                    fl.y += fl.d;
                    fl.x += Math.sin(fl.y * 0.01) * 0.5;
                    if (fl.y > height) {
                        fl.y = -5;
                        fl.x = Math.random() * width;
                    }
                }
            }
            animId = requestAnimationFrame(draw);
        }
        draw();
    }

    function getCountdownText() {
        var now = new Date();
        var nextYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
        var target = new Date(nextYear, 0, 1, 0, 0, 0);
        var diff = target - now;
        if (diff <= 0) return 'С Новым 2026 Годом!';
        var days = Math.floor(diff / (1000 * 60 * 60 * 24));
        var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        var mins = Math.floor((diff / 1000 / 60) % 60);
        var secs = Math.floor((diff / 1000) % 60);
        return 'До Нового года: ' + days + 'д ' + hours + 'ч ' + mins + 'м ' + secs + 'с';
    }

    // Главный компонент Lampa
    function AdventComponent(object) {
        var scroll = new Lampa.Scroll({ mask: true, over: true });
        var html = $('<div class="advent-wrap"></div>');
        var canvas = document.createElement('canvas');
        canvas.className = 'advent-snow-canvas';
        var lastFocusIndex = 0;
        var timerInterval = null;

        // Корректное открытие штатной карточки фильма/сериала Lampa
        function openMovieInLampa(gift) {
            var isTv = gift.type === 'tv';
            var fallbackCard = {
                id: gift.tmdb_id,
                title: isTv ? undefined : gift.title,
                name: isTv ? gift.title : undefined,
                original_title: isTv ? undefined : gift.orig,
                original_name: isTv ? gift.orig : undefined,
                release_date: isTv ? undefined : (gift.year + '-01-01'),
                first_air_date: isTv ? (gift.year + '-01-01') : undefined,
                overview: gift.desc,
                poster_path: gift.poster || '',
                vote_average: parseFloat(gift.rating) || 7.5,
                source: 'tmdb'
            };

            function pushFullActivity(cardData) {
                Lampa.Activity.push({
                    url: '',
                    component: 'full',
                    id: gift.tmdb_id,
                    method: isTv ? 'tv' : 'movie',
                    card: cardData,
                    source: 'tmdb'
                });
            }

            // Пытаемся загрузить полную карточку через внутренний API Lampa TMDB, при ошибке используем fallbackCard
            if (Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb) {
                Lampa.Api.sources.tmdb.get((isTv ? 'tv/' : 'movie/') + gift.tmdb_id, {}, function (data) {
                    if (data && data.id) {
                        data.source = 'tmdb';
                        pushFullActivity(data);
                    } else {
                        pushFullActivity(fallbackCard);
                    }
                }, function () {
                    pushFullActivity(fallbackCard);
                });
            } else {
                pushFullActivity(fallbackCard);
            }
        }

        // Модальное окно открытого подарка с изолированным контроллером пульта
        function showGiftModal(gift, badgeText) {
            var overlay = $('<div class="advent-modal-overlay"></div>');
            var modal = $('<div class="advent-modal">\
                <div style="font-size:13px;color:#4ade80;font-weight:700;margin-bottom:6px;">' + (badgeText || ('🎁 ДЕНЬ ' + gift.day + ' • ПОДАРОК ОТКРЫТ')) + '</div>\
                <h2>' + gift.title + ' (' + gift.year + ')</h2>\
                <div style="font-size:13px;color:#ffd166;">★ ' + gift.rating + ' • ' + gift.genre + '</div>\
                <p>' + gift.desc + '</p>\
                <div class="advent-modal-actions">\
                    <div class="advent-btn selector modal-watch">▶ Открыть карточку фильма</div>\
                    <div class="advent-btn selector modal-close">Закрыть</div>\
                </div>\
            </div>');

            overlay.append(modal);
            $('body').append(overlay);

            var btns = modal.find('.selector');
            var modalIdx = 0;

            function setModalFocus(idx) {
                modalIdx = (idx + btns.length) % btns.length;
                Lampa.Controller.collectionFocus(btns[modalIdx], modal);
            }

            function closeModal() {
                overlay.remove();
                bindController();
            }

            btns.eq(0).on('hover:enter click', function () {
                SoundEngine.playClick();
                overlay.remove();
                openMovieInLampa(gift);
            });

            btns.eq(1).on('hover:enter click', function () {
                SoundEngine.playClick();
                closeModal();
            });

            Lampa.Controller.add('advent_modal', {
                toggle: function () {
                    Lampa.Controller.collectionSet(modal);
                    setModalFocus(0);
                },
                left: function () { setModalFocus(modalIdx - 1); },
                right: function () { setModalFocus(modalIdx + 1); },
                up: function () { setModalFocus(modalIdx - 1); },
                down: function () { setModalFocus(modalIdx + 1); },
                back: function () { closeModal(); }
            });
            Lampa.Controller.toggle('advent_modal');
        }

        // Модальное окно настроек плагина
        function showSettingsModal() {
            var overlay = $('<div class="advent-modal-overlay"></div>');
            var modal = $('<div class="advent-modal">\
                <h2>⚙️ Настройки ADVENT CINEMA AI 2026</h2>\
                <div class="advent-settings-row"><span>Режим календаря</span><div class="advent-btn selector set-mode">' + (State.testMode ? '🧪 Тестовый (все дни)' : '🎅 Праздничный (по датам)') + '</div></div>\
                <div class="advent-settings-row"><span>Тема оформления</span><div class="advent-btn selector set-theme">' + (State.theme === 'night' ? '🌌 Ночная сказка' : (State.theme === 'gold' ? '✨ Золотой классик' : '🎄 Северное сияние')) + '</div></div>\
                <div class="advent-settings-row"><span>Снегопад</span><div class="advent-btn selector set-snow">' + (State.snowEnabled ? '❄️ Включен' : 'Выключен') + '</div></div>\
                <div class="advent-settings-row"><span>Новогодняя музыка</span><div class="advent-btn selector set-music">' + (State.musicEnabled ? '🎵 Включена' : 'Выключена') + '</div></div>\
                <div class="advent-settings-row"><span>Звуковые эффекты</span><div class="advent-btn selector set-sound">' + (State.soundEnabled ? '🔊 Включены' : 'Выключены') + '</div></div>\
                <div class="advent-modal-actions" style="margin-top:20px;">\
                    <div class="advent-btn selector set-open-all">🎁 Открыть все 24</div>\
                    <div class="advent-btn selector set-reset">🔄 Сбросить прогресс</div>\
                    <div class="advent-btn selector set-close">Готово</div>\
                </div>\
            </div>');

            overlay.append(modal);
            $('body').append(overlay);

            var btns = modal.find('.selector');
            var sIdx = 0;

            function focusBtn(idx) {
                sIdx = (idx + btns.length) % btns.length;
                Lampa.Controller.collectionFocus(btns[sIdx], modal);
            }

            function refreshModal() {
                overlay.remove();
                render();
                showSettingsModal();
            }

            modal.find('.set-mode').on('hover:enter click', function () {
                State.testMode = !State.testMode;
                State.save();
                SoundEngine.playClick();
                refreshModal();
            });

            modal.find('.set-theme').on('hover:enter click', function () {
                var themes = ['night', 'gold', 'aurora'];
                State.theme = themes[(themes.indexOf(State.theme) + 1) % themes.length];
                State.save();
                SoundEngine.playClick();
                refreshModal();
            });

            modal.find('.set-snow').on('hover:enter click', function () {
                State.snowEnabled = !State.snowEnabled;
                State.save();
                SoundEngine.playClick();
                refreshModal();
            });

            modal.find('.set-music').on('hover:enter click', function () {
                State.musicEnabled = !State.musicEnabled;
                State.save();
                if (State.musicEnabled) SoundEngine.startMusic();
                else SoundEngine.stopMusic();
                refreshModal();
            });

            modal.find('.set-sound').on('hover:enter click', function () {
                State.soundEnabled = !State.soundEnabled;
                State.save();
                if (State.soundEnabled) SoundEngine.playClick();
                refreshModal();
            });

            modal.find('.set-open-all').on('hover:enter click', function () {
                State.openAll();
                SoundEngine.playOpenGift();
                refreshModal();
            });

            modal.find('.set-reset').on('hover:enter click', function () {
                State.resetProgress();
                SoundEngine.playClick();
                refreshModal();
            });

            modal.find('.set-close').on('hover:enter click', function () {
                SoundEngine.playClick();
                overlay.remove();
                bindController();
            });

            Lampa.Controller.add('advent_settings', {
                toggle: function () {
                    Lampa.Controller.collectionSet(modal);
                    focusBtn(sIdx);
                },
                up: function () { focusBtn(sIdx - 1); },
                down: function () { focusBtn(sIdx + 1); },
                left: function () { focusBtn(sIdx - 1); },
                right: function () { focusBtn(sIdx + 1); },
                back: function () {
                    overlay.remove();
                    bindController();
                }
            });
            Lampa.Controller.toggle('advent_settings');
        }

        function render() {
            html.removeClass('theme-night theme-gold theme-aurora').addClass('theme-' + State.theme);
            html.empty();
            html.append(canvas);

            var openedCount = State.opened.length;
            var header = $('<div class="advent-header">\
                <div class="advent-title-box">\
                    <h1>🎄 ADVENT CINEMA AI 2026</h1>\
                    <div class="advent-subtitle">\
                        <span class="advent-brand">★ ANDRPROD</span>\
                        <span>Открыто: <b>' + openedCount + ' / 24</b></span>\
                        <span class="advent-timer">⏱ ' + getCountdownText() + '</span>\
                    </div>\
                </div>\
                <div class="advent-group">\
                    <div class="advent-btn selector btn-ai">🤖 AI Подбор</div>\
                    <div class="advent-btn selector btn-music">' + (State.musicEnabled ? '🎵 Музыка: ВКЛ' : '🎵 Музыка: ВЫКЛ') + '</div>\
                    <div class="advent-btn selector btn-settings">⚙️ Настройки</div>\
                </div>\
            </div>');

            var toolbar = $('<div class="advent-toolbar">\
                <div class="advent-group">\
                    <div class="advent-btn selector filter-btn ' + (State.filter === 'all' ? 'is-active' : '') + '" data-filter="all">Все (24)</div>\
                    <div class="advent-btn selector filter-btn ' + (State.filter === 'movie' ? 'is-active' : '') + '" data-filter="movie">🎬 Фильмы</div>\
                    <div class="advent-btn selector filter-btn ' + (State.filter === 'cartoon' ? 'is-active' : '') + '" data-filter="cartoon">🧸 Мультфильмы</div>\
                    <div class="advent-btn selector filter-btn ' + (State.filter === 'tv' ? 'is-active' : '') + '" data-filter="tv">📺 Сериалы</div>\
                </div>\
                <div class="advent-group">\
                    <div class="advent-btn selector btn-mode-quick">' + (State.testMode ? '🧪 Тестовый режим' : '🎅 Праздничный режим') + '</div>\
                </div>\
            </div>');

            header.find('.btn-ai').on('hover:enter click', function () {
                SoundEngine.playOpenGift();
                var pool = GIFTS_DATA.filter(function (g) {
                    return State.filter === 'all' || g.category === State.filter;
                });
                var pick = pool[Math.floor(Math.random() * pool.length)];
                State.markOpened(pick.day);
                render();
                bindController();
                showGiftModal(pick, '🤖 AI РЕКОМЕНДАЦИЯ • ДЕНЬ ' + pick.day);
            });

            header.find('.btn-music').on('hover:enter click', function () {
                State.musicEnabled = !State.musicEnabled;
                State.save();
                if (State.musicEnabled) SoundEngine.startMusic();
                else SoundEngine.stopMusic();
                render();
                bindController();
            });

            header.find('.btn-settings').on('hover:enter click', function () {
                SoundEngine.playClick();
                showSettingsModal();
            });

            toolbar.find('.filter-btn').on('hover:enter click', function () {
                State.filter = $(this).data('filter');
                State.save();
                SoundEngine.playClick();
                lastFocusIndex = 0;
                render();
                bindController();
            });

            toolbar.find('.btn-mode-quick').on('hover:enter click', function () {
                State.testMode = !State.testMode;
                State.save();
                SoundEngine.playClick();
                Lampa.Noty.show(State.testMode ? 'Тестовый режим: доступны все 24 подарка' : 'Праздничный режим: открытие строго по дням декабря');
                render();
                bindController();
            });

            var grid = $('<div class="advent-grid"></div>');
            var tmdbImgBase = (Lampa.TMDB && Lampa.TMDB.image) ? Lampa.TMDB.image('t/p/w342') : 'https://image.tmdb.org/t/p/w342';

            var filteredList = GIFTS_DATA.filter(function (gift) {
                return State.filter === 'all' || gift.category === State.filter;
            });

            filteredList.forEach(function (gift) {
                var unlocked = State.isDayUnlocked(gift.day);
                var opened = State.isDayOpened(gift.day);

                var card = $('<div class="advent-card selector ' + (opened ? 'opened' : '') + ' ' + (!unlocked ? 'locked' : '') + '"></div>');

                if (opened && gift.poster) {
                    card.css('background-image', 'url("' + tmdbImgBase + gift.poster + '")');
                    card.append('<div class="advent-card-shade"></div>');
                }

                var statusBadge = opened ? ('★ ' + gift.rating) : (unlocked ? '🎁 Открыть' : '🔒 ' + gift.day + ' дек.');
                var bodyHtml = opened
                    ? '<div class="advent-movie-title">' + gift.title + '</div><div class="advent-movie-meta">' + gift.year + ' • ' + (gift.type === 'tv' ? 'Сериал' : (gift.category === 'cartoon' ? 'Мультфильм' : 'Фильм')) + '</div>'
                    : '<div class="advent-gift-icon">' + (unlocked ? '🎁' : '❄️') + '</div><div class="advent-movie-meta" style="text-align:center;">' + (unlocked ? 'Нажмите для открытия' : 'Откроется ' + gift.day + ' дек.') + '</div>';

                card.append('\
                    <div class="advent-card-top">\
                        <span class="advent-day-num">' + (gift.day < 10 ? '0' + gift.day : gift.day) + '</span>\
                        <span class="advent-badge">' + statusBadge + '</span>\
                    </div>\
                    <div class="advent-card-body">' + bodyHtml + '</div>\
                ');

                card.on('hover:enter click', function () {
                    if (!unlocked) {
                        SoundEngine.playLocked();
                        Lampa.Noty.show('Подарок №' + gift.day + ' откроется ' + gift.day + ' декабря! Переключите режим вверху для предпросмотра.');
                        return;
                    }
                    if (!opened) {
                        State.markOpened(gift.day);
                        SoundEngine.playOpenGift();
                        render();
                        bindController();
                        showGiftModal(gift);
                    } else {
                        SoundEngine.playClick();
                        showGiftModal(gift);
                    }
                });

                grid.append(card);
            });

            html.append(header);
            html.append(toolbar);
            html.append(grid);

            // Привязка сохранения индекса фокуса ко всем интерактивным элементам
            var selectors = html.find('.selector');
            selectors.each(function (index) {
                var el = $(this);
                el.on('hover:focus', function () {
                    lastFocusIndex = index;
                    scroll.update(el, true);
                });
            });
        }

        function bindController() {
            var container = scroll.render();
            Lampa.Controller.add('content', {
                toggle: function () {
                    Lampa.Controller.collectionSet(container);
                    var selectors = container.find('.selector');
                    if (selectors.length) {
                        var safeIdx = Math.min(lastFocusIndex, selectors.length - 1);
                        Lampa.Controller.collectionFocus(selectors[safeIdx], container);
                    }
                },
                left: function () {
                    if (Navigator.canmove('left')) Navigator.move('left');
                    else Lampa.Controller.toggle('menu');
                },
                right: function () {
                    Navigator.move('right');
                },
                up: function () {
                    if (Navigator.canmove('up')) Navigator.move('up');
                    else Lampa.Controller.toggle('head');
                },
                down: function () {
                    Navigator.move('down');
                },
                back: function () {
                    SoundEngine.stopMusic();
                    Lampa.Activity.backward();
                }
            });
            Lampa.Controller.toggle('content');
        }

        this.create = function () {
            State.load();
            injectStyles();
            render();
            scroll.append(html);
            startSnowfall(canvas);
            if (State.musicEnabled) SoundEngine.startMusic();

            timerInterval = setInterval(function () {
                html.find('.advent-timer').text('⏱ ' + getCountdownText());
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
            SoundEngine.stopMusic();
        };

        this.stop = function () {
            SoundEngine.stopMusic();
        };

        this.destroy = function () {
            if (timerInterval) clearInterval(timerInterval);
            SoundEngine.stopMusic();
            scroll.destroy();
            html.remove();
        };
    }

    // Регистрация в манифесте и главном меню Lampa
    function registerMenuItem() {
        var menuList = $('.menu .menu__list').eq(0);
        if (!menuList.length || menuList.find('[data-action="' + PLUGIN_ID + '"]').length) return;

        var menuButton = $('<li class="menu__item selector" data-action="' + PLUGIN_ID + '">\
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

        menuButton.on('hover:enter click', function () {
            Lampa.Activity.push({
                url: '',
                title: 'ADVENT CINEMA AI 2026',
                component: PLUGIN_ID,
                page: 1
            });
        });

        menuList.append(menuButton);
    }

    function initPlugin() {
        if (Lampa.Manifest && Lampa.Manifest.plugins) {
            Lampa.Manifest.plugins = Lampa.Manifest.plugins || [];
            Lampa.Manifest.plugins.push({
                type: 'other',
                version: '2.0.0',
                name: 'ADVENT CINEMA AI 2026',
                description: 'Новогодний адвент-календарь фильмов, мультфильмов и сериалов от ANDRPROD',
                component: PLUGIN_ID
            });
        }

        Lampa.Component.add(PLUGIN_ID, AdventComponent);
        registerMenuItem();

        // Подстраховка при перерисовке меню Lampa
        Lampa.Listener.follow('menu', function (e) {
            if (e.type === 'end') registerMenuItem();
        });
    }

    if (window.appready) {
        initPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') {
                initPlugin();
            }
        });
    }
})();
