let students = [
    { id: 1, name: "Nguyen Van A", email: "a@gmail.com", age: 20, class: "CNTT1", isDeleted: false },
    { id: 2, name: "Tran Thi B", email: "b@gmail.com", age: 21, class: "CNTT2", isDeleted: false }
];

// CRUD & Phân trang, Tìm kiếm
exports.getAll = (req, res) => {
    let { name, class: className, sort, page = 1, limit = 2 } = req.query;
    let result = students.filter(s => !s.isDeleted);

    if (name) result = result.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
    if (className) result = result.filter(s => s.class === className);
    if (sort === 'age_desc') result.sort((a, b) => b.age - a.age);

    const total = result.length;
    const startIndex = (page - 1) * limit;
    const data = result.slice(startIndex, startIndex + parseInt(limit));

    res.json({ page: parseInt(page), limit: parseInt(limit), total, data });
};

// Thêm mới + Validation
exports.create = (req, res) => {
    const { name, email, age, class: className } = req.body;
    if (!name || name.length < 2) return res.status(400).json({ msg: "Tên >= 2 ký tự" });
    if (age < 16 || age > 60) return res.status(400).json({ msg: "Tuổi từ 16-60" });
    if (students.find(s => s.email === email)) return res.status(400).json({ msg: "Email đã tồn tại" });

    const newStudent = { id: Date.now(), name, email, age, class: className, isDeleted: false };
    students.push(newStudent);
    res.status(201).json(newStudent);
};

// Soft delete
exports.delete = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ msg: "Không tìm thấy" });
    student.isDeleted = true;
    res.json({ message: "Đã xóa (Soft delete)" });
};

// Thống kê (Phần 5)
exports.getStats = (req, res) => {
    const active = students.filter(s => !s.isDeleted);
    const totalAge = active.reduce((sum, s) => sum + s.age, 0);
    res.json({
        total: students.length,
        active: active.length,
        deleted: students.length - active.length,
        averageAge: active.length ? (totalAge / active.length).toFixed(2) : 0
    });
};
// Thống kê theo lớp (Phần 5.2)
exports.getStatsByClass = (req, res) => {
    const activeDocs = students.filter(s => !s.isDeleted);
    
    // Dùng object để đếm số lượng từng lớp
    const classCount = activeDocs.reduce((acc, s) => {
        acc[s.class] = (acc[s.class] || 0) + 1;
        return acc;
    }, {});

    // Chuyển object thành mảng format [{ class: "...", count: ... }]
    const result = Object.keys(classCount).map(className => ({
        class: className,
        count: classCount[className]
    }));

    res.json(result);
};