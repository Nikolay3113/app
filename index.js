// Было:
const port = 3000;
app.listen(port);

// Стало:
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});