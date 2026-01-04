const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '528591abc',  // <-- 改成你自己的
    database: 'cinema_system'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL 連線成功');
});

module.exports = db;
