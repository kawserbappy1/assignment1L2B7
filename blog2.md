# Using `Pick` and `Omit` Utility Types to Keep TypeScript Code DRY

When building TypeScript applications, it's common to have one interface that represents a complete data model, while different parts of the application only need a subset of its properties. Instead of creating multiple similar interfaces, TypeScript provides the `Pick` and `Omit` utility types to create specialized versions of an existing interface. This helps keep your code **DRY (Don't Repeat Yourself)**, making it easier to maintain and less prone to errors.

## What is `Pick`?

The `Pick` utility type creates a new type by selecting only specific properties from an existing interface.

### Example

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Create a type with only the required properties
type UserProfile = Pick<User, "id" | "name" | "email">;

const profile: UserProfile = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
};
```

In this example, `UserProfile` contains only the `id`, `name`, and `email` properties. The `password` field is excluded automatically without creating a new interface from scratch.

---

## What is `Omit`?

The `Omit` utility type creates a new type by removing one or more properties from an existing interface.

### Example

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Remove the password field
type PublicUser = Omit<User, "password">;

const user: PublicUser = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
};
```

Here, `PublicUser` contains every property from `User` except `password`. This is useful when exposing user information through an API without including sensitive data.

---

## How `Pick` and `Omit` Prevent Code Duplication

Without these utility types, developers often create multiple interfaces that repeat many of the same properties.

### Without `Pick` or `Omit`

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

interface PublicUser {
  id: number;
  name: string;
  email: string;
}
```

Notice that the properties `id`, `name`, and `email` are duplicated. If the `User` interface changes, every duplicated interface must also be updated.

### With `Omit`

```typescript
type PublicUser = Omit<User, "password">;
```

Now, `PublicUser` automatically stays synchronized with the `User` interface. If a new property such as `phone` is added to `User`, it will also appear in `PublicUser` unless explicitly omitted.

---

## Keeping Code DRY (Don't Repeat Yourself)

The DRY principle encourages developers to define information only once. `Pick` and `Omit` support this principle by allowing specialized types to be derived from a single source of truth.

The benefits include:

- Reduces duplicate interface definitions.
- Makes code easier to maintain.
- Automatically reflects changes made to the original interface.
- Reduces the risk of inconsistencies and bugs.
- Improves readability by clearly expressing which properties are included or excluded.

---

## Conclusion

The `Pick` and `Omit` utility types are powerful tools for creating specialized "slices" of a master interface without rewriting code. `Pick` selects only the properties you need, while `Omit` removes unwanted properties. By deriving new types from an existing interface, these utilities eliminate duplication, simplify maintenance, and help keep TypeScript code clean, consistent, and DRY.
