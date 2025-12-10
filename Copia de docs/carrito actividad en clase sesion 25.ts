let carrito = [];
let total = 0;

document.getElementById("carrito-icono").addEventListener("click", function() {
    const carritoDiv = document.getElementById("carrito");
    carritoDiv.style.display = carritoDiv.style.display === "none" ? "block" : "none";
});

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });

    total += precio;
    document.getElementById("total").innerText = total;

    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.nombre} - $${item.precio} 
            <button onclick="eliminar(${index})">X</button>`;
        lista.appendChild(li);
    });

    document.getElementById("contador").innerText = carrito.length;
}

function eliminar(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarCarrito();
    document.getElementById("total").innerText = total;
}