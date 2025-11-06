// =====================================
//  Пример создания объекта подключения
// =====================================

const { Sequelize, DataTypes } = require('sequelize');

// Создадим объект подключения
const sequelize = new Sequelize(
    '_it422zf_sequelize',
    'root',
    'root', {
        host: 'localhost',
        dialect: 'mysql',
        logging: false,
    }
);


// Протестируем подключение
sequelize
    .authenticate()
    .then(()     => console.log('Подключение к БД MySQL выполнено...') )
    .catch((err) => console.error('Невозможно подключиться к БД MySQL:', err.message));


// Следующая строка демонстрирует асинхронный характер предыдущего запроса.
// Данный текст будет выведен раньше, чем сообщение о подключении или ошибке подключения.
console.log('Старт');

