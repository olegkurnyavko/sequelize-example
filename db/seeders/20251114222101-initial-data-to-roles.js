'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    
    await queryInterface.bulkInsert('roles', [
      { roleName: 'Администратор', createdAt: new Date(), updatedAt: new Date() },
      { roleName: 'Директор', createdAt: new Date(), updatedAt: new Date() },
      { roleName: 'Менеджер', createdAt: new Date(), updatedAt: new Date() },
      { roleName: 'Сотрудник', createdAt: new Date(), updatedAt: new Date() },
    ], {});

    
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('roles', null, {});

  }
};
