const { sequelize, User, Role } = require('./models');


(async () => {

    try {
        await sequelize.authenticate();
        console.log('Подключение к БД MySQL выполнено...');

        // await sequelize.sync({ force: true });
        // console.log('База данных синхронизирована...');


                
    } catch (err) {
        
        console.error('Ошибка ....', err.message);
    }

})();



