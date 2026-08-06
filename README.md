# FastMarket

E-commerce desarrollado con **React + TypeScript + Firebase**, que permite a los usuarios explorar un catálogo de productos, visualizar sus detalles, agregarlos al carrito y finalizar una compra generando una orden en Firestore.

---

# 🚀 Demo

**Aplicación:** No disponible

**Credenciales:** No aplica.

---

# 🎯 Objetivo

Fast Market es una aplicación web desarrollada como proyecto final con el objetivo de simular el funcionamiento de un e-commerce moderno.

El proyecto permite gestionar un catálogo de productos almacenados en Firebase Firestore, visualizar información detallada de cada producto, administrar un carrito de compras y generar órdenes de compra. Además, incorpora autenticación mediante Firebase Authentication para la gestión de usuarios.

---

# ✅ Funcionalidades

- ✔ Registro e inicio de sesión mediante Firebase Authentication.
- ✔ Catálogo de productos obtenido desde Firestore.
- ✔ Filtrado de productos por categoría.
- ✔ Vista de detalle de cada producto.
- ✔ Carrito de compras con Context API.
- ✔ Agregar y eliminar productos del carrito.
- ✔ Cálculo automático del total de la compra.
- ✔ Generación de órdenes en Firestore.
- ✔ Gestión del stock disponible durante la compra.
- ✔ Navegación mediante React Router.
- ✔ Imágenes locales para los productos.
- ✔ Diseño responsive utilizando Tailwind CSS.

---

# 🛠 Stack Tecnológico

- React
- TypeScript (TSX)
- React Router DOM
- Firebase Authentication
- Firebase Firestore
- Vite
- Tailwind CSS
- Context API
- Hooks personalizados

---

# 📋 Requisitos

- Node.js 18 o superior
- npm

---

# ⚙ Instalación

Clonar el repositorio

```bash
git clone https://github.com/FrancoMTello/Ecommerce-Coder.git
```

Ingresar al proyecto

```bash
cd ecommerce
```

Instalar dependencias

```bash
npm install
```

Ejecutar la aplicación

```bash
npm run dev
```

---

# 🔑 Variables de entorno

Crear un archivo `.env` en la raíz del proyecto.

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

> **Importante:** No subir las credenciales reales al repositorio.

---

# 📁 Estructura del proyecto

```
src/
│
├── assets/
├── auth/
├── components/
│   ├── cart/
│   ├── layout/
│   ├── product/
│   └── common/
│
├── context/
│   ├── AuthProvider.tsx
│   └── CartProvider.tsx
│
├── firebase/
│   └── config.ts
│
├── hooks/
│   └── useProducts.ts
│
├── routes/
│   └── routes.tsx
│
├── services/
│   ├── productService.ts
│   ├── orderService.ts
│   └── authService.ts
│
├── types/
│
└── views/
```

### Components

Contiene todos los componentes reutilizables de la interfaz.

### Views

Representan las distintas páginas de la aplicación.

### Services

Centralizan la comunicación con Firebase (Firestore y Authentication).

### Context

Gestiona el estado global de la aplicación, como el carrito de compras y el usuario autenticado.

### Hooks

Implementan lógica reutilizable para la obtención de datos y otras funcionalidades.

### Routes

Configuran la navegación mediante React Router.

---

# 💡 Decisiones Técnicas

La aplicación fue desarrollada utilizando una arquitectura basada en componentes reutilizables para facilitar el mantenimiento y la escalabilidad del proyecto.

Se implementó React Router para separar las distintas pantallas de la aplicación, permitiendo una navegación clara entre catálogo, detalle del producto, carrito, checkout, perfil y autenticación.

La comunicación con Firebase se encuentra encapsulada dentro de servicios específicos (`productService`, `orderService`), evitando que las vistas accedan directamente a Firestore y manteniendo una mejor separación de responsabilidades.

El estado global del carrito y del usuario autenticado se administra mediante Context API junto con hooks personalizados, eliminando la necesidad de realizar prop drilling entre componentes.

---

# 🛒 Flujo de uso

1. Registrarse o iniciar sesión.
2. Explorar el catálogo de productos.
3. Filtrar productos por categoría.
4. Seleccionar un producto para visualizar su detalle.
5. Agregar productos al carrito.
6. Revisar el carrito de compras.
7. Completar los datos del comprador.
8. Confirmar la compra.
9. Generar una orden almacenada en Firebase Firestore.

---

# 📸 Capturas

Se pueden agregar imágenes de:

- Pantalla principal.
- Detalle del producto.
- Carrito.
- Checkout.
- Orden generada.

---

# 📈 Mejoras futuras

- Persistencia del carrito utilizando Local Storage.
- Panel de administración para productos.
- Gestión automática del stock mediante transacciones de Firestore.
- Integración con pasarelas de pago.
- Lista de favoritos persistente.
- Historial de compras.
- Búsqueda de productos.
- Paginación y ordenamiento del catálogo.

---

# 👨‍💻 Autor

**Franco Tello**

---

# 🔗 Enlaces

**Repositorio GitHub**

https://github.com/FrancoMTello/Ecommerce-Coder


# Funcionamiento de los contextos utilizados
La aplicación utiliza **React Context API** para compartir estado global entre los distintos componentes sin necesidad de pasar propiedades (prop drilling).

