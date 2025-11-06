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
// Вместо then..catch можно использовать async..await, но тогда нужна конструкция try..catch
(async () => {
    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');
    } catch (err) {
        console.error('Невозможно подключиться к БД MySQL:', err.message);
    }
})();

