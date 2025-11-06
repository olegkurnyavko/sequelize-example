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

// Конструкция then/catch может быть использована внутри конструкции async/await. Однако смешение стилей
// не рекомендуется. Поэтому хорошей практикой считается выбрать один стиль и придерживаться его во
// всём проекте (или хотя бы в одном файле) - либо then/catch, либо async/await.
(async () => {

    await sequelize
        .authenticate()
        .then(() => console.log('Подключение к БД MySQL выполнено...'))
        .catch((err) => console.error('Невозможно подключиться к БД MySQL:', err.message));

    await sequelize.sync({ force: true })
        .then(() => { console.log('База данных синхронизирована ...'); })
        .catch(err => { console.error('Cинхронизация завершилась неудачей ...', err.message); })

})();

