# Firestore analysis

Firestore instance checked with Firebase CLI:

- Database: `projects/ecomerce-coder-c7824/databases/(default)`
- Edition: `STANDARD`
- Type: `FIRESTORE_NATIVE`

Application paths:

- `products/{productId}`: read from the web app to render catalog, category listing and detail.
- `orders/{orderId}`: created from checkout after a cart purchase.

Queries:

- `getDocs(collection(db, "products"))`
- `getDocs(query(collection(db, "products"), where("category", "==", category)))`
- `getDoc(doc(db, "products", id))`
- `addDoc(collection(db, "orders"), order)`

Assumed product fields:

- `name`: string
- `description`: string
- `price`: number
- `stock`: number
- `category`: string
- `image`: string URL or empty string

Assumed order fields:

- `buyer.name`: string
- `buyer.email`: string
- `buyer.phone`: string
- `items`: list of purchased products with id, name, price and quantity
- `total`: number
- `createdAt`: server timestamp
