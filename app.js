const express = require('express');
const session = require('express-session');
const logger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware hệ thống
app.use(express.json());
app.use(logger);
app.use(session({
    secret: 'web-programming-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Để false nếu chạy localhost (http)
}));

// Định tuyến
app.use('/', authRoutes);
app.use('/students', studentRoutes);

// Demo đồng bộ vs bất đồng bộ (Phần 4)
app.get('/heavy-sync', (req, res) => {
    const start = Date.now();
    while (Date.now() - start < 5000) {} // Chặn Event Loop 5s
    res.json({ message: "Đã xong việc nặng (Đồng bộ)" });
});

app.get('/heavy-async', (req, res) => {
    setTimeout(() => {
        res.json({ message: "Đã xong việc nặng (Bất đồng bộ)" });
    }, 5000);
});

// Middleware xử lý lỗi cuối cùng
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server đang chạy tại http://localhost:${PORT}`));