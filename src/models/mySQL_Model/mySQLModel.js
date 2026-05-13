import { DataTypes } from 'sequelize';
import sequelizeAiven from '@/lib/mySQL_Aiven/mySQLAiven';

const UserAiven = sequelizeAiven.define('UserAiven', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, 
  },
  phone: {
    type: DataTypes.BIGINT, 
    allowNull: false,
  }
}, {
  tableName: 'nextTableOn', // <-- Updated to your requested name
  timestamps: true,
});

export default UserAiven;