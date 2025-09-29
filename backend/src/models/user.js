// backend/src/models/user.js
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { 
      type: DataTypes.STRING(60), 
      allowNull: false,
      validate: {
        len: [10, 60]        // ✅  minimum 10, maximum 60
      }
    },
    email:  { type: DataTypes.STRING(255), allowNull: false, unique: true },
    address:{ type: DataTypes.STRING(400), allowNull: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role:  { type: DataTypes.ENUM('admin','user','store_owner'), defaultValue: 'user' }
  }, {
    tableName: 'users',
    timestamps: true
  });
  return User;
};
