// ======================================
// INVENTARIO CBTIS 157 - MONGODB
// ======================================

const API = '/api/productos';

const productForm = document.getElementById('productForm');
const productTable = document.getElementById('productTable');

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const stockFilter = document.getElementById('stockFilter');

const formMessage = document.getElementById('formMessage');
const emptyMessage = document.getElementById('emptyMessage');
const cancelEdit = document.getElementById('cancelEdit');

let productos = [];


// ======================================
// COMUNICACIÓN CON EL SERVIDOR
// ======================================

async function solicitar(url, opciones = {}) {

    const response = await fetch(url, {
        ...opciones,

        headers: {
            'Content-Type': 'application/json',
            ...opciones.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || 'Ocurrió un error.');
    }

    return data;

}


// ======================================
// CONSULTAR PRODUCTOS
// ======================================

async function cargarProductos() {

    try {

        productos = await solicitar(API);

        actualizarSistema();

    } catch (error) {

        console.error(error);

        formMessage.textContent =
            'No se pudo conectar con el inventario. Verifica que el servidor esté activo.';

    }

}


// ======================================
// DETERMINAR ESTADO DEL PRODUCTO
// ======================================

function obtenerEstado(stock) {

    if (stock === 0) {

        return {
            texto: 'Agotado',
            clase: 'out'
        };

    }

    if (stock <= 10) {

        return {
            texto: 'Stock bajo',
            clase: 'low'
        };

    }

    return {
        texto: 'Disponible',
        clase: 'available'
    };

}


// ======================================
// MOSTRAR PRODUCTOS
// ======================================

function mostrarProductos() {

    const busqueda = searchInput.value
        .trim()
        .toLowerCase();

    const categoria = categoryFilter.value;

    const estadoSeleccionado = stockFilter.value;


    const filtrados = productos.filter(producto => {

        const coincideNombre = producto.nombre
            .toLowerCase()
            .includes(busqueda);

        const coincideCategoria =
            categoria === 'Todas' ||
            producto.categoria === categoria;

        const estado = obtenerEstado(producto.stock);

        const coincideEstado =
            estadoSeleccionado === 'Todos' ||
            estado.texto === estadoSeleccionado;

        return (
            coincideNombre &&
            coincideCategoria &&
            coincideEstado
        );

    });


    productTable.innerHTML = '';

    emptyMessage.hidden = filtrados.length !== 0;


    filtrados.forEach(producto => {

        const fila = document.createElement('tr');


        // PRODUCTO

        const celdaProducto = document.createElement('td');

        const nombre = document.createElement('span');

        nombre.className = 'product-name';

        nombre.textContent = producto.nombre;


        const descripcion = document.createElement('small');

        descripcion.className = 'product-subtitle';

        descripcion.textContent = 'Artículo escolar';

        celdaProducto.append(nombre, descripcion);


        // CATEGORÍA

        const celdaCategoria = document.createElement('td');

        celdaCategoria.textContent = producto.categoria;


        // PRECIO

        const celdaPrecio = document.createElement('td');

        celdaPrecio.textContent =
            '$' + Number(producto.precio).toFixed(2);


        // EXISTENCIAS

        const celdaStock = document.createElement('td');

        const controles = document.createElement('div');

        controles.className = 'stock-controls';


        const menos = document.createElement('button');

        menos.type = 'button';

        menos.textContent = '−';

        menos.setAttribute(
            'aria-label',
            `Restar una unidad de ${producto.nombre}`
        );


        const cantidad = document.createElement('span');

        cantidad.className = 'stock-number';

        cantidad.textContent = producto.stock;


        const mas = document.createElement('button');

        mas.type = 'button';

        mas.textContent = '+';

        mas.setAttribute(
            'aria-label',
            `Agregar una unidad de ${producto.nombre}`
        );


        menos.addEventListener('click', () => {
            modificarStock(producto._id, -1);
        });

        mas.addEventListener('click', () => {
            modificarStock(producto._id, 1);
        });


        controles.append(menos, cantidad, mas);

        celdaStock.appendChild(controles);


        // ESTADO

        const celdaEstado = document.createElement('td');

        const estado = obtenerEstado(producto.stock);

        const etiqueta = document.createElement('span');

        etiqueta.className = `status ${estado.clase}`;

        etiqueta.textContent = estado.texto;

        celdaEstado.appendChild(etiqueta);


        // ACCIONES

        const celdaAcciones = document.createElement('td');

        const acciones = document.createElement('div');

        acciones.className = 'action-buttons';


        const editar = document.createElement('button');

        editar.type = 'button';

        editar.textContent = 'Editar';

        editar.addEventListener('click', () => {
            editarProducto(producto._id);
        });


        const eliminar = document.createElement('button');

        eliminar.type = 'button';

        eliminar.textContent = 'Eliminar';

        eliminar.className = 'delete-button';

        eliminar.addEventListener('click', () => {
            eliminarProducto(producto._id);
        });


        acciones.append(editar, eliminar);

        celdaAcciones.appendChild(acciones);


        // AGREGAR FILA

        fila.append(
            celdaProducto,
            celdaCategoria,
            celdaPrecio,
            celdaStock,
            celdaEstado,
            celdaAcciones
        );

        productTable.appendChild(fila);

    });


    document.getElementById('productCount').textContent =
        `${filtrados.length} de ${productos.length} productos mostrados`;

}


// ======================================
// ACTUALIZAR EXISTENCIAS
// ======================================

async function modificarStock(id, cantidad) {

    try {

        await solicitar(`${API}/${id}/stock`, {

            method: 'PATCH',

            body: JSON.stringify({
                cantidad
            })

        });

        await cargarProductos();

    } catch (error) {

        alert(error.message);

    }

}


// ======================================
// ACTUALIZAR ESTADÍSTICAS
// ======================================

function actualizarEstadisticas() {

    const totalProductos = productos.length;


    const totalUnidades = productos.reduce(
        (total, producto) => total + producto.stock,
        0
    );


    const stockBajo = productos.filter(
        producto =>
            producto.stock > 0 &&
            producto.stock <= 10
    ).length;


    const agotados = productos.filter(
        producto => producto.stock === 0
    ).length;


    document.getElementById('totalProducts').textContent =
        totalProductos;

    document.getElementById('totalUnits').textContent =
        totalUnidades;

    document.getElementById('lowStock').textContent =
        stockBajo;

    document.getElementById('outStock').textContent =
        agotados;

}


// ======================================
// REGISTRAR O ACTUALIZAR PRODUCTO
// ======================================

productForm.addEventListener('submit', async event => {

    event.preventDefault();


    const id = document.getElementById('productId').value;


    const nombre = document.getElementById('productName')
        .value.trim();


    const categoria = document.getElementById('productCategory')
        .value;


    const precio = Number(
        document.getElementById('productPrice').value
    );


    const stock = Number(
        document.getElementById('productStock').value
    );


    // VALIDACIÓN

    if (
        !nombre ||
        !categoria ||
        !Number.isFinite(precio) ||
        precio < 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {

        formMessage.textContent =
            'Verifica los datos ingresados.';

        return;

    }


    const datos = {
        nombre,
        categoria,
        precio,
        stock
    };


    const boton = productForm.querySelector(
        'button[type="submit"]'
    );

    boton.disabled = true;


    try {

        if (id) {

            // ACTUALIZAR PRODUCTO

            await solicitar(`${API}/${id}`, {

                method: 'PUT',

                body: JSON.stringify(datos)

            });

            formMessage.textContent =
                'Producto actualizado correctamente.';

        } else {

            // REGISTRAR PRODUCTO

            await solicitar(API, {

                method: 'POST',

                body: JSON.stringify(datos)

            });

            formMessage.textContent =
                'Producto registrado correctamente.';

        }


        limpiarFormulario();

        await cargarProductos();


    } catch (error) {

        formMessage.textContent = error.message;

    } finally {

        boton.disabled = false;

    }

});


// ======================================
// EDITAR PRODUCTO
// ======================================

function editarProducto(id) {

    const producto = productos.find(
        item => item._id === id
    );

    if (!producto) return;


    document.getElementById('productId').value =
        producto._id;

    document.getElementById('productName').value =
        producto.nombre;

    document.getElementById('productCategory').value =
        producto.categoria;

    document.getElementById('productPrice').value =
        producto.precio;

    document.getElementById('productStock').value =
        producto.stock;


    document.getElementById('formTitle').textContent =
        'Editar producto';


    productForm.querySelector(
        'button[type="submit"]'
    ).textContent = 'Guardar cambios';


    cancelEdit.hidden = false;


    document.getElementById('agregar').scrollIntoView({
        behavior: 'smooth'
    });

}


// ======================================
// ELIMINAR PRODUCTO
// ======================================

async function eliminarProducto(id) {

    const producto = productos.find(
        item => item._id === id
    );

    if (!producto) return;


    const confirmar = confirm(
        `¿Deseas eliminar "${producto.nombre}" del inventario?`
    );

    if (!confirmar) return;


    try {

        await solicitar(`${API}/${id}`, {

            method: 'DELETE'

        });


        formMessage.textContent =
            'Producto eliminado correctamente.';


        await cargarProductos();


    } catch (error) {

        alert(error.message);

    }

}


// ======================================
// LIMPIAR FORMULARIO
// ======================================

function limpiarFormulario() {

    productForm.reset();

    document.getElementById('productId').value = '';


    document.getElementById('formTitle').textContent =
        'Registrar producto';


    productForm.querySelector(
        'button[type="submit"]'
    ).textContent = 'Guardar producto';


    cancelEdit.hidden = true;

}


// ======================================
// CANCELAR EDICIÓN
// ======================================

cancelEdit.addEventListener('click', () => {

    limpiarFormulario();

    formMessage.textContent = '';

});


// ======================================
// BUSCADOR Y FILTROS
// ======================================

searchInput.addEventListener(
    'input',
    mostrarProductos
);

categoryFilter.addEventListener(
    'change',
    mostrarProductos
);

stockFilter.addEventListener(
    'change',
    mostrarProductos
);


// ======================================
// ACTUALIZAR SISTEMA
// ======================================

function actualizarSistema() {

    mostrarProductos();

    actualizarEstadisticas();

}


// ======================================
// INICIAR SISTEMA
// ======================================

cargarProductos();


// Actualizar datos cada 5 segundos.

setInterval(cargarProductos, 5000);