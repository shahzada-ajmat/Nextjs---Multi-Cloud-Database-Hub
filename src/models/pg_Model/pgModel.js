import { DataTypes } from 'sequelize';
import sequelizeNeon from '@/lib/pg_Neon/pgNeon';

const UserNeon = sequelizeNeon.define('UserNeon', {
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
  tableName: 'nextTableOn', 
  timestamps: true,
});

export default UserNeon;