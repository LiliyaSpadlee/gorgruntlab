// Единственная точка настройки сети. Все адреса и номера условные.
// Для реальной эксплуатации выберите собственный домен, настройте DNS и HTTPS.
window.LAB = {
  demo: true,
  domain: 'gorgruntlab.ru',
  endpoint: '',
  telegram: '', // Полная ссылка на официальный канал
  federal: '8 800 000-00-07',
  hours: 'Пн–Пт 09:00–18:00',
  weekend: 'Сб–Вс выходные',
  departments: [['Расчёт и договоры','101'],['Отбор и приём проб','102'],['Выдача протоколов','103']],
  cities: {
    msk: {name:'Москва',prepositional:'Москве',phone:'+7 (495) 000-00-07',address:'Лабораторный проезд, 7',email:'msk@lab.example',trip:'В пределах МКАД при заказе программы отбора.',details:{}},
    ufa: {name:'Уфа',prepositional:'Уфе',phone:'+7 (347) 000-00-07',address:'ул. Испытаний, 4',email:'ufa@lab.example',trip:'В границах Уфы при комплексном обследовании.',details:{}},
    kazan: {name:'Казань',prepositional:'Казани',phone:'+7 (843) 000-00-07',address:'пр. Исследований, 12',email:'kazan@lab.example',trip:'По Казани при согласовании единого маршрута.',details:{}},
    chel: {name:'Челябинск',prepositional:'Челябинске',phone:'+7 (351) 000-00-07',address:'Лабораторный пер., 6',email:'chel@lab.example',trip:'В черте Челябинска в составе программы контроля.',details:{}},
    orenburg: {name:'Оренбург',prepositional:'Оренбурге',phone:'+7 (3532) 00-00-07',address:'ул. Изыскателей, 9',email:'orenburg@lab.example',trip:'По Оренбургу при заказе комплексных испытаний.',details:{}},
    ekb: {name:'Екатеринбург',prepositional:'Екатеринбурге',phone:'+7 (343) 000-00-07',address:'пр. Геологов, 16',email:'ekb@lab.example',trip:'В пределах ЕКАД при заказе отбора с анализом.',details:{}},
    samara: {name:'Самара',prepositional:'Самаре',phone:'+7 (846) 000-00-07',address:'ул. Полевых работ, 3',email:'samara@lab.example',trip:'В пределах Самары по программе мониторинга.',details:{}},
    perm: {name:'Пермь',prepositional:'Перми',phone:'+7 (342) 000-00-07',address:'проезд Почвоведов, 8',email:'perm@lab.example',trip:'По Перми при заказе планового отбора проб.',details:{}},
    tyumen: {name:'Тюмень',prepositional:'Тюмени',phone:'+7 (3452) 00-00-07',address:'ул. Аналитиков, 15',email:'tyumen@lab.example',trip:'В черте Тюмени при согласовании серии выездов.',details:{}},
    nn: {name:'Нижний Новгород',prepositional:'Нижнем Новгороде',phone:'+7 (831) 000-00-07',address:'ул. Полевых исследований, 5',email:'nn@lab.example',trip:'По Нижнему Новгороду в составе обследования территории.',details:{}}
  }
};
