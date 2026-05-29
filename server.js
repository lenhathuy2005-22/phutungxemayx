
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'phutungxemay_secret';

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const DB_FILE = 'db.json';

function readUsers() {
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify([]));
    }

    const data = fs.readFileSync(DB_FILE);
    return JSON.parse(data);
}

function saveUsers(users) {
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    const users = readUsers();

    const existingUser = users.find(u => u.username === username);

    if (existingUser) {
        return res.status(400).json({
            message: 'Tên đăng nhập đã tồn tại'
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: Date.now(),
        username,
        password: hashedPassword
    };

    users.push(newUser);
    saveUsers(users);

    res.json({
        message: 'Đăng ký thành công'
    });
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const users = readUsers();

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.status(400).json({
            message: 'Sai tài khoản'
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: 'Sai mật khẩu'
        });
    }

    const token = jwt.sign(
        {
            id: user.id,
            username: user.username
        },
        SECRET_KEY,
        {
            expiresIn: '1d'
        }
    );

    res.json({
        message: 'Đăng nhập thành công',
        token
    });
});

app.listen(PORT, () => {
    console.log(`Server chạy tại http://localhost:${PORT}`);
});
