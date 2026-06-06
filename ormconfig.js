const LOCAL_DATABASE = 'local_db.sqlite';

module.exports = {
    type: 'sqlite',
    database: LOCAL_DATABASE,
    entities: [__dirname + '/../**/*.entity.{js,ts}'],
    migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
}