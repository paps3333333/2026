const express = require('express');
const db = require('./db');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
app.use(cors());

// 註冊 API
app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: '請輸入帳號密碼' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';
    db.query(sql, [email, hashedPassword], (err) => {
        if (err) return res.status(500).json({ msg: '註冊失敗，帳號可能已存在' });
        res.json({ success: true, msg: '註冊成功' });
    });
});

// 登入 API
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email], async (err, results) => {
        if (err) return res.status(500).json({ msg: '資料庫錯誤' });
        if (results.length === 0) return res.status(400).json({ msg: '帳號不存在' });

        const match = await bcrypt.compare(password, results[0].password);
        if (!match) return res.status(400).json({ msg: '密碼錯誤' });

        res.json({ success: true, msg: '登入成功', user: { id: results[0].id, email: results[0].email } });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));