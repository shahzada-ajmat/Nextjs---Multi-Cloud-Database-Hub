import { Sequelize } from 'sequelize';

const POSTGRES_URL = process.env.POSTGRES_URL;

if (!POSTGRES_URL) {
  throw new Error('Please define the POSTGRES_URL environment variable inside .env');
}

const sequelizeNeon = new Sequelize(POSTGRES_URL, {
  dialect: 'postgres',
  dialectModule: require('pg'), 
  logging: false, 
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false 
    }
  }
});

export default sequelizeNeon;