# How Generics Enable Reusable and Type-Safe Code in TypeScript

One of the most powerful features of TypeScript is **Generics**. They allow developers to write reusable functions, classes, and components that work with different data types while maintaining strict type safety. Instead of creating separate implementations for each data type, a single generic implementation can adapt to multiple types without losing type information.

## What Are Generics?

Generics are type parameters that act as placeholders for actual types. When a function or class is used, TypeScript replaces the placeholder with the specific type provided by the developer.

### Example

```typescript
function getValue<T>(value: T): T {
  return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));
console.log(getValue<boolean>(true));
```

In this example, `T` is a generic type parameter. The same function works with strings, numbers, and booleans while preserving the correct return type.

---

## Why Use Generics?

Without generics, developers often create multiple functions that perform the same task for different data types.

### Without Generics

```typescript
function getString(value: string): string {
  return value;
}

function getNumber(value: number): number {
  return value;
}
```

This approach leads to duplicated code.

### With Generics

```typescript
function getValue<T>(value: T): T {
  return value;
}
```

Now, a single function handles any type while remaining fully type-safe.

---

## Generics with Objects

Generics are especially useful when working with objects because they preserve the object's structure.

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: 1,
  name: "John Doe",
  age: 21,
};

console.log(getProperty(user, "name"));
```

The `keyof` constraint ensures that only valid property names can be passed. If you try to access a property that doesn't exist, TypeScript reports a compile-time error.

---

## Generics in Classes

Generics can also be used with classes to create reusable data structures.

```typescript
class Box<T> {
  constructor(public value: T) {}

  getValue(): T {
    return this.value;
  }
}

const stringBox = new Box<string>("TypeScript");
const numberBox = new Box<number>(100);

console.log(stringBox.getValue());
console.log(numberBox.getValue());
```

The `Box` class can store any type while ensuring that the stored and returned values always have the correct type.

---

## Benefits of Generics

Using Generics provides several important advantages:

- **Code Reusability:** Write one function or class that works with many data types.
- **Type Safety:** Preserve type information and catch errors during compilation.
- **Reduced Code Duplication:** Replace multiple similar implementations with a single generic solution.
- **Better Readability:** Generic code is easier to understand and maintain.
- **Improved Developer Experience:** Editors provide accurate autocomplete, IntelliSense, and type checking.

---

## Conclusion

Generics make TypeScript code flexible, reusable, and type-safe. They allow developers to build functions, classes, and components that work with any data type while preserving strict typing. By eliminating duplicate code and ensuring compile-time type checking, Generics improve code quality, maintainability, and scalability, making them an essential feature for modern TypeScript development.
