const { sequelize, User, Role } = require('./app/models');


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');

        await sequelize.sync({ alter: true });
        console.log('База данных синхронизирована...');

        const adminRole = await Role.findOne({ where: { roleName: 'Администратор' } });
        const princRole = await Role.findOne({ where: { roleName: 'Директор' }      });
        const mngrRole = await Role.findOne({  where: { roleName: 'Менеджер' }      });
        const emplRole = await Role.findOne({  where: { roleName: 'Сотрудник'}      });

    

        const john      = await User.findOne({where: { email: 'john@domain.com' }});
        const jane      = await User.findOne({where: { email: 'jane@domain.com' }});
        const ann       = await User.findOne({where: { email: 'ann@domain.com'  }});
        const tom       = await User.findOne({where: { email: 'tom@domain.com'  }});
        const kate      = await User.findOne({where: { email: 'kate@domain.com' }});
        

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



