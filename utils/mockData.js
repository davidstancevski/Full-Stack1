const config = require('../config');

let users = [];
let nextUserId = 1;
let ledgerEntries = [];
let nextLedgerId = 1;

const initializeMockData = () => {
  users = [
    {
      id: '1',
      name: 'Demo Player 1',
      email: 'player1@demo.com',
      password: 'hashed_password_demo',
      chipsAmount: config.INITIAL_CHIPS_AMOUNT,
      type: 0,
      created: new Date(),
    },
    {
      id: '2',
      name: 'Demo Player 2',
      email: 'player2@demo.com',
      password: 'hashed_password_demo',
      chipsAmount: config.INITIAL_CHIPS_AMOUNT,
      type: 0,
      created: new Date(),
    },
  ];

  nextUserId = 3;

  ledgerEntries = [
    {
      id: '1',
      userId: '1',
      type: 'DEPOSIT',
      amount: 1000,
      balanceAfter: 1000,
      description: 'Initial demo balance',
      created: new Date('2026-05-01T10:00:00Z'),
    },
    {
      id: '2',
      userId: '1',
      type: 'BUY_IN',
      amount: -200,
      balanceAfter: 800,
      description: 'Joined Texas Holdem table',
      created: new Date('2026-05-02T12:30:00Z'),
    },
    {
      id: '3',
      userId: '1',
      type: 'WIN',
      amount: 450,
      balanceAfter: 1250,
      description: 'Won table hand',
      created: new Date('2026-05-03T16:45:00Z'),
    },
  ];

  nextLedgerId = 4;
};

initializeMockData();

const mockDataStore = {
  users: {
    findById: (id) => {
      if (!id) return null;
      return users.find((user) => user.id === String(id)) || null;
    },

    findOne: (query) => {
      if (!query) return null;

      if (query.email) {
        return users.find((user) => user.email.toLowerCase() === query.email.toLowerCase().trim()) || null;
      }

      if (query.name) {
        return users.find((user) => user.name.toLowerCase() === query.name.toLowerCase().trim()) || null;
      }

      return null;
    },

    create: (userData) => {
      if (!userData || !userData.email || !userData.name) {
        throw new Error('Invalid user data');
      }

      const newUser = {
        id: String(nextUserId++),
        name: userData.name.trim(),
        email: userData.email.toLowerCase().trim(),
        password: userData.password,
        chipsAmount: userData.chipsAmount || config.INITIAL_CHIPS_AMOUNT,
        type: userData.type || 0,
        created: new Date(),
      };

      users.push(newUser);
      return newUser;
    },

    update: (id, updateData) => {
      if (!id || !updateData) return null;

      const userIndex = users.findIndex((user) => user.id === String(id));
      if (userIndex === -1) return null;

      users[userIndex] = {
        ...users[userIndex],
        ...updateData,
        id: users[userIndex].id,
        created: users[userIndex].created,
      };

      return users[userIndex];
    },

    getUserWithoutPassword: (user) => {
      if (!user) return null;
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    },

    findAll: () => {
      return users.map((user) => mockDataStore.users.getUserWithoutPassword(user));
    },

    reset: () => {
      initializeMockData();
    },
  },

  ledger: {
    findByUserId: (userId) => {
      return ledgerEntries.filter((entry) => entry.userId === String(userId));
    },

    findAll: () => {
      return ledgerEntries;
    },
  },
};

module.exports = mockDataStore;