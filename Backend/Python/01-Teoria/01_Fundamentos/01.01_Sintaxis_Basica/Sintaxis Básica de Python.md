| Regla                                      | Ejemplo bueno           | Ejemplo malo           |
| ------------------------------------------ | ----------------------- | ---------------------- |
| Usa indentación (espacios)                 | 4 espacios o 1 tab      | Mezclar tab y espacios |
| No necesitas ; al final                    | print("Hola")           | print("Hola");         |
| Los comentarios empiezan con #             | # Esto es un comentario |                        |
| Las líneas largas se continúan con \ o ( ) |                         |                        |
## 🔑 La Indentación (El Regalo de Python)

La indentación es cómo Python define los bloques de código. Es crucial usarla correctamente.

-   **Regla:** 4 espacios por nivel. Un bloque comienza después de un `:` (dos puntos).
-   **Problema:** Un error en la indentación resultará en un `IndentationError`.

### Ejemplo de Indentación
```python

```
# 01.01 Sintaxis Básica de Python

## 🔑 La Indentación (El Regalo de Python)

La indentación es cómo Python define los bloques de código. Es crucial usarla correctamente.

-   **Regla:** 4 espacios por nivel. Un bloque comienza después de un `:` (dos puntos).
-   **Problema:** Un error en la indentación resultará en un `IndentationError`.

### Ejemplo de Indotación
```python
# Definición de un bloque con el if (condicional)
es_mayor = True
if es_mayor:  # <-- Bloque comienza aquí
    print("Es un adulto") # 4 espacios de indentación
    # Todo lo que tenga 4 espacios es parte del 'if'
print("Programa terminado") # Vuelve al nivel inicial
```

## 📜 Sentencias y Comentarios

### Sentencias

Las sentencias terminan al final de la línea. El `;` no es necesario.

### Comentarios

- **Línea:** `# Comentario simple`
- **Documentación (Docstrings):** Se usan para documentar funciones y clases, envueltos en `"""` triples comillas.
```python
# Esto es una variable simple
edad = 25
"""
Esta función es muy importante
porque calcula la edad máxima permitida.
"""
def calcular_edad_maxima():
    return 100
```

## 🏷️ Convenciones de Nombramiento (PEP 8)

Usar las convenciones correctas hace que tu código sea legible para otros desarrolladores y para ti mismo en el futuro.

| Elemento              | Estilo               | Ejemplo                              |
| --------------------- | -------------------- | ------------------------------------ |
| Variables y Funciones | snake_case           | `nombre_usuario`, `procesar_datos()` |
| Clases                | PascalCase           | `MotorElectrico`, `AlgoritmoIA`      |
| Constantes            | SCREAMING_SNAKE_CASE | `VELOCIDAD_LUZ`                      |
## Variables y Data Types (tipos de datos)

```python
nombre = "Juan"          # string (texto)
edad = 25                # int (entero)
altura = 1.75            # float (decimal)
es_estudiante = True     # bool (verdadero o falso)
```

|Tipo|Nombre en inglés|Ejemplos|Muy usado en IA porque...|
|---|---|---|---|
|int|integer|5, -10, 2025|Contar épocas, batches, número de neuronas|
|float|float|3.14, 0.001, -2.5|Pesos de redes neuronales, probabilidades|
|str|string|"hola", 'IA', """texto largo"""|Nombres de archivos, etiquetas de datos|
|bool|boolean|True, False|Decidir si entrenar más o parar (early stopping)|
|None|NoneType|None|Valor "nada" cuando algo no está definido|
|list|list|[1, 2, 3], ["gato", "perro"]|Datasets pequeños, listas de imágenes|
|dict|dictionary|{"nombre": "Ana", "edad": 30}|Configuraciones de modelos, JSON de datos|
