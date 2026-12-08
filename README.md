# Comandos y Endpoints

## Instalación y ejecución

```bash
npm install
npm run start
```

---

## 1. Iniciar sesión (obtener Bearer Token)

```http
POST http://localhost:3000/auth/login
```

Body (JSON):
```json
{
  "email": "admin@tienda.com",
  "password": "Admin1234"
}
```

---

## 2. Obtener todos los productos

```http
GET http://localhost:3000/api/products
```

---

## 3. Obtener un producto por ID

```http
GET http://localhost:3000/api/products/<ID>
```

---

## 4. Crear un producto

```http
POST http://localhost:3000/api/products/create
```

Header:
```text
Authorization: Bearer <TOKEN>
```

Body (JSON):
```json
{
  "name": "Zapatillas Running Pro",
  "price": 89999,
  "category": "calzado",
  "description": "Zapatillas livianas",
  "stock": 20
}
```

---

## 5. Actualizar un producto

```http
PUT http://localhost:3000/api/products/<ID>
```

Header:
```text
Authorization: Bearer <TOKEN>
```

Body (JSON):
```json
{
  "price": 95000,
  "stock": 15
}
```

---

## 6. Eliminar un producto

```http
DELETE http://localhost:3000/api/products/<ID>
```

Header:
```text
Authorization: Bearer <TOKEN>
```
