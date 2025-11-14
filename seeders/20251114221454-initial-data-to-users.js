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
    
    await queryInterface.bulkInsert('users', [
      { name: 'John Doe',   email: 'john@domain.com', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Jane Doe',   email: 'jane@domain.com', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Ann Smith',  email: 'ann@domain.com' , createdAt: new Date(), updatedAt: new Date() },
      { name: 'Tom Smith',  email: 'tom@domain.com' , createdAt: new Date(), updatedAt: new Date() },
      { name: 'Kate Black', email: 'kate@domain.com', createdAt: new Date(), updatedAt: new Date() }
    ], {});
     
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('users', null, {});

  }
};
