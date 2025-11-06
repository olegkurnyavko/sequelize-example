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


// Создадим модель Department
const Department = sequelize.define(
    "Department", {
    department_name: DataTypes.STRING,
    city: DataTypes.STRING,
}, {
    tableName: 'departments',
    timestamps: true,
    underscored: false,// выбирает стиль имен для автоматически формируемых полей - snakeCase/camelCase, по умолчанию: false, т.е. camelCase
});


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');
    } catch (err) {
        console.error('Невозможно подключиться к БД MySQL:', err.message);
    }

    try {
        await sequelize.sync({ alter: true });
        console.log('База данных синхронизирована ...');
    } catch (err) {
        console.error('Cинхронизация завершилась неудачей ...', err.message);
    }

})();

// Замечание. Когда имеем две или более асинхронных операции, использование async/await становится особенно
// целесообразным. Без этой конструкции пришлось бы использовать цепочки вложенных then/catch.
// В противном случае порядок их выполнения не гарантируется.

// Т.е. вот так делать не стоит

// sequelize
//     .authenticate()
//     .then(() => console.log('Подключение к БД MySQL выполнено...'))
//     .catch((err) => console.error('Невозможно подключиться к БД MySQL:', err.message));

// sequelize.sync({ force: true })
//     .then(() => { console.log('База данных синхронизирована ...'); })
//     .catch(err => { console.error('Cинхронизация завершилась неудачей ...', err.message); })

// т.к. нет гарантий, что синхронизация выполнится после подключения.
