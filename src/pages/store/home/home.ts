import { getProducts, getCategories } from "../../../data/data";
import type { Product, CartItem } from "../../../types/product";
import type { ICategoria } from "../../../types/categoria";
import { getCart, saveCart } from "../../../utils/localStorage";

/* ----------------------------------------------------------------------------------------------- */
// SECCIÓN DE PRODUCTOS Y BARRA DE BÚSQUEDA
/* ----------------------------------------------------------------------------------------------- */
const allProducts = getProducts();
// Selecciono mi contenedor principal
const contenedorProductos = document.getElementById(
  "contenedor-productos",
) as HTMLDivElement;

// Función que recibe una lista de productos y los muestra en el HTML.
function cargarProductos(listaDeProductos: Product[]) {
  // Primero limpia el contenedor de modo tal que cuando busque algo nuevo, no se sume debajo de la busqueda anterior.
  contenedorProductos.innerHTML = "";
  // Por cada producto de la lista, crear una "tarjeta".
  listaDeProductos.forEach((producto) => {
    // "Molde" base de la tarjeta  <article>.
    const article = document.createElement("article");
    article.classList.add("product-card");
    article.setAttribute("data-id", producto.id.toString());

    // Extraigo el nombre de su categoría (y si por error no tiene, se le coloca  "Sin categoría").
    const categoriaNombre =
      producto.categorias && producto.categorias.length > 0
        ? producto.categorias[0].nombre
        : "Sin categoría";

    article.innerHTML = `
      <img src="${producto.imagen}" alt="Imagen de ${producto.nombre}" />
      <p>${categoriaNombre}</p>
      <h3>${producto.nombre}</h3>
      <p>
        ${producto.descripcion} <br />
        Precio: <strong>$ ${producto.precio}</strong>
      </p>`;

    //Creacion del botón "Agregar", para agregar al carrito.
    const btnAgregar = document.createElement("button");
    btnAgregar.classList.add("product-card__button");
    btnAgregar.textContent = "+ Agregar";

    //Accion del boton
    btnAgregar.addEventListener("click", () => {
      agregarAlCarrito(producto);
    });

    //Colocar el botón adentro de la tarjeta, y la tarjeta adentro del contenedor del dom.
    article.appendChild(btnAgregar);
    contenedorProductos.appendChild(article);
  });

  //BÚSQUEDA SIN RESULTADOS.
  if (listaDeProductos.length === 0) {
    const mensajeError = document.createElement("h2");
    mensajeError.classList.add("mensaje-error");
    mensajeError.textContent = "No hay productos en esta busqueda";
    contenedorProductos.appendChild(mensajeError);
  }
}

// Función guardar el producto al localStorage
function agregarAlCarrito(productoClickeado: Product) {
  const listaDeCompras: CartItem[] = getCart();

  // Buscar si el item específico esta en la lista
  const productoExistente = listaDeCompras.find(
    (item) => item.id === productoClickeado.id,
  );
  // Si ya existe y lo clickeamos
  if (productoExistente) {
    // le sumamos uno al producto
    productoExistente.cantidad++;
  } else {
    // Si es nuevo, lo creamos y lo sumamos a la lista
    const nuevoItemAlCarrito: CartItem = { ...productoClickeado, cantidad: 1 };
    listaDeCompras.push(nuevoItemAlCarrito);
  }

  // Guarda el carrito actualizado en el Local Storage
  saveCart(listaDeCompras);

  // Mensje a la interfaz.
  alert(`Se agregó al carrito: ${productoClickeado.nombre}`);
}

/* ----------------------------------------------------------------------------------------------- */
// SECCIÓN DE CATEGORÍAS
/* ----------------------------------------------------------------------------------------------- */
// Obtener las categorias y productos desde data.ts.
const categories = getCategories();

// Se selecciona el elemento <ul> del HTML donde se va a inyectar las categorías.
const menuCategorias = document.getElementById(
  "lista-categorias",
) as HTMLUListElement;
// Función para cargar las categoría en la barra lateral.
const cargarCategorias = (categorias: ICategoria[]) => {
  // Opción para ver todas las categorías.
  const liTodo = document.createElement("li");
  liTodo.innerHTML = `<a href="#">Ver todas</a>`;
  liTodo.addEventListener("click", () => {
    cargarProductos(allProducts);
  });
  menuCategorias.appendChild(liTodo);

  // Recorrer cada categoría para crear un <li> con cada una.
  categorias.forEach((categoria) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#">${categoria.nombre}</a>`;

    // Al hacer click, se va a realizar el filtrado
    li.addEventListener("click", () => {
      // Toma los productos originales de data.ts y los filtra.
      const resultadoCategoria = allProducts.filter((producto) => {
        // Uso .some() encontrar alguna categoria coincidiente.
        return producto.categorias?.some(
          (cat) => cat.nombre === categoria.nombre,
        );
      });

      // Carga los resultados filtrados.
      cargarProductos(resultadoCategoria);
    });

    // Inyecta el li físico de categoría adentro del <ul> del HTML.
    menuCategorias.appendChild(li);
  });
};
cargarCategorias(categories);
cargarProductos(allProducts);

/* ----------------------------------------------------------------------------------------------- */
// LOGICA DE BARRA DE BÚSQUEDA
/* ----------------------------------------------------------------------------------------------- */

// Toma la barra de búsqueda.
const inputBuscar = document.getElementById("buscar") as HTMLInputElement;

inputBuscar.addEventListener("input", (e) => {
  // Captura lo que el usuario va tipeando letra a letra y lo pasa a minúsculas.
  const busqueda = (e.target as HTMLInputElement).value.toLowerCase();

  // Filtra sobre el total de productos.
  const resultado = allProducts.filter((producto) => {
    return producto.nombre.toLowerCase().includes(busqueda);
  });
  cargarProductos(resultado);
});
