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

const Role = sequelize.define(
    "Role", {
        roleName: DataTypes.STRING
}, {
    tableName: 'roles',
    timestamps: true,
    underscored: false,
}
)


User.belongsToMany(Role, { through: 'user_roles' }); // При необходимости здесь также можно использовать опции
Role.belongsToMany(User, { through: 'user_roles' }); // При необходимости здесь также можно использовать опции


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');

        await sequelize.sync({ force: true });
        console.log('База данных синхронизирована...');


        const adminRole = await Role.create({ roleName: 'Администратор' });
        const princRole = await Role.create({ roleName: 'Директор' });
        const mngrRole  = await Role.create({ roleName: 'Менеджер' });
        const emplRole  = await Role.create({ roleName: 'Сотрудник' });

        const john      = await User.create({ name: 'John Doe',   email: 'john@domain.com' });
        const jane      = await User.create({ name: 'Jane Doe',   email: 'jane@domain.com' });
        const ann       = await User.create({ name: 'Ann Smith',  email: 'ann@domain.com' });
        const tom       = await User.create({ name: 'Tom Smith',  email: 'tom@domain.com'});
        const kate      = await User.create({ name: 'Kate Black', email: 'kate@domain.com' });
        

        await john.addRole([adminRole, princRole]);
        await jane.addRole(mngrRole);
        await kate.addRole(mngrRole);
        await ann.addRole(emplRole);
        await tom.addRole(emplRole);



        const userData = await User.findAll({
            attributes: [ 'id', 'name'],
            include: [{
                model: Role,
                attributes: ['roleName'],
                through: {
                    attributes: [], // не выводим служебные поля из user_roles
                },
            }],
            plane: true,
            raw: true,
        });

        const depData = await Role.findAll({
            attributes: ['id', 'roleName'],
            include: [{
                model: User,
                attributes: ['name', 'email'],
                through: {
                    attributes: [], // не выводим служебные поля из user_roles
                },
            }],
            plain: true, // для запросов, возвращающих одну запись, типа findOne
            raw: true,
        });


        console.log(userData);
        console.log('-----------------------------');

        console.log(JSON.stringify(userData, null, 2));
        console.log('-----------------------------');

        console.log(depData);
        console.log('-----------------------------');
        

        console.log('Запросы выполнены');
        
    } catch (err) {
        
        console.error('Ошибка ....', err.message);
    }

})();



