# S5/L03: Products Microservice y Gateway

- **Duración:** 10:53
- **Video:** [Ver en YouTube](https://www.youtube.com/watch?v=4sqnYm5jwd4)

---

## 📋 Resumen

Conexión del Gateway con el Products Microservice usando TCP.

---

## 🔌 Configuración del Cliente

### `src/products/products.module.ts`
```typescript
import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from 'src/config/envs';

@Module({
  controllers: [ProductsController],
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCTS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: envs.productsMicroservice.host,
          port: envs.productsMicroservice.port,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
```

---

## 🎮 ProductsController

### `src/products/products.controller.ts`
```typescript
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject('PRODUCTS_SERVICE') 
    private readonly productsClient: ClientProxy,
  ) {}

  @Get()
  findAll() {
    return this.productsClient.send({ cmd: 'find_all' }, {});
  }
}
```

---

## 📝 Explicación

- `ClientsModule.register()` - Define conexiones a microservicios
- `@Inject('PRODUCTS_SERVICE')` - Inyecta el cliente
- `client.send()` - Envía mensaje y espera respuesta

---

## ✅ Checklist

- [x] Configurar ClientsModule
- [x] Inyectar ClientProxy
- [x] Crear primera ruta
- [ ] Continuar con L04: Obtener productos
