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
}, {
    tableName: 'users',
    timestamps: true,
    underscored: false,
});

const Email = sequelize.define(
    "Email", {
        email: DataTypes.STRING
    }
)

// Опции в обеих ассоциациях должны обязательно совпадать
User.hasOne(Email, {
    foreignKey: 'UserId',
    sourceKey: 'id',
    as: 'aliasEmail',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

Email.belongsTo(User, {
    foreignKey: 'UserId',
    sourceKey: 'id',
    as: 'aliasEmail',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');

        await sequelize.sync({ force: true });
        console.log('База данных синхронизирована...');


        const john = await User.create({ name: 'John Doe', });
        const jane = await User.create({ name: 'Jane Doe',    });

        const johnEmail = await Email.create({ email: 'john@domain.com', });
        
        await john.setAliasEmail(johnEmail);
        await jane.createAliasEmail({ email: 'jane@domain.com', });

        const data = await User.findByPk(2, {
            attributes: [ 'id', 'name'],
            include: [{ model: Email, as: 'aliasEmail', attributes: ['email'] }],
            plane: true,
            raw: true,
        });

        console.log(data);
        

        console.log('Запросы выполнены');
        
    } catch (err) {
        
        console.error('Ошибка ....', err.message);
    }

})();



