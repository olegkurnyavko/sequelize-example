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
    departmentName: DataTypes.STRING,
    city: DataTypes.STRING,
}, {
    tableName: 'departments',
    timestamps: true,
    underscored: false,// выбирает стиль имен для автоматически формируемых полей - snakeCase/camelCase, по умолчанию: false, т.е. camelCase
});

// Замечание. Модель - это аналог класса, но не класс; data - это объект; поля - это свойства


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

    try {

        // Получим все записи
        const dataArray = await Department.findAll();
        const dataArray2 = await Department.findAll({ attributes: ['departmentName'] });
        console.log(dataArray);
        console.log(dataArray2);

        // Получим одну запись
        const data = await Department.findByPk(2);
        console.log(data);
        console.log(data.city);

        console.log('Запросы выполнены');
        
    } catch (error) {
        
        console.error('Запросы не выполнены ....', err.message);
    }

})();



