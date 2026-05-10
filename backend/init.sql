CREATE DATABASE IF NOT EXISTS nchu_library DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE nchu_library;

INSERT IGNORE INTO users (student_id, password, name, department, major, card_status)
VALUES ('2024001', '$2a$10$dummy_hash_replace_after_login', '测试用户', '计算机学院', '软件工程', 'normal');

INSERT IGNORE INTO books (isbn, title, author, publisher, category, call_number, location, description, total_count, available_count) VALUES
('978-7-111-00001', '深入理解计算机系统', 'Randal E. Bryant', '机械工业出版社', '计算机', 'TP3/B915', 'A区3楼', '从程序员视角揭示计算机系统本质', 5, 4),
('978-7-302-00002', '算法导论', 'Thomas H. Cormen', '清华大学出版社', '计算机', 'TP301.6/C811', 'A区3楼', '计算机算法经典教材', 3, 2),
('978-7-115-00003', 'JavaScript高级程序设计', 'Matt Frisbie', '人民邮电出版社', '计算机', 'TP312/F917', 'A区2楼', 'JavaScript核心进阶教程', 4, 3),
('978-7-121-00004', '航空发动机原理', '张明', '电子工业出版社', '航空', 'V23/Z142', 'B区1楼', '航空发动机基本工作原理与结构', 3, 3),
('978-7-5623-00005', '材料科学基础', '李强', '华南理工大学出版社', '材料', 'TB3/L232', 'B区2楼', '材料科学基础知识', 2, 2),
('978-7-111-00006', 'Python编程从入门到实践', 'Eric Matthes', '机械工业出版社', '计算机', 'TP311.56/M433', 'A区2楼', 'Python零基础入门', 6, 5),
('978-7-302-00007', '线性代数', '王华', '清华大学出版社', '数学', 'O151.2/W198', 'A区1楼', '大学本科线性代数教材', 10, 8),
('978-7-04-00008', '大学英语综合教程', '赵芳', '高等教育出版社', '外语', 'H31/Z314', 'C区1楼', '大学英语综合教材', 8, 7);
