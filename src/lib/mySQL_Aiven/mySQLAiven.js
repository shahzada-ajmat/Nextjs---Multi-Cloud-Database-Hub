import { Sequelize } from 'sequelize';

const MYSQL_URL = process.env.MYSQL_URL;

if (!MYSQL_URL) {
  throw new Error('Please define the MYSQL_URL environment variable inside .env');
}

const sequelizeAiven = new Sequelize(MYSQL_URL, {
  dialect: 'mysql',
  dialectModule: require('mysql2'), 
  logging: false, // Keeps your terminal clean
  dialectOptions: {
    ssl: {
      rejectUnauthorized: false 
    }
  }
});

export default sequelizeAiven;