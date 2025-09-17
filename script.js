document.getElementById('pedidoForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;

    const data = {
        nombre: form.nombre.value,
        direccion: form.direccion.value,
        productos: form.productos.value,
        total: form.total.value
    };

    const res = await fetch('/pedido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const result = await res.json();
    document.getElementById('mensaje').innerText = result.message;
});

document.getElementById('limpiar').addEventListener('click', () => {
    document.getElementById('pedidoForm').reset();
    document.getElementById('mensaje').innerText = '';
});