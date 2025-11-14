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


// Создадим модель User
const User = sequelize.define(
    "User", {
        name: DataTypes.STRING,
        email: DataTypes.STRING,
}, {
    tableName: 'users',
    timestamps: true,
    underscored: false,
});

const Department = sequelize.define(
    "Department", {
        departmentName: DataTypes.STRING
    }
)


Department.hasMany(User);   // При необходимости здесь также можно использовать опции
User.belongsTo(Department); // При необходимости здесь также можно использовать опции


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');

        await sequelize.sync({ force: true });
        console.log('База данных синхронизирована...');


        const devDep    = await Department.create({ departmentName: 'Разработка' });
        const salesDep  = await Department.create({ departmentName: 'Продажи' });
        const marketDep = await Department.create({ departmentName: 'Маркетинг' });
        const hrDep     = await Department.create({ departmentName: 'HR' });

        const john      = await User.create({ name: 'John Doe',   email: 'john@domain.com' });
        const jane      = await User.create({ name: 'Jane Doe',   email: 'jane@domain.com' });
        const ann       = await User.create({ name: 'Ann Smith',  email: 'ann@domain.com' });
        const tom       = await User.create({ name: 'Tom Smith', email: 'tom@domain.com'});
        const kate      = await User.create({ name: 'Kate Black', email: 'kate@domain.com' });
        
        await salesDep.addUser(john);
        await marketDep.addUser(jane);
        await hrDep.addUser(ann);
        await devDep.addUser(tom);
        await devDep.addUser(kate);


        const userData = await User.findAll({
            attributes: [ 'id', 'name'],
            include: [{ model: Department, attributes: ['departmentName'] }],
            plane: true,
            raw: true,
        });

        const depData = await Department.findAll({
            attributes: ['id', 'departmentName'],
            include: [{ model: User, attributes: ['name', 'email'] }],
            plane: true,
            raw: true,
        });


        console.log(userData);
        console.log('-----------------------------');
        
        console.log(depData);
        

        console.log('Запросы выполнены');
        
    } catch (err) {
        
        console.error('Ошибка ....', err.message);
    }

})();



