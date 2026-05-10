const User = require('./User');
const Book = require('./Book');
const BorrowRecord = require('./BorrowRecord');
const Reservation = require('./Reservation');
const Notification = require('./Notification');

User.hasMany(BorrowRecord, { foreignKey: 'user_id', as: 'borrowRecords' });
BorrowRecord.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Reservation, { foreignKey: 'user_id', as: 'reservations' });
Reservation.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Book.hasMany(BorrowRecord, { foreignKey: 'book_id', as: 'borrowRecords' });
BorrowRecord.belongsTo(Book, { foreignKey: 'book_id', as: 'book' });

Book.hasMany(Reservation, { foreignKey: 'book_id', as: 'reservations' });
Reservation.belongsTo(Book, { foreignKey: 'book_id', as: 'book' });

module.exports = {
  User,
  Book,
  BorrowRecord,
  Reservation,
  Notification,
};
