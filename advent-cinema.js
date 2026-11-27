(function () {
    'use strict';

    if (window.advent_cinema_2026_v3) return;
    window.advent_cinema_2026_v3 = true;

    var PLUGIN_ID = 'advent_cinema_2026';
    var STORAGE_KEY = 'advent_cinema_2026_v3_data';

    // База 24 тематических дней (каждый день содержит подборку из 3 фильмов/мультфильмов/сериалов с TMDB ID)
    var DAYS_DATA = [
        {
            day: 1,
            category: 'movie',
            theme: 'Комедии новогоднего вечера',
            desc: 'Искромётные праздничные комедии, с которых идеально начинать зимний марафон.',
            movies: [
                { tmdb_id: 771, type: 'movie', title: 'Один дома', orig: 'Home Alone', year: 1990, rating: '8.3', poster: '/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', desc: 'Восьмилетний Кевин остаётся один в огромном доме на Рождество и даёт отпор грабителям.' },
                { tmdb_id: 10719, type: 'movie', title: 'Эльф', orig: 'Elf', year: 2003, rating: '7.0', poster: '/oOleziEempUPu96jkGs0Pj6tKxj.jpg', desc: 'Человек, воспитанный эльфами Санты, отправляется в Нью-Йорк искать своего отца.' },
                { tmdb_id: 5825, type: 'movie', title: 'Рождественские каникулы', orig: 'National Lampoon\'s Christmas Vacation', year: 1989, rating: '7.5', poster: '/gL8ZDtAy8vO95aAnv1H5CR4CGMA.jpg', desc: 'Кларк Гризвольд мечтает устроить идеальное семейное Рождество, но всё идёт наперекосяк.' }
            ]
        },
        {
            day: 2,
            category: 'cartoon',
            theme: 'Зимняя анимационная магия',
            desc: 'Трогательные и волшебные мультфильмы для уютного семейного вечера.',
            movies: [
                { tmdb_id: 508965, type: 'movie', title: 'Клаус', orig: 'Klaus', year: 2019, rating: '8.2', poster: '/q125RHUDgR4gjwh1QkfYuJLYkL.jpg', desc: 'История дружбы ленивого почтальона и загадочного мастера игрушек на крайнем севере.' },
                { tmdb_id: 109445, type: 'movie', title: 'Холодное сердце', orig: 'Frozen', year: 2013, rating: '7.4', poster: '/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg', desc: 'Принцесса Анна и снеговик Олаф отправляются в горы спасать королевство от вечной зимы.' },
                { tmdb_id: 81188, type: 'movie', title: 'Хранители снов', orig: 'Rise of the Guardians', year: 2012, rating: '7.3', poster: '/s3kc00ekbvNMchkZR0QaHFCAZB4.jpg', desc: 'Санта-Клаус, Ледяной Джек и Пасхальный Кролик объединяются против Кромешника.' }
            ]
        },
        {
            day: 3,
            category: 'movie',
            theme: 'Романтика под бой курантов',
            desc: 'Тёплые истории о любви, случайных встречах и новогодних чудесах.',
            movies: [
                { tmdb_id: 1581, type: 'movie', title: 'Отпуск по обмену', orig: 'The Holiday', year: 2006, rating: '7.1', poster: '/6fbqG49badxtLpJGslEy5kvAH2vi.jpg', desc: 'Две женщины из Англии и США меняются домами на праздники и обретают любовь.' },
                { tmdb_id: 508, type: 'movie', title: 'Реальная любовь', orig: 'Love Actually', year: 2003, rating: '7.6', poster: '/7QPeVsr9rcFU9Gl90yg0gWjpNmS.jpg', desc: 'Девять переплетающихся историй любви в предрождественском Лондоне.' },
                { tmdb_id: 549053, type: 'movie', title: 'Рождество на двоих', orig: 'Last Christmas', year: 2019, rating: '6.5', poster: '/kGvDNk2402b0d.jpg', desc: 'Девушка, работающая эльфом в рождественском магазине, встречает загадочного незнакомца.' }
            ]
        },
        {
            day: 4,
            category: 'movie',
            theme: 'Фильмы про Санта-Клауса',
            desc: 'Добрые, смешные и волшебные фильмы о Санте, Рождестве и настоящих чудесах.',
            movies: [
                { tmdb_id: 771, type: 'movie', title: 'Один дома', orig: 'Home Alone', year: 1990, rating: '8.3', poster: '/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', desc: 'Легендарная рождественская история о находчивом мальчике Кевине Маккаллистере.' },
                { tmdb_id: 360920, type: 'movie', title: 'Гринч', orig: 'The Grinch', year: 2018, rating: '6.8', poster: '/stAu0oFieXFopeQwHfKU24o2b0d.jpg', desc: 'Зелёный ворчун решает похитить Рождество, но встречает самую добрую девочку Ктограда.' },
                { tmdb_id: 5255, type: 'movie', title: 'Полярный экспресс', orig: 'The Polar Express', year: 2004, rating: '6.7', poster: '/eOoCzH0MqeGr2taUZO4SwG416PF.jpg', desc: 'Волшебное ночное путешествие на поезде сквозь снега прямо на Северный полюс.' }
            ]
        },
        {
            day: 5,
            category: 'tv',
            theme: 'Новогодние сериалы и спецвыпуски',
            desc: 'Атмосферные зимние сериалы, от которых невозможно оторваться.',
            movies: [
                { tmdb_id: 88329, type: 'tv', title: 'Соколиный глаз', orig: 'Hawkeye', year: 2021, rating: '7.5', poster: '/pqzjCxPVc9TkVgGRWeAoMmyqkZV.jpg', desc: 'Предновогодние приключения Клинта Бартона и Кейт Бишоп в заснеженном Нью-Йорке.' },
                { tmdb_id: 111837, type: 'tv', title: 'Дэш и Лили', orig: 'Dash & Lily', year: 2020, rating: '7.5', poster: '/32234.jpg', desc: 'Романтический квест по праздничному Нью-Йорку через красный блокнот.' },
                { tmdb_id: 95479, type: 'tv', title: 'Клаус: Тайны Северного полюса', orig: 'The Santa Clauses', year: 2022, rating: '6.8', poster: '/95479.jpg', desc: 'Скотт Кэлвин ищет достойного преемника на роль Санта-Клауса.' }
            ]
        },
        {
            day: 6,
            category: 'movie',
            theme: 'Зимний экшн и приключения',
            desc: 'Динамичные боевики и триллеры, действие которых разворачивается в канун Рождества.',
            movies: [
                { tmdb_id: 562, type: 'movie', title: 'Крепкий орешек', orig: 'Die Hard', year: 1988, rating: '8.2', poster: '/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg', desc: 'Джон Макклейн вступает в схватку с террористами в небоскрёбе в сочельник.' },
                { tmdb_id: 502356, type: 'movie', title: 'Жестокая ночь', orig: 'Violent Night', year: 2022, rating: '6.7', poster: '/1XSYOP0JjjyMz1irihvWywro82r.jpg', desc: 'Настоящий Санта спасает богатую семью от банды наёмников.' },
                { tmdb_id: 941, type: 'movie', title: 'Смертельное оружие', orig: 'Lethal Weapon', year: 1987, rating: '7.6', poster: '/fUt4232.jpg', desc: 'Классический полицейский боевик на фоне рождественского Лос-Анджелеса.' }
            ]
        },
        {
            day: 7,
            category: 'cartoon',
            theme: 'Секретная служба Санты',
            desc: 'Увлекательные мультфильмы о том, как устроена доставка подарков по всему миру.',
            movies: [
                { tmdb_id: 51052, type: 'movie', title: 'Секретная служба Санта-Клауса', orig: 'Arthur Christmas', year: 2011, rating: '7.1', poster: '/y8e4201053151052.jpg', desc: 'Младший сын Санты отправляется в срочную миссию ради одного забытого подарка.' },
                { tmdb_id: 17979, type: 'movie', title: 'Рождественская история', orig: 'A Christmas Carol', year: 2009, rating: '6.8', poster: '/tVaE6230820611081523915.jpg', desc: 'Викторианская сказка о скупом Скрудже и трёх духах Рождества.' },
                { tmdb_id: 13631, type: 'movie', title: 'Снеговик', orig: 'The Snowman', year: 1982, rating: '8.2', poster: '/13631.jpg', desc: 'Волшебная анимационная классика о мальчике и ожившем снеговике.' }
            ]
        },
        {
            day: 8,
            category: 'movie',
            theme: 'Волшебные миры и фэнтези',
            desc: 'Заснеженные королевства, магия и сказочные путешествия.',
            movies: [
                { tmdb_id: 671, type: 'movie', title: 'Гарри Поттер и философский камень', orig: 'Harry Potter 1', year: 2001, rating: '7.9', poster: '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg', desc: 'Первое волшебное Рождество Гарри в заснеженном замке Хогвартс.' },
                { tmdb_id: 411, type: 'movie', title: 'Хроники Нарнии: Лев, колдунья и волшебный шкаф', orig: 'The Chronicles of Narnia', year: 2005, rating: '6.9', poster: '/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg', desc: 'Дети попадают в сказочную Нарнию, скованную вечной зимой Белой Колдуньи.' },
                { tmdb_id: 2268, type: 'movie', title: 'Золотой компас', orig: 'The Golden Compass', year: 2007, rating: '6.1', poster: '/2268.jpg', desc: 'Путешествие на крайний север в компании бронированных белых медведей.' }
            ]
        },
        {
            day: 9,
            category: 'movie',
            theme: 'Второй шанс на чудо',
            desc: 'Фильмы о том, как одна зимняя ночь способна изменить судьбу.',
            movies: [
                { tmdb_id: 5994, type: 'movie', title: 'Семьянин', orig: 'The Family Man', year: 2000, rating: '6.8', poster: '/5994.jpg', desc: 'Успешный финансист просыпается в рождественское утро в другой жизни.' },
                { tmdb_id: 1585, type: 'movie', title: 'Эта замечательная жизнь', orig: 'It\'s a Wonderful Life', year: 1946, rating: '8.6', poster: '/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg', desc: 'Ангел-хранитель показывает отчаявшемуся человеку, каким был бы мир без него.' },
                { tmdb_id: 11881, type: 'movie', title: 'Чудо на 34-й улице', orig: 'Miracle on 34th Street', year: 1994, rating: '6.6', poster: '/f11881.jpg', desc: 'Трогательная история о вере в настоящего Санта-Клауса в большом городе.' }
            ]
        },
        {
            day: 10,
            category: 'movie',
            theme: 'Приключения в Нью-Йорке',
            desc: 'Огни Манхэттена, каток у Рокфеллер-центра и новогодняя суета.',
            movies: [
                { tmdb_id: 772, type: 'movie', title: 'Один дома 2: Затерянный в Нью-Йорке', orig: 'Home Alone 2', year: 1992, rating: '6.8', poster: '/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg', desc: 'Кевин снова путает рейсы и оказывается один в рождественском Нью-Йорке.' },
                { tmdb_id: 527435, type: 'movie', title: 'Рождественские хроники', orig: 'The Christmas Chronicles', year: 2018, rating: '7.0', poster: '/527435.jpg', desc: 'Брат и сестра помогают Санте спасти Рождество после аварии саней.' },
                { tmdb_id: 296100, type: 'movie', title: 'Ночь перед Рождеством', orig: 'The Night Before', year: 2015, rating: '6.4', poster: '/296100.jpg', desc: 'Трое лучших друзей отправляются на легендарную вечеринку в сочельник.' }
            ]
        },
        {
            day: 11,
            category: 'cartoon',
            theme: 'Зимние сказки для всей семьи',
            desc: 'Добрый юмор и праздничное настроение для детей и взрослых.',
            movies: [
                { tmdb_id: 330457, type: 'movie', title: 'Холодное сердце 2', orig: 'Frozen II', year: 2019, rating: '7.2', poster: '/mINJaa34MtknCYl5AjtNJzWj8cD.jpg', desc: 'Эльза и Анна отправляются в зачарованный лес раскрыть тайну древней магии.' },
                { tmdb_id: 9479, type: 'movie', title: 'Кошмар перед Рождеством', orig: 'The Nightmare Before Christmas', year: 1993, rating: '7.8', poster: '/oQffRNjK8e19rF7xVYEN8ew0j7b.jpg', desc: 'Джек Скеллингтон решает устроить собственный праздник Рождества.' },
                { tmdb_id: 425, type: 'movie', title: 'Ледниковый период', orig: 'Ice Age', year: 2002, rating: '7.4', poster: '/gLhHHZUzeseRXShoDyC4VqLgsNv.jpg', desc: 'Незабываемое приключение мамонта, ленивца и саблезубого тигра среди льдов.' }
            ]
        },
        {
            day: 12,
            category: 'movie',
            theme: 'Тайны заснеженных отелей',
            desc: 'Детективы и загадки в отрезанных снегопадом особняках и поездах.',
            movies: [
                { tmdb_id: 392044, type: 'movie', title: 'Убийство в Восточном экспрессе', orig: 'Murder on the Orient Express', year: 2017, rating: '6.7', poster: '/kc2g1c0.jpg', desc: 'Эркюль Пуаро расследует загадочное преступление в застрявшем в снегах поезде.' },
                { tmdb_id: 546554, type: 'movie', title: 'Достать ножи', orig: 'Knives Out', year: 2019, rating: '7.9', poster: '/pThyQovXQrw2m0s9x82twj48Jq4.jpg', desc: 'Ироничный детектив в старинном осенне-зимнем поместье.' },
                { tmdb_id: 1933, type: 'movie', title: '8 женщин', orig: '8 Femmes', year: 2002, rating: '7.1', poster: '/1933.jpg', desc: 'Музыкальный детектив в занесённом снегом французском особняке.' }
            ]
        },
        {
            day: 13,
            category: 'tv',
            theme: 'Уютные сериалы для каникул',
            desc: 'Лёгкие и душевные сериалы под какао и мандарины.',
            movies: [
                { tmdb_id: 97546, type: 'tv', title: 'Тед Лассо', orig: 'Ted Lasso', year: 2020, rating: '8.5', poster: '/5fhZdwP1DVJ0FyVH6vrFdHwpXIn.jpg', desc: 'Самый добрый сериал последних лет с потрясающей рождественской серией.' },
                { tmdb_id: 1668, type: 'tv', title: 'Друзья (Новогодние выпуски)', orig: 'Friends', year: 1994, rating: '8.4', poster: '/f496cm9enuEsZkSPzCwnTESEK5s.jpg', desc: 'Культовые праздничные эпизоды любимой шестёрки из Нью-Йорка.' },
                { tmdb_id: 2316, type: 'tv', title: 'Офис (Рождественские вечеринки)', orig: 'The Office', year: 2005, rating: '8.6', poster: '/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg', desc: 'Легендарный Тайный Санта в филиале Dunder Mifflin.' }
            ]
        },
        {
            day: 14,
            category: 'movie',
            theme: 'Снежные вершины и экстрим',
            desc: 'Горы, лыжи, сноуборд и невероятные зимние пейзажи.',
            movies: [
                { tmdb_id: 116745, type: 'movie', title: 'Невероятная жизнь Уолтера Митти', orig: 'The Secret Life of Walter Mitty', year: 2013, rating: '7.2', poster: '/tY6ypjKOOtLjUjAUXY1LR0w0.jpg', desc: 'Путешествие сквозь льды Гренландии, Исландию и Гималаи.' },
                { tmdb_id: 253412, type: 'movie', title: 'Эверест', orig: 'Everest', year: 2015, rating: '6.8', poster: '/253412.jpg', desc: 'Захватывающая история покорения высочайшей снежной вершины мира.' },
                { tmdb_id: 87492, type: 'movie', title: 'Замёрзшие', orig: 'Frozen', year: 2010, rating: '6.0', poster: '/87492.jpg', desc: 'Трое друзей застревают на горнолыжном подъёмнике перед закрытием курорта.' }
            ]
        },
        {
            day: 15,
            category: 'movie',
            theme: 'Чёрный юмор под ёлкой',
            desc: 'Дерзкие комедии для тех, кто устал от приторных открыток.',
            movies: [
                { tmdb_id: 10147, type: 'movie', title: 'Плохой Санта', orig: 'Bad Santa', year: 2003, rating: '7.0', poster: '/rfCl6252.jpg', desc: 'Циничный грабитель в костюме Санты встречает мальчика, который меняет его жизнь.' },
                { tmdb_id: 376660, type: 'movie', title: 'Новогодний корпоратив', orig: 'Office Christmas Party', year: 2016, rating: '5.8', poster: '/376660.jpg', desc: 'Чтобы спасти филиал от закрытия, сотрудники закатывают эпическую вечеринку.' },
                { tmdb_id: 431580, type: 'movie', title: 'Здравствуй, папа, Новый год! 2', orig: 'Daddy\'s Home 2', year: 2017, rating: '6.3', poster: '/431580.jpg', desc: 'Два отца и два деда пытаются провести идеальное совместное Рождество.' }
            ]
        },
        {
            day: 16,
            category: 'cartoon',
            theme: 'Золотая классика анимации',
            desc: 'Мультфильмы, согревающие сердце в любой мороз.',
            movies: [
                { tmdb_id: 9444, type: 'movie', title: 'Анастасия', orig: 'Anastasia', year: 1997, rating: '7.6', poster: '/9444.jpg', desc: 'Волшебная зимняя сказка с незабываемой музыкой и атмосферой Петербурга.' },
                { tmdb_id: 21032, type: 'movie', title: 'Балто', orig: 'Balto', year: 1995, rating: '7.3', poster: '/21032.jpg', desc: 'Легендарный пёс сквозь арктическую пургу доставляет лекарство в заснеженный Ном.' },
                { tmdb_id: 10545, type: 'movie', title: 'Красавица и Чудовище: Чудесное Рождество', orig: 'Beauty and the Beast: The Enchanted Christmas', year: 1997, rating: '6.3', poster: '/10545.jpg', desc: 'Белль возвращает радость праздника в заколдованный зимний замок.' }
            ]
        },
        {
            day: 17,
            category: 'movie',
            theme: 'Королевское Рождество',
            desc: 'Дворцы, балы, заснеженная Европа и праздничные интриги.',
            movies: [
                { tmdb_id: 484468, type: 'movie', title: 'Принц на Рождество', orig: 'A Christmas Prince', year: 2017, rating: '6.1', poster: '/484468.jpg', desc: 'Молодая журналистка отправляется в сказочную Алдовию написать репортаж о принце.' },
                { tmdb_id: 557940, type: 'movie', title: 'На месте принцессы', orig: 'The Princess Switch', year: 2018, rating: '6.3', poster: '/557940.jpg', desc: 'Кондитер из Чикаго и герцогиня меняются местами перед Рождеством.' },
                { tmdb_id: 643586, type: 'movie', title: 'Рыцарь перед Рождеством', orig: 'The Knight Before Christmas', year: 2019, rating: '6.0', poster: '/643586.jpg', desc: 'Средневековый рыцарь переносится в современный заснеженный Огайо.' }
            ]
        },
        {
            day: 18,
            category: 'movie',
            theme: 'Сказки для взрослых и детей',
            desc: 'Необычные и трогательные истории о магии зимы.',
            movies: [
                { tmdb_id: 162, type: 'movie', title: 'Эдвард Руки-ножницы', orig: 'Edward Scissorhands', year: 1990, rating: '7.7', poster: '/1RFIbuW9Z3eN9USl2FjarHD2pZv.jpg', desc: 'Волшебная притча Тима Бёртона о том, откуда в тихом городке появился снегопад.' },
                { tmdb_id: 438695, type: 'movie', title: 'Мальчик по имени Рождество', orig: 'A Boy Called Christmas', year: 2021, rating: '6.8', poster: '/1sRejtiHOFvGG50.jpg', desc: 'Юный Николас отправляется на поиски легендарной деревни эльфов Эльфхельм.' },
                { tmdb_id: 426543, type: 'movie', title: 'Щелкунчик и Четыре королевства', orig: 'The Nutcracker and the Four Realms', year: 2018, rating: '6.1', poster: '/426543.jpg', desc: 'Клара попадает в таинственный параллельный мир в канун Рождества.' }
            ]
        },
        {
            day: 19,
            category: 'tv',
            theme: 'Зимние детективы и мистика',
            desc: 'Захватывающие сериалы со снежной атмосферой и тайнами.',
            movies: [
                { tmdb_id: 60622, type: 'tv', title: 'Фарго', orig: 'Fargo', year: 2014, rating: '8.4', poster: '/6U9CPeD8obHzweikFhiLhpc7YBT.jpg', desc: 'Культовая криминальная антология на фоне бескрайних снегов Миннесоты.' },
                { tmdb_id: 19885, type: 'tv', title: 'Шерлок', orig: 'Sherlock', year: 2010, rating: '8.5', poster: '/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg', desc: 'Британская классика с легендарными рождественскими и зимними сериями.' },
                { tmdb_id: 57243, type: 'tv', title: 'Доктор Кто (Рождественские выпуски)', orig: 'Doctor Who', year: 2005, rating: '7.9', poster: '/4edFyasGEMkH485.jpg', desc: 'Путешествия во времени и пространстве в самый волшебный вечер года.' }
            ]
        },
        {
            day: 20,
            category: 'movie',
            theme: 'Семейные хиты 90-х',
            desc: 'Ностальгическое кино детства с ламповой рождественской атмосферой.',
            movies: [
                { tmdb_id: 9279, type: 'movie', title: 'Подарок на Рождество', orig: 'Jingle All the Way', year: 1996, rating: '6.0', poster: '/9279.jpg', desc: 'Арнольд Шварценеггер в безумной гонке за последней игрушкой Турбомена.' },
                { tmdb_id: 11395, type: 'movie', title: 'Санта-Клаус', orig: 'The Santa Clause', year: 1994, rating: '6.5', poster: '/11395.jpg', desc: 'Обычный продавец игрушек случайно занимает место самого Санта-Клауса.' },
                { tmdb_id: 2064, type: 'movie', title: 'Пока ты спал', orig: 'While You Were Sleeping', year: 1995, rating: '7.0', poster: '/2064.jpg', desc: 'Тёплая рождественская мелодрама о девушке с чикагской станции метро.' }
            ]
        },
        {
            day: 21,
            category: 'cartoon',
            theme: 'Короткий метр и праздничное настроение',
            desc: 'Яркие анимационные истории для создания предновогоднего чуда.',
            movies: [
                { tmdb_id: 460793, type: 'movie', title: 'Олаф и холодное приключение', orig: 'Olaf\'s Frozen Adventure', year: 2017, rating: '6.5', poster: '/460793.jpg', desc: 'Снеговик Олаф собирает лучшие праздничные традиции для Анны и Эльзы.' },
                { tmdb_id: 50601, type: 'movie', title: 'Праздник Кунг-фу Панды', orig: 'Kung Fu Panda Holiday', year: 2010, rating: '6.9', poster: '/50601.jpg', desc: 'По пытается совместить долг Воина Дракона и семейный зимний пир.' },
                { tmdb_id: 13394, type: 'movie', title: 'Шрек Мороз, Зелёный нос', orig: 'Shrek the Halls', year: 2007, rating: '6.4', poster: '/13394.jpg', desc: 'Шрек впервые готовит настоящее Рождество для Фионы и своих малышей.' }
            ]
        },
        {
            day: 22,
            category: 'movie',
            theme: 'Музыка и танцы в снегу',
            desc: 'Яркие мюзиклы и фильмы с лучшими новогодними саундтреками.',
            movies: [
                { tmdb_id: 8012, type: 'movie', title: 'Дрянные девчонки (Jingle Bell Rock)', orig: 'Mean Girls', year: 2004, rating: '7.2', poster: '/fXm3jt4.jpg', desc: 'Культовый рождественский танец и школьная комедия на все времена.' },
                { tmdb_id: 956879, type: 'movie', title: 'В духе Рождества', orig: 'Spirited', year: 2022, rating: '6.9', poster: '/h3zAzmut.jpg', desc: 'Музыкальная комедия с Райаном Рейнольдсом и Уиллом Ферреллом.' },
                { tmdb_id: 13368, type: 'movie', title: 'Светлое Рождество', orig: 'White Christmas', year: 1954, rating: '7.4', poster: '/13368.jpg', desc: 'Бессмертная музыкальная классика с легендарной песней White Christmas.' }
            ]
        },
        {
            day: 23,
            category: 'movie',
            theme: 'Предновогодний марафон чудес',
            desc: 'Фильмы, которые дарят ощущение приближающейся главной ночи года.',
            movies: [
                { tmdb_id: 624860, type: 'movie', title: 'Рождественские хроники 2', orig: 'The Christmas Chronicles 2', year: 2020, rating: '6.4', poster: '/6sG0kbEvAi3RRLcGGU5h8l3qWEa.jpg', desc: 'Новое приключение на Северном полюсе с Сантой и миссис Клаус.' },
                { tmdb_id: 728791, type: 'movie', title: 'Пара на праздники', orig: 'Holidate', year: 2020, rating: '6.4', poster: '/728791.jpg', desc: 'Двое одиноких незнакомцев договариваются быть парой на все праздники года.' },
                { tmdb_id: 52014, type: 'movie', title: 'Старый Новый год', orig: 'New Year\'s Eve', year: 2011, rating: '5.9', poster: '/52014.jpg', desc: 'Истории жителей Нью-Йорка в последние часы уходящего года.' }
            ]
        },
        {
            day: 24,
            category: 'movie',
            theme: 'Главный финал — Новогодняя ночь!',
            desc: 'Самые знаковые праздничные шедевры для финала адвент-календаря.',
            movies: [
                { tmdb_id: 1585, type: 'movie', title: 'Эта замечательная жизнь', orig: 'It\'s a Wonderful Life', year: 1946, rating: '8.6', poster: '/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg', desc: 'Главный рождественский фильм в истории кино, наполняющий сердце светом.' },
                { tmdb_id: 771, type: 'movie', title: 'Один дома', orig: 'Home Alone', year: 1990, rating: '8.3', poster: '/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', desc: 'Незаменимая классика, без которой невозможно представить Новый год.' },
                { tmdb_id: 508965, type: 'movie', title: 'Клаус', orig: 'Klaus', year: 2019, rating: '8.2', poster: '/q125RHUDgR4gjwh1QkfYuJLYkL.jpg', desc: 'Современная сказка о том, что один добрый поступок всегда рождает другой.' }
            ]
        }
    ];

    // Звуковой движок (Web Audio API — без внешних mp3 и сетевых ошибок)
    var SoundFX = {
        ctx: null,
        musicTimer: null,
        isMusicPlaying: false,
        init: function () {
            if (!this.ctx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) this.ctx = new AudioCtx();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        },
        tone: function (freq, dur, type, vol, delay) {
            this.init();
            if (!this.ctx) return;
            var t = this.ctx.currentTime + (delay || 0);
            var osc = this.ctx.createOscillator();
            var gain = this.ctx.createGain();
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(vol || 0.06, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + dur);
        },
        click: function () {
            if (!AppState.sound) return;
            this.tone(920, 0.07, 'sine', 0.035, 0);
        },
        locked: function () {
            if (!AppState.sound) return;
            this.tone(240, 0.14, 'triangle', 0.07, 0);
            this.tone(185, 0.22, 'triangle', 0.07, 0.11);
        },
        openGift: function () {
            if (!AppState.sound) return;
            var chord = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            for (var i = 0; i < chord.length; i++) {
                this.tone(chord[i], 0.45, 'sine', 0.08, i * 0.07);
            }
        },
        startMusic: function () {
            var self = this;
            if (this.isMusicPlaying || !AppState.music) return;
            this.init();
            this.isMusicPlaying = true;
            var notes = [
                { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.48 },
                { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.48 },
                { f: 659.25, d: 0.24 }, { f: 783.99, d: 0.24 }, { f: 523.25, d: 0.34 }, { f: 587.33, d: 0.14 }, { f: 659.25, d: 0.75 },
                { f: 698.46, d: 0.24 }, { f: 698.46, d: 0.24 }, { f: 698.46, d: 0.34 }, { f: 698.46, d: 0.14 },
                { f: 698.46, d: 0.24 }, { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.24 }, { f: 659.25, d: 0.24 },
                { f: 659.25, d: 0.24 }, { f: 587.33, d: 0.24 }, { f: 587.33, d: 0.24 }, { f: 659.25, d: 0.24 }, { f: 587.33, d: 0.48 }, { f: 783.99, d: 0.65 }
            ];
            var i = 0;
            function loop() {
                if (!self.isMusicPlaying || !AppState.music) {
                    self.isMusicPlaying = false;
                    return;
                }
                var n = notes[i];
                self.tone(n.f, n.d * 1.15, 'sine', 0.024, 0);
                i = (i + 1) % notes.length;
                self.musicTimer = setTimeout(loop, (n.d * 1000) + (i === 0 ? 1600 : 55));
            }
            loop();
        },
        stopMusic: function () {
            this.isMusicPlaying = false;
            if (this.musicTimer) clearTimeout(this.musicTimer);
        }
    };

    // Состояние приложения и прогресс пользователя
    var AppState = {
        opened: [1, 2, 3],
        favorites: [],
        selectedDay: 4,
        activeNav: 'calendar', // calendar | collections | favorites | settings | about
        collectionFilter: 'all', // all | movie | cartoon | tv
        testMode: false, // false = Праздничный режим, true = Тестовый режим
        snow: true,
        music: false,
        sound: true,
        load: function () {
            try {
                var raw = Lampa.Storage.get(STORAGE_KEY, '');
                if (raw) {
                    var data = typeof raw === 'string' ? JSON.parse(raw) : raw;
                    if (Array.isArray(data.opened)) this.opened = data.opened;
                    if (Array.isArray(data.favorites)) this.favorites = data.favorites;
                    if (typeof data.selectedDay === 'number') this.selectedDay = data.selectedDay;
                    if (typeof data.testMode === 'boolean') this.testMode = data.testMode;
                    if (typeof data.snow === 'boolean') this.snow = data.snow;
                    if (typeof data.music === 'boolean') this.music = data.music;
                    if (typeof data.sound === 'boolean') this.sound = data.sound;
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
                    snow: this.snow,
                    music: this.music,
                    sound: this.sound
                }));
            } catch (e) {}
        },
        isUnlocked: function (day) {
            if (this.testMode) return true;
            var now = new Date();
            var m = now.getMonth();
            var d = now.getDate();
            // В декабре открываются дни <= текущего числа; в январе открыты все; вне сезона — первые 4 дня для демонстрации
            if (m === 11) return d >= day;
            if (m === 0) return true;
            return day <= 4;
        },
        isOpened: function (day) {
            return this.opened.indexOf(day) !== -1;
        },
        markOpened: function (day) {
            if (this.opened.indexOf(day) === -1) {
                this.opened.push(day);
                this.save();
            }
        },
        toggleFavorite: function (movie) {
            var idx = -1;
            for (var i = 0; i < this.favorites.length; i++) {
                if (this.favorites[i].tmdb_id === movie.tmdb_id) {
                    idx = i;
                    break;
                }
            }
            if (idx === -1) this.favorites.push(movie);
            else this.favorites.splice(idx, 1);
            this.save();
            return idx === -1;
        },
        isFavorite: function (tmdbId) {
            for (var i = 0; i < this.favorites.length; i++) {
                if (this.favorites[i].tmdb_id === tmdbId) return true;
            }
            return false;
        }
    };

    // SVG-графика: ночной зимний пейзаж, бант подарка, логотип ANDRPROD с шапкой Санты
    function getWinterBackdropSVG() {
        return '<svg class="ac26-backdrop-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
                '<linearGradient id="ac26Sky" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#030816"/>' +
                    '<stop offset="48%" stop-color="#091d3e"/>' +
                    '<stop offset="100%" stop-color="#11315c"/>' +
                '</linearGradient>' +
                '<radialGradient id="ac26Aurora1" cx="50%" cy="20%" r="55%">' +
                    '<stop offset="0%" stop-color="#00f5a0" stop-opacity="0.34"/>' +
                    '<stop offset="50%" stop-color="#00bbf9" stop-opacity="0.16"/>' +
                    '<stop offset="100%" stop-color="#091d3e" stop-opacity="0"/>' +
                '</radialGradient>' +
                '<radialGradient id="ac26WindowGlow" cx="50%" cy="50%" r="50%">' +
                    '<stop offset="0%" stop-color="#ffdd77" stop-opacity="0.95"/>' +
                    '<stop offset="100%" stop-color="#ff8800" stop-opacity="0"/>' +
                '</radialGradient>' +
                '<linearGradient id="ac26SnowHill" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#cfe4fa"/>' +
                    '<stop offset="45%" stop-color="#8bb3dd"/>' +
                    '<stop offset="100%" stop-color="#4b729f"/>' +
                '</linearGradient>' +
            '</defs>' +
            '<rect width="1920" height="1080" fill="url(#ac26Sky)"/>' +
            '<ellipse class="ac26-aurora-wave" cx="960" cy="180" rx="860" ry="260" fill="url(#ac26Aurora1)"/>' +
            // Далёкие заснеженные горы
            '<path d="M0 640 L260 440 L520 620 L840 410 L1180 610 L1540 420 L1920 630 L1920 1080 L0 1080 Z" fill="#0c2447" opacity="0.75"/>' +
            // Заснеженные холмы
            '<path d="M0 780 Q460 670 980 790 T1920 750 L1920 1080 L0 1080 Z" fill="url(#ac26SnowHill)" opacity="0.45"/>' +
            // Уютный домик слева на холме с тёплыми окнами
            '<g transform="translate(275, 435)">' +
                '<ellipse cx="95" cy="95" rx="130" ry="90" fill="url(#ac26WindowGlow)" opacity="0.35"/>' +
                '<rect x="135" y="-12" width="18" height="38" fill="#2b1b17"/>' +
                '<path d="M132 -12 Q144 -18 156 -12 Z" fill="#eef6ff"/>' +
                '<polygon points="20,45 95,-5 170,45 170,125 20,125" fill="#2a1812"/>' +
                '<path d="M8,50 L95,-12 L182,50 L172,62 L95,7 L18,62 Z" fill="#e6f2ff"/>' +
                '<rect x="52" y="55" width="32" height="32" rx="3" fill="#ffb703" class="ac26-win-flicker"/>' +
                '<line x1="68" y1="55" x2="68" y2="87" stroke="#3d2217" stroke-width="3"/>' +
                '<line x1="52" y1="71" x2="84" y2="71" stroke="#3d2217" stroke-width="3"/>' +
                '<rect x="106" y="55" width="32" height="32" rx="3" fill="#ff9f1c" class="ac26-win-flicker"/>' +
                '<line x1="122" y1="55" x2="122" y2="87" stroke="#3d2217" stroke-width="3"/>' +
                '<line x1="106" y1="71" x2="138" y2="71" stroke="#3d2217" stroke-width="3"/>' +
            '</g>' +
            // Уютный домик справа вдали
            '<g transform="translate(1430, 520) scale(0.85)">' +
                '<ellipse cx="90" cy="85" rx="110" ry="75" fill="url(#ac26WindowGlow)" opacity="0.3"/>' +
                '<polygon points="20,45 90,0 160,45 160,115 20,115" fill="#221512"/>' +
                '<path d="M10,48 L90,-6 L170,48 L162,58 L90,8 L18,58 Z" fill="#dcebfa"/>' +
                '<rect x="55" y="55" width="26" height="26" rx="2" fill="#ffb703" class="ac26-win-flicker"/>' +
                '<rect x="98" y="55" width="26" height="26" rx="2" fill="#ffb703" class="ac26-win-flicker"/>' +
            '</g>' +
            // Силуэты заснеженных елей
            '<g fill="#081a33">' +
                '<polygon points="70,790 120,560 170,790"/>' +
                '<polygon points="150,810 215,520 280,810"/>' +
                '<polygon points="1650,800 1715,530 1780,800"/>' +
                '<polygon points="1750,820 1825,500 1900,820"/>' +
            '</g>' +
            // Нижний сугроб переднего плана
            '<path d="M0 950 Q480 910 960 955 T1920 935 L1920 1080 L0 1080 Z" fill="#d9ebfc"/>' +
            '<path d="M0 990 Q540 965 1100 1000 T1920 980 L1920 1080 L0 1080 Z" fill="#eef6ff"/>' +
            // Старинный фонарь слева внизу с тёплым огоньком
            '<g transform="translate(155, 760)">' +
                '<ellipse cx="55" cy="145" rx="95" ry="95" fill="url(#ac26WindowGlow)" opacity="0.65"/>' +
                '<rect x="49" y="210" width="12" height="75" fill="#1b2230"/>' +
                '<polygon points="22,95 55,68 88,95" fill="#1b2230"/>' +
                '<path d="M20,95 Q55,64 90,95 Z" fill="#ffffff"/>' +
                '<polygon points="28,95 82,95 74,195 36,195" fill="#ffb703" opacity="0.88"/>' +
                '<ellipse cx="55" cy="148" rx="14" ry="24" fill="#fff8d6"/>' +
                '<line x1="28" y1="95" x2="36" y2="195" stroke="#1b2230" stroke-width="4"/>' +
                '<line x1="82" y1="95" x2="74" y2="195" stroke="#1b2230" stroke-width="4"/>' +
                '<line x1="55" y1="95" x2="55" y2="195" stroke="#1b2230" stroke-width="3"/>' +
                '<rect x="32" y="195" width="46" height="10" rx="3" fill="#1b2230"/>' +
            '</g>' +
            // Подарок в сугробе слева внизу (как на референсе)
            '<g transform="translate(22, 895)">' +
                '<rect x="0" y="22" width="125" height="105" rx="10" fill="#a80d22"/>' +
                '<rect x="-6" y="12" width="137" height="22" rx="6" fill="#c9182b"/>' +
                '<rect x="52" y="12" width="20" height="115" fill="#f4b41a"/>' +
                '<rect x="-6" y="62" width="137" height="16" fill="#f4b41a"/>' +
                '<path d="M62 14 C35 -12 18 12 62 16 C106 12 89 -12 62 14 Z" fill="#ffd166"/>' +
                '<path d="M-4 14 Q30 4 62 14 Q94 4 128 14 Q95 22 62 18 Q28 22 -4 14 Z" fill="#ffffff"/>' +
            '</g>' +
        '</svg>';
    }

    // SVG золотого объёмного банта на крышке каждого из 24 подарков
    function getGiftBowSVG() {
        return '<svg class="ac26-gift-bow" viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
                '<linearGradient id="ac26GoldBow" x1="0" y1="0" x2="1" y2="1">' +
                    '<stop offset="0%" stop-color="#fff1a8"/>' +
                    '<stop offset="45%" stop-color="#f7b733"/>' +
                    '<stop offset="100%" stop-color="#b87308"/>' +
                '</linearGradient>' +
            '</defs>' +
            '<path d="M48 26 C24 2, 8 18, 22 29 C32 35, 44 30, 48 26 Z" fill="url(#ac26GoldBow)" stroke="#8a5200" stroke-width="1"/>' +
            '<path d="M52 26 C76 2, 92 18, 78 29 C68 35, 56 30, 52 26 Z" fill="url(#ac26GoldBow)" stroke="#8a5200" stroke-width="1"/>' +
            '<rect x="44" y="20" width="12" height="13" rx="4" fill="#ffd166" stroke="#8a5200" stroke-width="1"/>' +
        '</svg>';
    }

    // SVG шапки Санты на логотипе ANDRPROD
    function getSantaHatSVG() {
        return '<svg class="ac26-santa-hat" viewBox="0 0 140 105" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
                '<linearGradient id="ac26HatRed" x1="0" y1="0" x2="1" y2="1">' +
                    '<stop offset="0%" stop-color="#ff3b4e"/>' +
                    '<stop offset="60%" stop-color="#c91427"/>' +
                    '<stop offset="100%" stop-color="#7d0714"/>' +
                '</linearGradient>' +
            '</defs>' +
            '<path d="M18 66 C26 18, 78 4, 114 38 C126 49, 126 66, 122 76 C112 64, 102 52, 86 52 C58 52, 34 62, 18 66 Z" fill="url(#ac26HatRed)"/>' +
            '<path d="M10 64 Q42 52 84 62 Q92 70 84 78 Q42 70 10 78 Q2 71 10 64 Z" fill="#ffffff"/>' +
            '<circle cx="122" cy="78" r="14" fill="#ffffff"/>' +
        '</svg>';
    }

    // Инъекция CSS стилей (полный редизайн под референс)
    function injectStyles() {
        if (document.getElementById('ac26-styles-v3')) return;
        var css = '\
        .ac26-root { position: relative; width: 100%; min-height: 100vh; overflow: hidden; color: #fff; font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; select-user: none; }\
        .ac26-backdrop-svg { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }\
        .ac26-snow-canvas { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }\
        @keyframes ac26Aurora { 0%, 100% { transform: translateX(-3%) scaleY(1); opacity: 0.85; } 50% { transform: translateX(3%) scaleY(1.12); opacity: 1; } }\
        .ac26-aurora-wave { animation: ac26Aurora 11s ease-in-out infinite; }\
        @keyframes ac26Flicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.78; } }\
        .ac26-win-flicker { animation: ac26Flicker 3.5s ease-in-out infinite; }\
        \
        /* Верхняя гирлянда с мерцающими огоньками */\
        .ac26-garland { position: fixed; top: -4px; left: 0; right: 0; height: 34px; z-index: 3; pointer-events: none; display: flex; justify-content: space-around; padding: 0 30px; }\
        .ac26-bulb { width: 10px; height: 14px; border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%; animation: ac26BulbGlow 2.4s infinite alternate; }\
        .ac26-bulb:nth-child(odd) { background: #ffd166; box-shadow: 0 2px 14px 4px rgba(255, 209, 102, 0.85); margin-top: 8px; }\
        .ac26-bulb:nth-child(even) { background: #ff9f1c; box-shadow: 0 2px 14px 4px rgba(255, 159, 28, 0.85); margin-top: 15px; animation-delay: 1.1s; }\
        @keyframes ac26BulbGlow { 0% { opacity: 0.55; transform: scale(0.92); } 100% { opacity: 1; transform: scale(1.12); } }\
        \
        /* Основной контейнер поверх фона */\
        .ac26-stage { position: relative; z-index: 4; display: flex; flex-direction: column; justify-content: space-between; min-height: 100vh; padding: 18px 34px 20px; box-sizing: border-box; }\
        \
        /* Верхняя шапка: слева лого, по центру ANDRPROD, справа таймер */\
        .ac26-topbar { display: grid; grid-template-columns: 230px 1fr 330px; align-items: start; gap: 16px; margin-bottom: 10px; }\
        .ac26-corner-logo { display: flex; flex-direction: column; align-items: center; width: 145px; padding-top: 6px; text-align: center; }\
        .ac26-corner-logo svg { width: 42px; height: 42px; filter: drop-shadow(0 0 10px rgba(200,235,255,0.8)); }\
        .ac26-corner-logo span { margin-top: 4px; font-size: 15px; font-weight: 800; letter-spacing: 1.5px; line-height: 1.1; color: #f0f7ff; text-shadow: 0 2px 8px rgba(0,0,0,0.8); }\
        \
        /* Центральный заголовок ANDRPROD со снегом и шапкой Санты */\
        .ac26-hero { display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; }\
        .ac26-andrprod-wrap { position: relative; display: inline-block; padding: 4px 16px 0; }\
        .ac26-andrprod-text { font-size: 54px; font-weight: 900; letter-spacing: 3px; line-height: 1; text-transform: uppercase; background: linear-gradient(180deg, #ffffff 0%, #bae0ff 42%, #5ea3e8 78%, #2c66a8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 4px 0 #15365e) drop-shadow(0 8px 18px rgba(0,0,0,0.75)); position: relative; }\
        .ac26-andrprod-snow { position: absolute; top: 1px; left: 14px; right: 14px; height: 14px; background: linear-gradient(180deg, #ffffff 65%, #cde6ff 100%); border-radius: 12px 12px 6px 6px; box-shadow: 0 3px 6px rgba(10,30,60,0.45); pointer-events: none; }\
        .ac26-santa-hat { position: absolute; top: -24px; right: -22px; width: 86px; height: 66px; transform: rotate(8deg); filter: drop-shadow(0 6px 10px rgba(0,0,0,0.6)); pointer-events: none; }\
        .ac26-gold-title { margin-top: 4px; font-size: 25px; font-weight: 900; letter-spacing: 2px; background: linear-gradient(180deg, #fff5c0 0%, #ffd166 50%, #d48c17 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.85)); display: flex; align-items: center; gap: 10px; }\
        .ac26-ribbon { margin-top: 5px; padding: 5px 28px; background: linear-gradient(90deg, rgba(130,12,28,0.15) 0%, #9e1124 18%, #bd172d 50%, #9e1124 82%, rgba(130,12,28,0.15) 100%); border-top: 1px solid rgba(255,215,120,0.45); border-bottom: 1px solid rgba(255,215,120,0.45); font-size: 13px; font-weight: 600; color: #fff7e6; letter-spacing: 0.4px; text-shadow: 0 1px 4px rgba(0,0,0,0.8); }\
        \
        /* Правый блок таймера со снегом на крышке */\
        .ac26-timer-card { position: relative; margin-top: 12px; display: flex; align-items: center; justify-content: space-between; padding: 12px 18px; border-radius: 18px; background: rgba(11, 24, 48, 0.72); border: 1px solid rgba(185, 220, 255, 0.28); backdrop-filter: blur(10px); box-shadow: 0 10px 28px rgba(0,0,0,0.5); }\
        .ac26-timer-card::before { content: ""; position: absolute; top: -7px; left: 10px; right: 10px; height: 12px; background: linear-gradient(180deg, #ffffff 55%, #cce3fa 100%); border-radius: 12px; box-shadow: 0 3px 6px rgba(0,0,0,0.35); }\
        .ac26-timer-col { display: flex; align-items: center; gap: 10px; }\
        .ac26-timer-divider { width: 1px; height: 34px; background: rgba(255,255,255,0.16); }\
        .ac26-timer-lbl { font-size: 11px; color: #b8d0eb; }\
        .ac26-timer-val-gold { font-size: 20px; font-weight: 800; color: #ffd166; letter-spacing: 1px; text-shadow: 0 0 12px rgba(255,209,102,0.45); }\
        .ac26-timer-val-white { font-size: 16px; font-weight: 700; color: #ffffff; }\
        \
        /* Основная 3-колоночная сетка: Меню | 24 Подарка | Панель дня */\
        .ac26-workspace { display: grid; grid-template-columns: 225px 1fr 330px; gap: 22px; align-items: stretch; flex: 1; margin: 4px 0 12px; }\
        \
        /* Левое стеклянное боковое меню */\
        .ac26-sidebar { display: flex; flex-direction: column; justify-content: space-between; padding: 16px 12px; border-radius: 22px; background: rgba(12, 26, 52, 0.68); border: 1px solid rgba(180, 215, 255, 0.22); backdrop-filter: blur(12px); box-shadow: 0 12px 32px rgba(0,0,0,0.45); }\
        .ac26-nav-list { display: flex; flex-direction: column; gap: 8px; }\
        .ac26-nav-item { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; color: #dbeafe; font-size: 15px; font-weight: 600; cursor: pointer; border: 1px solid transparent; transition: all 0.2s ease; }\
        .ac26-nav-item.is-active { background: rgba(255, 209, 102, 0.14); border-color: rgba(255, 209, 102, 0.55); color: #fff; }\
        .ac26-nav-item.focus, .ac26-nav-item:hover { background: linear-gradient(90deg, rgba(255,209,102,0.28), rgba(255,170,40,0.12)); border: 1.5px solid #ffd166; color: #ffffff; box-shadow: 0 0 18px rgba(255,209,102,0.45); transform: translateX(3px); }\
        .ac26-nav-ico { width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; color: #ffd166; }\
        \
        /* Центральная сетка 24 объёмных подарков (6x4) */\
        .ac26-gifts-grid { display: grid; grid-template-columns: repeat(6, 1fr); grid-template-rows: repeat(4, 1fr); gap: 14px 16px; align-items: center; justify-items: center; padding: 6px 4px; }\
        .ac26-gift { position: relative; width: 100%; max-width: 126px; height: 106px; border-radius: 12px; background: linear-gradient(155deg, #d61c33 0%, #9b0b1e 65%, #690512 100%); box-shadow: 0 10px 18px rgba(0,0,0,0.6), inset 0 2px 6px rgba(255,140,150,0.35); cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; transition: transform 0.22s ease, box-shadow 0.22s ease; }\
        /* Крышка коробки */\
        .ac26-gift-lid { position: absolute; top: -4px; left: -4px; right: -4px; height: 22px; border-radius: 8px; background: linear-gradient(180deg, #e6223a 0%, #a80d22 100%); box-shadow: 0 4px 8px rgba(0,0,0,0.45); z-index: 2; }\
        /* Снежная шапочка на крышке подарка */\
        .ac26-gift-snow { position: absolute; top: -7px; left: -2px; right: -2px; height: 11px; background: linear-gradient(180deg, #ffffff 60%, #d4e8ff 100%); border-radius: 10px 10px 5px 5px; z-index: 3; box-shadow: 0 2px 4px rgba(0,0,0,0.25); }\
        /* Золотая лента вертикальная */\
        .ac26-gift-ribbon-v { position: absolute; top: -4px; bottom: 0; left: 50%; width: 16px; transform: translateX(-50%); background: linear-gradient(90deg, #b57b0c 0%, #ffd56b 45%, #fff0b3 55%, #c78810 100%); z-index: 2; box-shadow: 0 0 6px rgba(0,0,0,0.35); }\
        /* Золотой бант сверху */\
        .ac26-gift-bow { position: absolute; top: -24px; left: 50%; transform: translateX(-50%); width: 66px; height: 26px; z-index: 4; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.5)); pointer-events: none; }\
        /* Номер дня */\
        .ac26-gift-num { position: relative; z-index: 5; margin-top: 8px; font-size: 28px; font-weight: 900; color: #fff8e7; text-shadow: 0 2px 6px rgba(60, 5, 10, 0.95), 0 0 12px rgba(255, 209, 102, 0.4); line-height: 1; }\
        /* Замочек на закрытом подарке */\
        .ac26-gift-lock { position: relative; z-index: 5; margin-top: 4px; width: 16px; height: 16px; color: #f8fafc; opacity: 0.92; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.8)); }\
        /* Галочка в кружочке на открытом подарке */\
        .ac26-gift-check { position: absolute; bottom: 7px; right: 7px; z-index: 6; width: 20px; height: 20px; border-radius: 50%; background: rgba(15, 35, 25, 0.75); border: 1.5px solid #ffffff; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; box-shadow: 0 2px 6px rgba(0,0,0,0.6); }\
        /* Состояния подарка */\
        .ac26-gift.is-opened { background: linear-gradient(155deg, #c92a2a 0%, #8f1d1d 55%, #b5651d 100%); }\
        .ac26-gift.is-locked { filter: brightness(0.86); }\
        .ac26-gift.is-selected, .ac26-gift.focus, .ac26-gift:hover { transform: scale(1.08) translateY(-2px); box-shadow: 0 0 28px 6px rgba(255, 204, 64, 0.9), 0 12px 24px rgba(0,0,0,0.7), inset 0 0 16px rgba(255, 235, 150, 0.65); z-index: 10; }\
        .ac26-gift.is-selected::after, .ac26-gift.focus::after { content: ""; position: absolute; inset: -3px; border-radius: 14px; border: 2px solid #ffe484; pointer-events: none; z-index: 7; }\
        \
        /* Правая панель выбранного дня со снегом сверху и веером из 3 постеров */\
        .ac26-right-panel { position: relative; display: flex; flex-direction: column; justify-content: space-between; padding: 18px 20px 20px; border-radius: 24px; background: rgba(11, 23, 46, 0.78); border: 1px solid rgba(190, 225, 255, 0.3); backdrop-filter: blur(12px); box-shadow: 0 16px 38px rgba(0,0,0,0.6); }\
        .ac26-right-panel::before { content: ""; position: absolute; top: -8px; left: 12px; right: 12px; height: 14px; background: linear-gradient(180deg, #ffffff 55%, #cce3fa 100%); border-radius: 14px; box-shadow: 0 4px 8px rgba(0,0,0,0.35); }\
        .ac26-day-heading { text-align: center; font-size: 28px; font-weight: 800; color: #ffebb3; text-shadow: 0 2px 10px rgba(0,0,0,0.8); margin-bottom: 10px; }\
        \
        /* Веер из 3 постеров фильмов */\
        .ac26-posters-fan { position: relative; height: 195px; display: flex; align-items: center; justify-content: center; margin: 4px 0 12px; }\
        .ac26-fan-card { position: absolute; width: 112px; height: 164px; border-radius: 12px; background-size: cover; background-position: center; background-color: #16294a; border: 1.5px solid rgba(255,255,255,0.45); box-shadow: 0 10px 22px rgba(0,0,0,0.75); overflow: hidden; transition: transform 0.3s ease; }\
        .ac26-fan-card::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 7px; background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0)); }\
        .ac26-fan-card.pos-0 { transform: translateX(-68px) rotate(-8deg) scale(0.92); z-index: 1; }\
        .ac26-fan-card.pos-1 { transform: translateX(0px) rotate(0deg) scale(1.04); z-index: 3; border-color: #ffd166; box-shadow: 0 14px 28px rgba(0,0,0,0.85); }\
        .ac26-fan-card.pos-2 { transform: translateX(68px) rotate(8deg) scale(0.92); z-index: 2; }\
        .ac26-fan-caption { position: absolute; bottom: 0; left: 0; right: 0; padding: 18px 6px 6px; background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 100%); font-size: 11px; font-weight: 800; color: #ffd166; text-align: center; line-height: 1.15; }\
        \
        .ac26-theme-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 8px; }\
        .ac26-theme-icon { color: #ffd166; flex-shrink: 0; margin-top: 2px; }\
        .ac26-theme-title { font-size: 18px; font-weight: 800; color: #ffffff; line-height: 1.2; }\
        .ac26-theme-desc { font-size: 13px; color: #cbd5e1; line-height: 1.45; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }\
        \
        .ac26-open-btn { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; padding: 13px 18px; border-radius: 14px; background: linear-gradient(180deg, #f6c453 0%, #c98a1e 100%); border: 1.5px solid #fff2b2; color: #ffffff; font-size: 16px; font-weight: 800; text-shadow: 0 1px 3px rgba(60,35,0,0.8); box-shadow: 0 6px 20px rgba(212, 145, 25, 0.5); cursor: pointer; transition: all 0.2s ease; box-sizing: border-box; }\
        .ac26-open-btn.focus, .ac26-open-btn:hover { transform: scale(1.04); background: linear-gradient(180deg, #ffe07d 0%, #e09c24 100%); box-shadow: 0 0 26px rgba(255, 215, 90, 0.9); }\
        \
        /* Нижняя панель прогресса и режимов */\
        .ac26-bottombar { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 10px 22px; border-radius: 18px; background: rgba(11, 23, 46, 0.76); border: 1px solid rgba(185, 220, 255, 0.25); backdrop-filter: blur(10px); margin-left: 247px; margin-right: 352px; }\
        .ac26-progress-wrap { display: flex; align-items: center; gap: 14px; flex: 1; }\
        .ac26-progress-info { display: flex; flex-direction: column; gap: 5px; flex: 1; }\
        .ac26-progress-label { font-size: 13px; color: #e2e8f0; }\
        .ac26-progress-label b { color: #ffd166; }\
        .ac26-progress-track { width: 100%; height: 9px; border-radius: 10px; background: rgba(255,255,255,0.12); overflow: hidden; border: 1px solid rgba(255,255,255,0.14); }\
        .ac26-progress-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #f59e0b, #ffd166); box-shadow: 0 0 12px rgba(255,209,102,0.8); transition: width 0.35s ease; }\
        .ac26-modes-wrap { display: flex; align-items: center; gap: 10px; }\
        .ac26-mode-btn { display: flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 12px; background: rgba(255,255,255,0.07); border: 1.5px solid rgba(255,255,255,0.2); color: #cbd5e1; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; }\
        .ac26-mode-btn.is-active-holiday { background: rgba(16, 185, 129, 0.2); border-color: #34d399; color: #ffffff; box-shadow: 0 0 14px rgba(52, 211, 153, 0.35); }\
        .ac26-mode-btn.is-active-test { background: rgba(255, 209, 102, 0.22); border-color: #ffd166; color: #ffffff; box-shadow: 0 0 14px rgba(255, 209, 102, 0.4); }\
        .ac26-mode-btn.focus, .ac26-mode-btn:hover { transform: scale(1.05); border-color: #ffd166; background: rgba(255, 209, 102, 0.32); color: #fff; }\
        \
        /* Внутренние экраны (Подборки, Избранное, Настройки, О проекте) */\
        .ac26-subview { padding: 20px 24px; border-radius: 22px; background: rgba(11, 23, 46, 0.78); border: 1px solid rgba(190, 225, 255, 0.28); backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: 16px; overflow-y: auto; max-height: 540px; }\
        .ac26-subview h2 { margin: 0; font-size: 24px; color: #ffd166; }\
        .ac26-movies-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\
        .ac26-movie-tile { background: rgba(20, 38, 72, 0.85); border: 1.5px solid rgba(255,255,255,0.16); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }\
        .ac26-movie-tile-top { display: flex; gap: 12px; }\
        .ac26-movie-tile-poster { width: 84px; height: 124px; border-radius: 10px; background-size: cover; background-position: center; background-color: #0b162c; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.25); }\
        .ac26-movie-tile-actions { display: flex; gap: 8px; }\
        .ac26-pill-btn { padding: 8px 12px; border-radius: 10px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.22); color: #fff; font-size: 13px; font-weight: 700; cursor: pointer; text-align: center; flex: 1; }\
        .ac26-pill-btn.gold { background: linear-gradient(180deg, #f6c453, #c98a1e); border-color: #fff2b2; }\
        .ac26-pill-btn.focus, .ac26-pill-btn:hover { transform: scale(1.04); border-color: #ffd166; box-shadow: 0 0 14px rgba(255,209,102,0.65); }\
        .ac26-set-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); }\
        \
        /* Модальное окно открытой подборки дня */\
        .ac26-modal-bg { position: fixed; inset: 0; background: rgba(3, 8, 20, 0.86); backdrop-filter: blur(8px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 24px; }\
        .ac26-modal-box { width: 100%; max-width: 960px; border-radius: 24px; padding: 26px 30px; background: linear-gradient(165deg, #13284c 0%, #09152b 100%); border: 2px solid #ffd166; box-shadow: 0 24px 64px rgba(0,0,0,0.85); color: #fff; }\
        ';
        var st = document.createElement('style');
        st.id = 'ac26-styles-v3';
        st.innerHTML = css;
        document.head.appendChild(st);
    }

    // Анимированный снегопад + золотые частицы на Canvas
    function runSnowAndSparkles(canvas) {
        var ctx = canvas.getContext('2d');
        var w = canvas.width = window.innerWidth;
        var h = canvas.height = window.innerHeight;
        var items = [];
        for (var i = 0; i < 85; i++) {
            var isGold = i % 7 === 0;
            items.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: isGold ? (Math.random() * 2.2 + 1) : (Math.random() * 3 + 1),
                vy: isGold ? -(Math.random() * 0.45 + 0.15) : (Math.random() * 1.1 + 0.35),
                vx: (Math.random() - 0.5) * 0.5,
                gold: isGold,
                alpha: Math.random() * 0.6 + 0.3
            });
        }
        var raf;
        function frame() {
            if (!document.body.contains(canvas)) {
                cancelAnimationFrame(raf);
                return;
            }
            ctx.clearRect(0, 0, w, h);
            if (AppState.snow) {
                for (var i = 0; i < items.length; i++) {
                    var p = items[i];
                    ctx.beginPath();
                    ctx.fillStyle = p.gold
                        ? ('rgba(255, 215, 102, ' + p.alpha + ')')
                        : ('rgba(255, 255, 255, ' + p.alpha + ')');
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                    p.y += p.vy;
                    p.x += p.vx + Math.sin(p.y * 0.012) * 0.3;
                    if (!p.gold && p.y > h) { p.y = -6; p.x = Math.random() * w; }
                    if (p.gold && p.y < 0) { p.y = h + 6; p.x = Math.random() * w; }
                }
            }
            raf = requestAnimationFrame(frame);
        }
        frame();
    }

    // Расчёт таймера до следующего дня (ЧЧ:ММ:СС) и красивой даты
    function getTimerStrings() {
        var now = new Date();
        var tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        var diff = Math.max(0, tomorrow - now);
        var hh = Math.floor(diff / 3600000);
        var mm = Math.floor((diff % 3600000) / 60000);
        var ss = Math.floor((diff % 60000) / 1000);
        var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
        var months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        return {
            countdown: pad(hh) + ':' + pad(mm) + ':' + pad(ss),
            todayText: now.getDate() + ' ' + months[now.getMonth()]
        };
    }

    // Главный компонент Lampa
    function AdventWinterComponent() {
        var scroll = new Lampa.Scroll({ mask: false, over: false });
        var root = $('<div class="ac26-root"></div>');
        var canvas = document.createElement('canvas');
        canvas.className = 'ac26-snow-canvas';
        var timerLoop = null;
        var currentFocusZone = 'grid'; // sidebar | grid | right | bottom | subview
        var sidebarIdx = 0;
        var bottomIdx = 1;
        var subviewIdx = 0;

        var tmdbPosterBase = (Lampa.TMDB && Lampa.TMDB.image) ? Lampa.TMDB.image('t/p/w342') : 'https://image.tmdb.org/t/p/w342';

        function getDayObj(dayNum) {
            for (var i = 0; i < DAYS_DATA.length; i++) {
                if (DAYS_DATA[i].day === dayNum) return DAYS_DATA[i];
            }
            return DAYS_DATA[0];
        }

        // Открытие штатной карточки фильма/сериала в Lampa
        function launchLampaCard(movie) {
            var isTv = movie.type === 'tv';
            var fallbackCard = {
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

            function openFull(cardObj) {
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
                        openFull(res);
                    } else {
                        openFull(fallbackCard);
                    }
                }, function () {
                    openFull(fallbackCard);
                });
            } else {
                openFull(fallbackCard);
            }
        }

        // Модальное окно подборки фильмов выбранного дня
        function openDayCollectionModal(dayObj) {
            var overlay = $('<div class="ac26-modal-bg"></div>');
            var box = $('<div class="ac26-modal-box"></div>');

            var cardsHtml = '';
            dayObj.movies.forEach(function (m, idx) {
                var isFav = AppState.isFavorite(m.tmdb_id);
                cardsHtml += '\
                <div class="ac26-movie-tile">\
                    <div class="ac26-movie-tile-top">\
                        <div class="ac26-movie-tile-poster" style="background-image:url(\'' + tmdbPosterBase + m.poster + '\')"></div>\
                        <div>\
                            <div style="font-size:16px;font-weight:800;color:#fff;margin-bottom:4px;">' + m.title + '</div>\
                            <div style="font-size:12px;color:#ffd166;margin-bottom:6px;">★ ' + m.rating + ' • ' + m.year + ' • ' + (m.type === 'tv' ? 'Сериал' : 'Фильм') + '</div>\
                            <div style="font-size:12px;color:#cbd5e1;line-height:1.35;">' + m.desc + '</div>\
                        </div>\
                    </div>\
                    <div class="ac26-movie-tile-actions">\
                        <div class="ac26-pill-btn gold selector modal-watch" data-idx="' + idx + '">▶ Смотреть</div>\
                        <div class="ac26-pill-btn selector modal-fav" data-idx="' + idx + '">' + (isFav ? '❤️ В избранном' : '🤍 В избранное') + '</div>\
                    </div>\
                </div>';
            });

            box.html('\
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">\
                    <div>\
                        <div style="font-size:13px;color:#ffd166;font-weight:800;letter-spacing:1px;">🎁 ДЕНЬ ' + dayObj.day + ' • ПОДАРОК ОТКРЫТ</div>\
                        <h2 style="margin:4px 0 0;font-size:24px;color:#fff;">' + dayObj.theme + '</h2>\
                    </div>\
                    <div class="ac26-pill-btn selector modal-close" style="flex:0 0 auto;padding:10px 18px;">✕ Закрыть</div>\
                </div>\
                <div class="ac26-movies-row">' + cardsHtml + '</div>\
            ');

            overlay.append(box);
            $('body').append(overlay);

            var selectors = box.find('.selector');
            var mFocus = 0;

            function setMFocus(i) {
                mFocus = (i + selectors.length) % selectors.length;
                Lampa.Controller.collectionFocus(selectors[mFocus], box);
            }

            function closeM() {
                overlay.remove();
                bindController();
            }

            box.find('.modal-watch').on('hover:enter click', function () {
                var idx = parseInt($(this).data('idx'), 10);
                SoundFX.click();
                overlay.remove();
                launchLampaCard(dayObj.movies[idx]);
            });

            box.find('.modal-fav').on('hover:enter click', function () {
                var idx = parseInt($(this).data('idx'), 10);
                var added = AppState.toggleFavorite(dayObj.movies[idx]);
                SoundFX.click();
                $(this).text(added ? '❤️ В избранном' : '🤍 В избранное');
                Lampa.Noty.show(added ? 'Добавлено в Избранное' : 'Удалено из Избранного');
            });

            box.find('.modal-close').on('hover:enter click', function () {
                SoundFX.click();
                closeM();
            });

            Lampa.Controller.add('ac26_modal', {
                toggle: function () {
                    Lampa.Controller.collectionSet(box);
                    setMFocus(0);
                },
                left: function () { setMFocus(mFocus - 1); },
                right: function () { setMFocus(mFocus + 1); },
                up: function () { setMFocus(mFocus - 2); },
                down: function () { setMFocus(mFocus + 2); },
                back: function () { closeM(); }
            });
            Lampa.Controller.toggle('ac26_modal');
        }

        // Обновление правой панели выбранного дня без перерисовки всего экрана
        function updateRightPanel() {
            var dayObj = getDayObj(AppState.selectedDay);
            var unlocked = AppState.isUnlocked(dayObj.day);
            var panel = root.find('.ac26-right-panel');
            if (!panel.length) return;

            var fanHtml = '';
            dayObj.movies.forEach(function (m, i) {
                fanHtml += '<div class="ac26-fan-card pos-' + i + '" style="background-image:url(\'' + tmdbPosterBase + m.poster + '\')">' +
                    '<div class="ac26-fan-caption">' + m.title + '</div>' +
                '</div>';
            });

            panel.html('\
                <div>\
                    <div class="ac26-day-heading">День ' + dayObj.day + '</div>\
                    <div class="ac26-posters-fan">' + fanHtml + '</div>\
                    <div class="ac26-theme-row">\
                        <div class="ac26-theme-icon">\
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>\
                        </div>\
                        <div class="ac26-theme-title">' + dayObj.theme + '</div>\
                    </div>\
                    <div class="ac26-theme-desc">' + dayObj.desc + '</div>\
                </div>\
                <div class="ac26-open-btn selector">' + (unlocked ? '▶ Открыть подборку' : '🔒 Откроется ' + dayObj.day + ' декабря') + '</div>\
            ');

            panel.find('.ac26-open-btn').on('hover:enter click', function () {
                handleGiftActivate(dayObj.day);
            });
        }

        function handleGiftActivate(dayNum) {
            var dayObj = getDayObj(dayNum);
            if (!AppState.isUnlocked(dayNum)) {
                SoundFX.locked();
                Lampa.Noty.show('Подарок №' + dayNum + ' откроется ' + dayNum + ' декабря! Нажмите «Тестовый режим» внизу, чтобы открыть сейчас.');
                return;
            }
            if (!AppState.isOpened(dayNum)) {
                AppState.markOpened(dayNum);
                SoundFX.openGift();
                render();
                bindController();
            } else {
                SoundFX.click();
            }
            openDayCollectionModal(dayObj);
        }

        // Отрисовка центральной области в зависимости от пункта левого меню
        function buildCenterContent() {
            if (AppState.activeNav === 'calendar') {
                var grid = $('<div class="ac26-gifts-grid"></div>');
                DAYS_DATA.forEach(function (d) {
                    var unlocked = AppState.isUnlocked(d.day);
                    var opened = AppState.isOpened(d.day);
                    var selected = AppState.selectedDay === d.day;

                    var gift = $('<div class="ac26-gift selector ' +
                        (opened ? 'is-opened ' : '') +
                        (!unlocked ? 'is-locked ' : '') +
                        (selected ? 'is-selected' : '') + '" data-day="' + d.day + '"></div>');

                    var lockHtml = !unlocked
                        ? '<svg class="ac26-gift-lock" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>'
                        : '';
                    var checkHtml = opened ? '<div class="ac26-gift-check">✓</div>' : '';

                    gift.html('\
                        <div class="ac26-gift-snow"></div>\
                        <div class="ac26-gift-lid"></div>\
                        <div class="ac26-gift-ribbon-v"></div>\
                        ' + getGiftBowSVG() + '\
                        <div class="ac26-gift-num">' + d.day + '</div>\
                        ' + lockHtml + checkHtml + '\
                    ');

                    gift.on('hover:focus mouseenter', function () {
                        if (AppState.selectedDay !== d.day) {
                            AppState.selectedDay = d.day;
                            AppState.save();
                            grid.find('.ac26-gift').removeClass('is-selected');
                            gift.addClass('is-selected');
                            updateRightPanel();
                        }
                    });

                    gift.on('hover:enter click', function () {
                        AppState.selectedDay = d.day;
                        handleGiftActivate(d.day);
                    });

                    grid.append(gift);
                });
                return grid;
            }

            // Вкладка «Подборки»
            if (AppState.activeNav === 'collections') {
                var view = $('<div class="ac26-subview"></div>');
                view.append('\
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">\
                        <h2>🎬 Тематические подборки 2026</h2>\
                        <div style="display:flex;gap:8px;">\
                            <div class="ac26-pill-btn sub-sel cat-btn ' + (AppState.collectionFilter === 'all' ? 'gold' : '') + '" data-cat="all">Все</div>\
                            <div class="ac26-pill-btn sub-sel cat-btn ' + (AppState.collectionFilter === 'movie' ? 'gold' : '') + '" data-cat="movie">Фильмы</div>\
                            <div class="ac26-pill-btn sub-sel cat-btn ' + (AppState.collectionFilter === 'cartoon' ? 'gold' : '') + '" data-cat="cartoon">Мультфильмы</div>\
                            <div class="ac26-pill-btn sub-sel cat-btn ' + (AppState.collectionFilter === 'tv' ? 'gold' : '') + '" data-cat="tv">Сериалы</div>\
                            <div class="ac26-pill-btn gold sub-sel ai-pick-btn">🤖 AI Подбор</div>\
                        </div>\
                    </div>\
                ');

                var list = $('<div class="ac26-movies-row"></div>');
                DAYS_DATA.filter(function (d) {
                    return AppState.collectionFilter === 'all' || d.category === AppState.collectionFilter;
                }).forEach(function (d) {
                    var card = $('<div class="ac26-movie-tile">\
                        <div>\
                            <div style="font-size:12px;color:#ffd166;font-weight:800;">ДЕНЬ ' + d.day + '</div>\
                            <div style="font-size:16px;font-weight:800;margin:4px 0;">' + d.theme + '</div>\
                            <div style="font-size:12px;color:#cbd5e1;">' + d.desc + '</div>\
                        </div>\
                        <div class="ac26-pill-btn gold sub-sel open-col-btn" data-day="' + d.day + '">▶ Открыть (3 фильма)</div>\
                    </div>');
                    list.append(card);
                });
                view.append(list);

                view.find('.cat-btn').on('hover:enter click', function () {
                    AppState.collectionFilter = $(this).data('cat');
                    SoundFX.click();
                    subviewIdx = 0;
                    render();
                    bindController();
                });

                view.find('.ai-pick-btn').on('hover:enter click', function () {
                    var rand = DAYS_DATA[Math.floor(Math.random() * DAYS_DATA.length)];
                    AppState.selectedDay = rand.day;
                    AppState.markOpened(rand.day);
                    SoundFX.openGift();
                    openDayCollectionModal(rand);
                });

                view.find('.open-col-btn').on('hover:enter click', function () {
                    var dayN = parseInt($(this).data('day'), 10);
                    openDayCollectionModal(getDayObj(dayN));
                });

                return view;
            }

            // Вкладка «Избранное»
            if (AppState.activeNav === 'favorites') {
                var favView = $('<div class="ac26-subview"><h2>❤️ Избранные фильмы и сериалы (' + AppState.favorites.length + ')</h2></div>');
                if (!AppState.favorites.length) {
                    favView.append('<div style="color:#cbd5e1;font-size:15px;">Вы ещё не добавили фильмы в избранное. Откройте любой подарок в календаре и нажмите «В избранное».</div>');
                } else {
                    var favGrid = $('<div class="ac26-movies-row"></div>');
                    AppState.favorites.forEach(function (m, idx) {
                        var tile = $('<div class="ac26-movie-tile">\
                            <div class="ac26-movie-tile-top">\
                                <div class="ac26-movie-tile-poster" style="background-image:url(\'' + tmdbPosterBase + m.poster + '\')"></div>\
                                <div>\
                                    <div style="font-size:15px;font-weight:800;">' + m.title + '</div>\
                                    <div style="font-size:12px;color:#ffd166;margin:4px 0;">★ ' + m.rating + ' • ' + m.year + '</div>\
                                    <div style="font-size:12px;color:#cbd5e1;">' + m.desc + '</div>\
                                </div>\
                            </div>\
                            <div class="ac26-movie-tile-actions">\
                                <div class="ac26-pill-btn gold sub-sel fav-watch" data-idx="' + idx + '">▶ Смотреть</div>\
                                <div class="ac26-pill-btn sub-sel fav-del" data-idx="' + idx + '">Удалить</div>\
                            </div>\
                        </div>');
                        favGrid.append(tile);
                    });
                    favView.append(favGrid);
                    favView.find('.fav-watch').on('hover:enter click', function () {
                        launchLampaCard(AppState.favorites[parseInt($(this).data('idx'), 10)]);
                    });
                    favView.find('.fav-del').on('hover:enter click', function () {
                        AppState.toggleFavorite(AppState.favorites[parseInt($(this).data('idx'), 10)]);
                        SoundFX.click();
                        render();
                        bindController();
                    });
                }
                return favView;
            }

            // Вкладка «Настройки»
            if (AppState.activeNav === 'settings') {
                var setView = $('<div class="ac26-subview">\
                    <h2>⚙️ Настройки ADVENT CINEMA AI 2026</h2>\
                    <div class="ac26-set-row"><span>Режим календаря</span><div class="ac26-pill-btn gold sub-sel s-mode" style="flex:0 0 240px;">' + (AppState.testMode ? '🧪 Тестовый режим' : '✅ Праздничный режим') + '</div></div>\
                    <div class="ac26-set-row"><span>Снегопад и золотые частицы</span><div class="ac26-pill-btn sub-sel s-snow" style="flex:0 0 240px;">' + (AppState.snow ? '❄️ Включено' : 'Выключено') + '</div></div>\
                    <div class="ac26-set-row"><span>Новогодняя фоновая мелодия</span><div class="ac26-pill-btn sub-sel s-music" style="flex:0 0 240px;">' + (AppState.music ? '🎵 Включена' : 'Выключена') + '</div></div>\
                    <div class="ac26-set-row"><span>Звуковые эффекты</span><div class="ac26-pill-btn sub-sel s-sound" style="flex:0 0 240px;">' + (AppState.sound ? '🔊 Включены' : 'Выключены') + '</div></div>\
                    <div class="ac26-set-row"><span>Управление прогрессом подарков</span><div style="display:flex;gap:10px;"><div class="ac26-pill-btn gold sub-sel s-all">🎁 Открыть все 24</div><div class="ac26-pill-btn sub-sel s-reset">🔄 Сбросить</div></div></div>\
                </div>');

                setView.find('.s-mode').on('hover:enter click', function () {
                    AppState.testMode = !AppState.testMode; AppState.save(); SoundFX.click(); render(); bindController();
                });
                setView.find('.s-snow').on('hover:enter click', function () {
                    AppState.snow = !AppState.snow; AppState.save(); SoundFX.click(); render(); bindController();
                });
                setView.find('.s-music').on('hover:enter click', function () {
                    AppState.music = !AppState.music; AppState.save();
                    if (AppState.music) SoundFX.startMusic(); else SoundFX.stopMusic();
                    render(); bindController();
                });
                setView.find('.s-sound').on('hover:enter click', function () {
                    AppState.sound = !AppState.sound; AppState.save(); if (AppState.sound) SoundFX.click(); render(); bindController();
                });
                setView.find('.s-all').on('hover:enter click', function () {
                    AppState.opened = [];
                    for (var i = 1; i <= 24; i++) AppState.opened.push(i);
                    AppState.save(); SoundFX.openGift(); render(); bindController();
                });
                setView.find('.s-reset').on('hover:enter click', function () {
                    AppState.opened = []; AppState.save(); SoundFX.click(); render(); bindController();
                });
                return setView;
            }

            // Вкладка «О проекте»
            return $('<div class="ac26-subview">\
                <h2>ℹ️ О проекте ADVENT CINEMA AI 2026</h2>\
                <p style="font-size:15px;color:#e2e8f0;line-height:1.6;"><b>ADVENT CINEMA AI 2026</b> — интерактивный новогодний кино-календарь для медиацентра <b>Lampa</b> от студии <b>ANDRPROD</b>.</p>\
                <p style="font-size:14px;color:#cbd5e1;line-height:1.6;">Каждый из 24 дней декабря открывает тематическую подборку лучших новогодних фильмов, мультфильмов и сериалов с мгновенным запуском штатных карточек Lampa.</p>\
                <div style="font-size:13px;color:#ffd166;">Версия: 3.0.0 Winter Wonderland • Разработка: ANDRPROD</div>\
            </div>');
        }

        // Полная сборка интерфейса
        function render() {
            root.empty();
            root.append(getWinterBackdropSVG());
            root.append(canvas);

            // Верхняя гирлянда
            var garland = $('<div class="ac26-garland"></div>');
            for (var b = 0; b < 26; b++) garland.append('<div class="ac26-bulb"></div>');
            root.append(garland);

            var tStr = getTimerStrings();
            var openedCount = AppState.opened.length;
            var pct = Math.round((openedCount / 24) * 100);

            var stage = $('<div class="ac26-stage"></div>');

            // Верхняя шапка
            var topbar = $('<div class="ac26-topbar">\
                <div class="ac26-corner-logo">\
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/><polyline points="9 4 12 7 15 4"/><polyline points="9 20 12 17 15 20"/><polyline points="4 9 7 12 4 15"/><polyline points="20 9 17 12 20 15"/></svg>\
                    <span>ADVENT<br>CINEMA</span>\
                </div>\
                <div class="ac26-hero">\
                    <div class="ac26-andrprod-wrap">\
                        <div class="ac26-andrprod-text">ANDRPROD</div>\
                        <div class="ac26-andrprod-snow"></div>\
                        ' + getSantaHatSVG() + '\
                    </div>\
                    <div class="ac26-gold-title">🌿 ADVENT CINEMA AI 2026 🌿</div>\
                    <div class="ac26-ribbon">Адвент-календарь с фильмами, мультфильмами и сериалами</div>\
                </div>\
                <div class="ac26-timer-card">\
                    <div class="ac26-timer-col">\
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>\
                        <div>\
                            <div class="ac26-timer-lbl">До следующего подарка:</div>\
                            <div class="ac26-timer-val-gold ac26-live-clock">' + tStr.countdown + '</div>\
                        </div>\
                    </div>\
                    <div class="ac26-timer-divider"></div>\
                    <div class="ac26-timer-col">\
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>\
                        <div>\
                            <div class="ac26-timer-lbl">Сегодня:</div>\
                            <div class="ac26-timer-val-white">' + tStr.todayText + '</div>\
                        </div>\
                    </div>\
                </div>\
            </div>');

            // 3-колоночная рабочая область
            var workspace = $('<div class="ac26-workspace"></div>');

            // Левое боковое меню
            var navItems = [
                { id: 'calendar', label: 'Календарь', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>' },
                { id: 'collections', label: 'Подборки', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>' },
                { id: 'favorites', label: 'Избранное', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' },
                { id: 'settings', label: 'Настройки', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>' },
                { id: 'about', label: 'О проекте', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' }
            ];

            var sidebar = $('<div class="ac26-sidebar"><div class="ac26-nav-list"></div></div>');
            var navList = sidebar.find('.ac26-nav-list');
            navItems.forEach(function (item, idx) {
                var navEl = $('<div class="ac26-nav-item selector ' + (AppState.activeNav === item.id ? 'is-active' : '') + '" data-nav="' + item.id + '" data-idx="' + idx + '">' +
                    '<div class="ac26-nav-ico">' + item.icon + '</div>' +
                    '<span>' + item.label + '</span>' +
                '</div>');
                navEl.on('hover:enter click', function () {
                    AppState.activeNav = item.id;
                    sidebarIdx = idx;
                    currentFocusZone = (item.id === 'calendar') ? 'grid' : 'subview';
                    subviewIdx = 0;
                    SoundFX.click();
                    render();
                    bindController();
                });
                navList.append(navEl);
            });

            var centerArea = buildCenterContent();
            var rightPanel = $('<div class="ac26-right-panel"></div>');

            workspace.append(sidebar);
            workspace.append(centerArea);
            workspace.append(rightPanel);

            // Нижняя панель прогресса и режимов
            var bottombar = $('<div class="ac26-bottombar">\
                <div class="ac26-progress-wrap">\
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffd166" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>\
                    <div class="ac26-progress-info">\
                        <div class="ac26-progress-label">Открыто: <b>' + openedCount + ' из 24</b></div>\
                        <div class="ac26-progress-track"><div class="ac26-progress-fill" style="width:' + pct + '%"></div></div>\
                    </div>\
                </div>\
                <div class="ac26-modes-wrap">\
                    <div class="ac26-mode-btn selector btn-test ' + (AppState.testMode ? 'is-active-test' : '') + '">🧪 Тестовый режим</div>\
                    <div class="ac26-mode-btn selector btn-holiday ' + (!AppState.testMode ? 'is-active-holiday' : '') + '">✓ Праздничный режим</div>\
                </div>\
            </div>');

            bottombar.find('.btn-test').on('hover:enter click', function () {
                AppState.testMode = true;
                AppState.save();
                SoundFX.click();
                Lampa.Noty.show('Включен Тестовый режим: все 24 подарка доступны для открытия');
                render();
                bindController();
            });

            bottombar.find('.btn-holiday').on('hover:enter click', function () {
                AppState.testMode = false;
                AppState.save();
                SoundFX.click();
                Lampa.Noty.show('Включен Праздничный режим: подарки открываются по дням декабря');
                render();
                bindController();
            });

            stage.append(topbar);
            stage.append(workspace);
            stage.append(bottombar);
            root.append(stage);

            updateRightPanel();
        }

        // Интеллектуальный контроллер навигации пультом Lampa по всем зонам экрана
        function bindController() {
            var container = scroll.render();

            function focusCurrentZone() {
                Lampa.Controller.collectionSet(container);
                if (currentFocusZone === 'sidebar') {
                    var navs = root.find('.ac26-nav-item');
                    if (navs.length) Lampa.Controller.collectionFocus(navs[sidebarIdx % navs.length], container);
                } else if (currentFocusZone === 'grid' && AppState.activeNav === 'calendar') {
                    var targetGift = root.find('.ac26-gift[data-day="' + AppState.selectedDay + '"]');
                    if (targetGift.length) Lampa.Controller.collectionFocus(targetGift[0], container);
                } else if (currentFocusZone === 'right') {
                    var openBtn = root.find('.ac26-open-btn');
                    if (openBtn.length) Lampa.Controller.collectionFocus(openBtn[0], container);
                } else if (currentFocusZone === 'bottom') {
                    var mBtns = root.find('.ac26-mode-btn');
                    if (mBtns.length) Lampa.Controller.collectionFocus(mBtns[bottomIdx % mBtns.length], container);
                } else {
                    var subs = root.find('.sub-sel');
                    if (subs.length) {
                        subviewIdx = Math.max(0, Math.min(subviewIdx, subs.length - 1));
                        Lampa.Controller.collectionFocus(subs[subviewIdx], container);
                    } else {
                        currentFocusZone = 'sidebar';
                        focusCurrentZone();
                    }
                }
            }

            Lampa.Controller.add('content', {
                toggle: function () {
                    focusCurrentZone();
                },
                left: function () {
                    if (currentFocusZone === 'sidebar') {
                        Lampa.Controller.toggle('menu');
                    } else if (currentFocusZone === 'grid') {
                        var col = (AppState.selectedDay - 1) % 6;
                        if (col === 0) {
                            currentFocusZone = 'sidebar';
                        } else {
                            AppState.selectedDay -= 1;
                            AppState.save();
                            root.find('.ac26-gift').removeClass('is-selected');
                            root.find('.ac26-gift[data-day="' + AppState.selectedDay + '"]').addClass('is-selected');
                            updateRightPanel();
                        }
                        focusCurrentZone();
                    } else if (currentFocusZone === 'right') {
                        currentFocusZone = (AppState.activeNav === 'calendar') ? 'grid' : 'subview';
                        focusCurrentZone();
                    } else if (currentFocusZone === 'bottom') {
                        if (bottomIdx > 0) { bottomIdx--; focusCurrentZone(); }
                        else { currentFocusZone = 'sidebar'; focusCurrentZone(); }
                    } else if (currentFocusZone === 'subview') {
                        if (subviewIdx > 0) { subviewIdx--; focusCurrentZone(); }
                        else { currentFocusZone = 'sidebar'; focusCurrentZone(); }
                    }
                },
                right: function () {
                    if (currentFocusZone === 'sidebar') {
                        currentFocusZone = (AppState.activeNav === 'calendar') ? 'grid' : 'subview';
                        focusCurrentZone();
                    } else if (currentFocusZone === 'grid') {
                        var col = (AppState.selectedDay - 1) % 6;
                        if (col === 5) {
                            currentFocusZone = 'right';
                        } else {
                            AppState.selectedDay += 1;
                            AppState.save();
                            root.find('.ac26-gift').removeClass('is-selected');
                            root.find('.ac26-gift[data-day="' + AppState.selectedDay + '"]').addClass('is-selected');
                            updateRightPanel();
                        }
                        focusCurrentZone();
                    } else if (currentFocusZone === 'bottom') {
                        if (bottomIdx < 1) { bottomIdx++; focusCurrentZone(); }
                        else { currentFocusZone = 'right'; focusCurrentZone(); }
                    } else if (currentFocusZone === 'subview') {
                        var subs = root.find('.sub-sel');
                        if (subviewIdx < subs.length - 1) { subviewIdx++; focusCurrentZone(); }
                        else { currentFocusZone = 'right'; focusCurrentZone(); }
                    }
                },
                up: function () {
                    if (currentFocusZone === 'sidebar') {
                        sidebarIdx = (sidebarIdx - 1 + 5) % 5;
                        focusCurrentZone();
                    } else if (currentFocusZone === 'grid') {
                        if (AppState.selectedDay > 6) {
                            AppState.selectedDay -= 6;
                            AppState.save();
                            root.find('.ac26-gift').removeClass('is-selected');
                            root.find('.ac26-gift[data-day="' + AppState.selectedDay + '"]').addClass('is-selected');
                            updateRightPanel();
                            focusCurrentZone();
                        }
                    } else if (currentFocusZone === 'bottom') {
                        currentFocusZone = (AppState.activeNav === 'calendar') ? 'grid' : 'subview';
                        focusCurrentZone();
                    } else if (currentFocusZone === 'subview') {
                        if (subviewIdx > 0) { subviewIdx--; focusCurrentZone(); }
                    }
                },
                down: function () {
                    if (currentFocusZone === 'sidebar') {
                        sidebarIdx = (sidebarIdx + 1) % 5;
                        focusCurrentZone();
                    } else if (currentFocusZone === 'grid') {
                        if (AppState.selectedDay <= 18) {
                            AppState.selectedDay += 6;
                            AppState.save();
                            root.find('.ac26-gift').removeClass('is-selected');
                            root.find('.ac26-gift[data-day="' + AppState.selectedDay + '"]').addClass('is-selected');
                            updateRightPanel();
                            focusCurrentZone();
                        } else {
                            currentFocusZone = 'bottom';
                            focusCurrentZone();
                        }
                    } else if (currentFocusZone === 'right') {
                        currentFocusZone = 'bottom';
                        focusCurrentZone();
                    } else if (currentFocusZone === 'subview') {
                        var subs = root.find('.sub-sel');
                        if (subviewIdx < subs.length - 1) { subviewIdx++; focusCurrentZone(); }
                        else { currentFocusZone = 'bottom'; focusCurrentZone(); }
                    }
                },
                back: function () {
                    SoundFX.stopMusic();
                    Lampa.Activity.backward();
                }
            });
            Lampa.Controller.toggle('content');
        }

        this.create = function () {
            AppState.load();
            injectStyles();
            render();
            scroll.append(root);
            runSnowAndSparkles(canvas);
            if (AppState.music) SoundFX.startMusic();

            timerLoop = setInterval(function () {
                var t = getTimerStrings();
                root.find('.ac26-live-clock').text(t.countdown);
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
            SoundFX.stopMusic();
        };

        this.stop = function () {
            SoundFX.stopMusic();
        };

        this.destroy = function () {
            if (timerLoop) clearInterval(timerLoop);
            SoundFX.stopMusic();
            scroll.destroy();
            root.remove();
        };
    }

    // Регистрация компонента и пункта меню в Lampa
    function mountMenuButton() {
        var menu = $('.menu .menu__list').eq(0);
        if (!menu.length || menu.find('[data-action="' + PLUGIN_ID + '"]').length) return;

        var item = $('<li class="menu__item selector" data-action="' + PLUGIN_ID + '">\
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

        item.on('hover:enter click', function () {
            Lampa.Activity.push({
                url: '',
                title: 'ADVENT CINEMA AI 2026',
                component: PLUGIN_ID,
                page: 1
            });
        });

        menu.append(item);
    }

    function boot() {
        if (Lampa.Manifest && Lampa.Manifest.plugins) {
            Lampa.Manifest.plugins = Lampa.Manifest.plugins || [];
            Lampa.Manifest.plugins.push({
                type: 'other',
                version: '3.0.0',
                name: 'ADVENT CINEMA AI 2026',
                description: 'Новогодний адвент-календарь кино от ANDRPROD',
                component: PLUGIN_ID
            });
        }

        Lampa.Component.add(PLUGIN_ID, AdventWinterComponent);
        mountMenuButton();

        Lampa.Listener.follow('menu', function (e) {
            if (e.type === 'end') mountMenuButton();
        });
    }

    if (window.appready) {
        boot();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') boot();
        });
    }
})();
