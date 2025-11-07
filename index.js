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

// Создадим модель User
const User = sequelize.define(
    "User", {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    departmentId: {
        type: DataTypes.INTEGER,
        references: {
            model: Department,
            key: 'id',
        },
        onDelete: 'CASCADE', 
        onUpdate: 'CASCADE',
    }
}, {
    tableName: 'users',
    timestamps: true,
    underscored: false,
});


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');
    } catch (err) {
        console.error('Невозможно подключиться к БД MySQL:', err.message);
    }

    try {

        await sequelize.sync({ force: true });
        console.log('База данных синхронизирована...');

    } catch (err) {
        console.error('Синхронизация завершилась неудачей ....', err.message); 
    }

    try {

        const deps = await Department.bulkCreate([
            { departmentName: 'Разработка', city: 'Омск' },
            { departmentName: 'Продажи',    city: 'Москва' },
            { departmentName: 'Маркетинг',  city: 'СПб' },
            { departmentName: 'HR',         city: 'New York' },
        ]);

        const byName = Object.fromEntries(deps.map(d => [d.departmentName, d.id]));

        await User.bulkCreate([
            { name: 'John Doe', email: 'john@domain.com', departmentId: byName['Продажи'] },
            { name: 'Jane Doe', email: 'jane@domain.com', departmentId: byName['Маркетинг'] },
            { name: 'Ann Smith', email: 'ann@domain.com', departmentId: byName['Разработка'] },
            { name: 'Tom Smith', email: 'tom@domain.com', departmentId: byName['HR'] },
        ]);
 
        console.log('Запросы выполнены');
        
    } catch (error) {
        
        console.error('Запросы не выполнены ....', err.message);
    }

})();



