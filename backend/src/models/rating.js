// backend/src/models/rating.js
module.exports = (sequelize, DataTypes) => {
  const Rating = sequelize.define('Rating', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    value: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
    response: { type: DataTypes.STRING(1000), allowNull: true } // owner reply
  }, {
    tableName: 'ratings',
    timestamps: true
  });
  return Rating;
};
