const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const PDFDocument = require('pdfkit');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Endpoint para recibir pedidos
app.post('/pedido', async (req, res) => {
    const { nombre, direccion, productos, total } = req.body;

    // Crear PDF
    const doc = new PDFDocument();
    const fileName = `comprobante_${Date.now()}.pdf`;
    const filePath = `comprobantes/${fileName}`;
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(20).text('Comprobante de Pedido', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`Nombre: ${nombre}`);
    doc.text(`Dirección: ${direccion}`);
    doc.text(`Productos: ${productos}`);
    doc.text(`Total: $${total}`);
    doc.end();

    // Enviar a Telegram
    const telegramMessage = `
Nuevo pedido DB_Fashion:
Nombre: ${nombre}
Dirección: ${direccion}
Productos: ${productos}
Total: $${total}
PDF: ${fileName}
`;
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: telegramMessage })
    });

    res.send({ success: true, message: 'Pedido recibido y enviado a Telegram' });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));