## CartProvider

**Propósito**

Gestionar el estado global del carrito de compras.

**Qué expone**

- `cart`: productos agregados al carrito.
- `addItem(product, quantity)`: agrega un producto al carrito.
- `removeItem(id)`: elimina un producto.
- `clearCart()`: vacía el carrito.
- `isInCart(id)`: verifica si un producto ya fue agregado.
- `getItemQuantity(id)`: devuelve la cantidad de un producto en el carrito.
- `totalItems`: cantidad total de productos.
- `totalPrice`: precio total de la compra.

**Dónde se inicializa**

El `CartProvider` envuelve toda la aplicación para que cualquier componente pueda acceder al carrito.

**Cómo se consume**

Mediante el hook personalizado:

```tsx
const { cart, addItem, totalPrice } = useCart();
```

**Flujo**

1. Se monta `CartProvider`.
2. Se inicializa el estado del carrito.
3. Las vistas (`ProductDetailPage`, `CartPage`, `CheckoutPage`, `CartWidget`) consumen el contexto para mostrar y modificar la información.

---

## AuthProvider

**Propósito**

Gestionar la autenticación del usuario utilizando Firebase Authentication.

**Qué expone**

- `user`
- `loading`
- `isAuthenticated`
- `logout()`

**Funcionamiento**

Al iniciar la aplicación, `AuthProvider` escucha los cambios de autenticación mediante `onAuthStateChanged`. Cuando un usuario inicia sesión, obtiene su información desde la colección `usuarios` en Firestore y la comparte con toda la aplicación.

**Cómo se consume**

```tsx
const { user, isAuthenticated } = useAuth();
```

---

# 🔥 Firestore (Estructura de la base de datos)

La aplicación utiliza **Cloud Firestore** como base de datos NoSQL.

## Colección: `products`

Cada documento representa un producto del catálogo.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | string | Identificador del producto (ID del documento) |
| name | string | Nombre del producto |
| description | string | Descripción |
| price | number | Precio |
| stock | number | Stock disponible |
| category | string | Categoría |
| image | string | Nombre o ruta de la imagen |

Ejemplo:

```json
{
  "name": "Jean Slim Fit Azul",
  "description": "Jean elastizado de corte slim fit",
  "price": 95000,
  "stock": 15,
  "category": "Pantalones",
  "image": "jean.jpg"
}
```

---

## Colección: `orders`

Al confirmar una compra se genera automáticamente una orden.

Cada documento contiene:

| Campo | Tipo |
|-------|------|
| buyer | object |
| items | array |
| total | number |
| createdAt | timestamp |

Ejemplo:

```json
{
  "buyer": {
    "name": "Franco",
    "email": "franco@email.com",
    "phone": "2611234567"
  },
  "items": [
    {
      "id": "abc123",
      "name": "Jean Slim Fit Azul",
      "price": 95000,
      "quantity": 2
    }
  ],
  "total": 190000,
  "createdAt": "Timestamp"
}
```

---

## Colección: `usuarios`

Al registrarse un usuario se almacena su información básica.

Campos principales:

| Campo | Tipo |
|-------|------|
| uid | string |
| nombre | string |
| email | string |
| rol | string |

---

## Relaciones

La aplicación no utiliza subcolecciones.

Cada colección es independiente:

- `products`
- `orders`
- `usuarios`

Las referencias entre ellas se realizan mediante IDs cuando es necesario.

---

# 🧪 Configuración de Firestore

Para ejecutar el proyecto correctamente es necesario crear las siguientes colecciones en Firestore:

- `products`
- `orders`
- `usuarios`

En la colección `products` cada documento debe contener los siguientes campos:

```text
name
description
price
stock
category
image
```

Las imágenes utilizadas en este proyecto se almacenan localmente dentro de:

```
public/images
```

El campo `image` almacena únicamente el nombre del archivo, por ejemplo:

```
Nike.jpg
jean.jpg
Monitor.jpg
```

La aplicación construye automáticamente la ruta correspondiente (`/images/...`) al renderizar los productos.


# Dificultades encontradas durante el desarollo

-Creacion de un contexto
-Manejo de estado de cart 
-Logica de itemcount 
-Logica de checkout 
-Separación de hooks en el proyecto



# Conclusiones

El desarrollo de este proyecto permitió aplicar los conceptos fundamentales de React y Firebase en un caso de uso real, como la creación de un e-commerce.

React demostró ser una herramienta muy útil para construir interfaces dinámicas mediante componentes reutilizables, facilitando la organización del código y el mantenimiento de la aplicación. Por su parte, Firebase simplificó la implementación de la autenticación de usuarios y la persistencia de datos mediante Firestore, permitiendo desarrollar una aplicación funcional sin necesidad de crear un backend propio.

Durante el desarrollo también se aplicaron buenas prácticas como la separación de responsabilidades mediante componentes, servicios, hooks personalizados y Context API para el manejo del estado global. Esto permitió obtener un proyecto más escalable, organizado y fácil de mantener.

En conclusión, React y Firebase conforman una excelente combinación para el desarrollo de aplicaciones web modernas, especialmente para proyectos que requieren rapidez de desarrollo, autenticación y almacenamiento de datos en la nube.