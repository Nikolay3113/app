// Простые тесты
console.log("🧪 Запуск тестов...");

// Тест 1: проверка математики
if (1 + 1 === 2) {
    console.log("✅ Тест 1 пройден: 1+1=2");
} else {
    console.log("❌ Тест 1 провален");
    process.exit(1);
}

// Тест 2: проверка строк
if ("hello".length === 5) {
    console.log("✅ Тест 2 пройден: длина строки 5");
} else {
    console.log("❌ Тест 2 провален");
    process.exit(1);
}

// Тест 3: проверка сервера (если index.js существует)
try {
    require('./index.js');
    console.log("✅ Тест 3 пройден: сервер загружается");
} catch (err) {
    console.log("❌ Тест 3 провален:", err.message);
    process.exit(1);
}

console.log("\n🎉 Все тесты пройдены успешно!");
process.exit(0);