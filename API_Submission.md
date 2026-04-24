# CSE471 : System Analysis and Design
## Lab Assignment on API Postman Collection

Project Title : Customer Directory and Delivery Map APIs  
Group Number : ##  
Backend Framework : Next.js Route Handler + MongoDB (Mongoose)

Submitted by : Piash Saha  
Student ID : 22101753  
Section: ##

Date :

## APIs of Feature - 01 (Customer Directory CRUD)

### API 1
Endpoint URL: `http://127.0.0.1:1753/api/customers`  
HTTP Method: `GET`  
Headers: `None`  
Body/Parameters: `Optional query param: q`

### API 2
Endpoint URL: `http://127.0.0.1:1753/api/customers`  
HTTP Method: `POST`  
Headers: `Content-Type: application/json`  
Body/Parameters:
```json
{
  "name": "Piash Saha",
  "phone": "01818888999",
  "email": "piash.saha@example.com",
  "deliveryAddress": "House 12, Road 4, Badda, Dhaka"
}
```

### API 3
Endpoint URL: `http://127.0.0.1:1753/api/customers/{id}`  
HTTP Method: `GET`  
Headers: `None`  
Body/Parameters: `Path parameter: id`

### API 4
Endpoint URL: `http://127.0.0.1:1753/api/customers/{id}`  
HTTP Method: `PUT`  
Headers: `Content-Type: application/json`  
Body/Parameters:
```json
{
  "phone": "01714000111",
  "deliveryAddress": "Merul Badda, Dhaka"
}
```

### API 5
Endpoint URL: `http://127.0.0.1:1753/api/customers/{id}`  
HTTP Method: `DELETE`  
Headers: `None`  
Body/Parameters: `Path parameter: id`

## APIs of Feature - 02 (Google Maps Embed in Details)

### API 6
Endpoint URL: `http://127.0.0.1:1753/api/customers/{id}`  
HTTP Method: `GET`  
Headers: `None`  
Body/Parameters: `Path parameter: id`
Expected Response Note: `mapEmbedUrl` is returned from `deliveryAddress`.

### API 7
Endpoint URL: `http://127.0.0.1:1753/api/orders/{id}`  
HTTP Method: `GET`  
Headers: `None`  
Body/Parameters: `Path parameter: id`  
Expected Response Note: `mapEmbedUrl` is returned from `deliveryAddress`.

## Postman Test Screenshot

Add one screenshot per API request after successful response.
