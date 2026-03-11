React Interview Notes

## Search Component Optimization using `useMemo`

Problem:
Filtering a large product list on every render can make the UI slow.

Simple solution:

```jsx
import { useMemo, useState } from 'react';

const products = [
  { id: 1, name: 'Product 1' },
  { id: 2, name: 'Product 2' },
];

function SearchProducts() {
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product"
      />

      {filteredProducts.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}
```

Why `useMemo`:
- It avoids filtering again unless `products` or `search` changes.
- It improves performance for large lists.

## Prevent Child Re-renders using `React.memo`

Problem:
When the parent component re-renders, the child should not re-render if its props stay the same.

Simple solution:

```jsx
import { memo, useState } from 'react';

const Child = memo(function Child({ value }) {
  console.log('Child rendered');
  return <div>{value}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [value] = useState('Hello');

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <Child value={value} />
    </div>
  );
}
```

Why `React.memo`:
- It prevents the child from rendering again when the prop value is unchanged.
- It helps reduce unnecessary renders in child components.

## Prevent Function Prop Re-renders using `useCallback`

Problem:
If a function prop is recreated on every parent render, a memoized child can still re-render unnecessarily.

Simple solution:

```jsx
import { memo, useCallback, useState } from 'react';

const Child = memo(function Child({ onClick }) {
  console.log('Child rendered');
  return <button onClick={onClick}>Click Me</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{count}</p>
      <Child onClick={handleClick} />
    </div>
  );
}
```

Why `useCallback`:
- It keeps the same function reference between renders.
- It helps `React.memo` stop unnecessary child re-renders.

## Optimize Expensive Calculation using `useMemo`

Problem:
Heavy calculations like factorial should not run again on every render.

Simple solution:

```jsx
import { useMemo, useState } from 'react';

function expensiveCalculation(num) {
  let factorial = 1;

  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }

  return factorial;
}

function Example() {
  const [num, setNum] = useState(5);
  const [text, setText] = useState('');

  const result = useMemo(() => {
    return expensiveCalculation(num);
  }, [num]);

  return (
    <div>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value))}
      />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Result: {result}</p>
    </div>
  );
}
```

Why `useMemo`:
- It recalculates only when `num` changes.
- Typing in the text input does not run the heavy calculation again.

## Build a Product List Optimization

Requirements:
- Large product list
- Search filtering
- Prevent unnecessary re-renders
- Uses `useMemo`, `useCallback`, and `React.memo`

Simple solution:

```jsx
import { memo, useCallback, useMemo, useState } from 'react';

const products = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
}));

const ProductItem = memo(function ProductItem({ product, onSelect }) {
  console.log('Product item rendered');
  return (
    <li>
      {product.name}
      <button onClick={() => onSelect(product.id)}>Select</button>
    </li>
  );
});

function ProductList() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product"
      />

      <p>Selected: {selectedId}</p>

      <ul>
        {filteredProducts.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onSelect={handleSelect}
          />
        ))}
      </ul>
    </div>
  );
}
```

Why this is optimized:
- `useMemo` prevents filtering the large list on every render.
- `useCallback` keeps the function prop stable.
- `React.memo` stops child items from re-rendering when props do not change.
 
 ## 1. `useMemo` - 10 Most Asked Interview Questions
 
### 1. What is `useMemo` in React?
`useMemo` is a React Hook that memoizes a computed value. It recalculates that value only when its dependencies change.
 
```jsx
const total = useMemo(() => calculateTotal(items), [items]);
```
 
It is mainly used for performance optimization.
 
### 2. What problem does `useMemo` solve?
It avoids repeating expensive calculations on every render.
 
Without `useMemo`, a heavy function runs again whenever the component re-renders, even if the inputs are unchanged.
 
### 3. How does `useMemo` help improve performance in React?
It stores the result of a computation and reuses it until dependencies change.
 
This helps when:
 
- filtering large lists
- sorting data
- performing heavy calculations
- deriving values from large objects or arrays
 
### 4. Explain the dependency array in `useMemo`.
 
```jsx
const value = useMemo(() => computeValue(a, b), [a, b]);
```
 
The dependency array tells React when to recompute the memoized value.
 
In this example:
 
- if `a` changes, React recomputes `value`
- if `b` changes, React recomputes `value`
- if both stay the same, React returns the cached value
 
So the dependency array controls cache invalidation.
 
### 5. What happens if dependencies are incorrect or missing?
If dependencies are missing, React may return stale values.
 
If extra dependencies are added, React may recompute more often than needed.
 
Both cases reduce correctness or performance.
 
Example:
 
```jsx
const result = useMemo(() => a + b, [a]); // wrong, b is missing
```
 
If `b` changes, `result` will not update correctly.
 
### 6. What is the difference between `useMemo` and normal function execution inside a component?
A normal function runs on every render.
 
```jsx
const value = computeValue(a, b);
```
 
`useMemo` caches the computed result and skips recomputation when dependencies do not change.
 
```jsx
const value = useMemo(() => computeValue(a, b), [a, b]);
```
 
So the key difference is recalculation on every render vs recalculation only when needed.
 
### 7. When should you NOT use `useMemo`?
Do not use it for:
 
- cheap calculations
- simple expressions
- values that do not cause performance issues
- code where memoization makes readability worse
 
`useMemo` itself has overhead, so it should be used only when it gives real benefit.
 
### 8. What is the difference between `useMemo` and `useCallback`?
`useMemo` memoizes a value.
 
`useCallback` memoizes a function reference.
 
Examples:
 
```jsx
const sortedList = useMemo(() => sortItems(items), [items]);
const handleClick = useCallback(() => console.log("clicked"), []);
```
 
Use `useMemo` for computed results.
Use `useCallback` for functions.
 
### 9. How does `useMemo` help prevent unnecessary re-renders in child components?
If a parent creates a new object or array on every render, a memoized child may still re-render because the prop reference changes.
 
`useMemo` keeps the same reference unless dependencies change.
 
```jsx
const config = useMemo(() => ({ theme: "dark" }), []);
return <Child config={config} />;
```
 
This helps `React.memo` work effectively because prop references stay stable.
 
### 10. What are the downsides of overusing `useMemo`?
Downsides:
 
- adds code complexity
- increases memory usage slightly
- can make debugging harder
- may give no benefit for cheap computations
- unnecessary memoization can hurt performance instead of helping
 
So it should be used selectively.
 
---
 
## 2. `useCallback` - 10 Most Asked Interview Questions
 
### 1. What is `useCallback` in React?
`useCallback` is a React Hook that memoizes a function so React can reuse the same function reference between renders until dependencies change.
 
```jsx
const handleClick = useCallback(() => {
  console.log("clicked");
}, []);
```
 
### 2. Why do we need `useCallback`?
In React, functions created inside components are recreated on every render. That can cause unnecessary child re-renders when those functions are passed as props.
 
`useCallback` helps keep the same function reference when dependencies have not changed.
 
### 3. What problem does `useCallback` solve?
It solves the problem of unstable function references.
 
This matters especially when:
 
- passing callbacks to memoized child components
- using functions inside dependency arrays
- avoiding avoidable renders in performance-sensitive components
 
### 4. How does `useCallback` prevent unnecessary re-renders?
If a child component is wrapped with `React.memo`, it skips re-rendering when props are the same.
 
Without `useCallback`, a new function prop is created on every render, so the child sees a changed prop and re-renders.
 
With `useCallback`, the function reference stays stable, so the child can skip re-rendering.
 
### 5. Explain the dependency array in `useCallback`.
 
```jsx
const memoizedFn = useCallback(() => {
  doSomething(a);
}, [a]);
```
 
The dependency array tells React when to recreate the function.
 
In this example:
 
- if `a` changes, React creates a new function
- if `a` stays the same, React reuses the old function reference
 
### 6. What happens if dependencies change?
When any dependency changes, React returns a new function reference.
 
That means:
 
- memoized children receiving that function may re-render
- effects depending on that function may re-run
 
This is expected because the function now depends on updated values.
 
### 7. What is the difference between `useCallback` and `useMemo`?
`useCallback` memoizes a function.
 
`useMemo` memoizes the return value of a function.
 
Equivalent idea:
 
```jsx
const fn = useCallback(() => doSomething(a), [a]);
const fn2 = useMemo(() => () => doSomething(a), [a]);
```
 
But `useCallback` is clearer for functions.
 
### 8. When should you avoid using `useCallback`?
Avoid it when:
 
- the function is cheap
- you are not passing it to memoized children
- there is no measurable render problem
- memoization adds more complexity than value
 
Using it everywhere is not a good optimization strategy.
 
### 9. Why is `useCallback` often used with `React.memo`?
Because `React.memo` checks whether props changed.
 
If a callback prop changes reference every render, `React.memo` cannot prevent the child from re-rendering.
 
`useCallback` stabilizes the callback reference so `React.memo` can skip unnecessary renders.
 
### 10. Explain how function references cause re-renders in React.
Functions are objects in JavaScript. Every time a component renders, a newly declared function usually gets a new reference.
 
Example:
 
```jsx
function Parent() {
  const handleClick = () => {};
  return <Child onClick={handleClick} />;
}
```
 
Even if the logic is the same, `handleClick` is a new function on each render. A memoized child sees a new prop reference and may re-render.
 
---
 
## 3. `React.memo` - 10 Most Asked Interview Questions
 
### 1. What is `React.memo`?
`React.memo` is a higher-order component that memoizes a functional component. It prevents re-rendering if props have not changed.
 
```jsx
const Child = React.memo(function Child({ name }) {
  return <p>{name}</p>;
});
```
 
### 2. What problem does `React.memo` solve?
It helps avoid unnecessary re-renders of child components when the parent re-renders but the child props remain the same.
 
This improves performance in some cases.
 
### 3. How does `React.memo` work internally?
React stores the previous props and compares them with the new props during the next render.
 
If the props are considered equal, React reuses the previous rendered result and skips rendering that component again.
 
### 4. How does React compare props in `React.memo`?
By default, `React.memo` uses shallow comparison.
 
That means it compares prop values at the top level using reference equality for objects, arrays, and functions.
 
You can also provide a custom comparison function.
 
### 5. What is shallow comparison in React?
Shallow comparison checks whether primitive values are equal and whether object references point to the same object.
 
Examples:
 
- `5 === 5` is equal
- `"hi" === "hi"` is equal
- `{}` and `{}` are not equal because they are different references
 
### 6. Why might `React.memo` not prevent re-renders?
Because props may still change by reference, even if they look logically the same.
 
Common reasons:
 
- passing new object literals
- passing new arrays
- passing new function references
- context changes
- state changes inside the memoized component
 
### 7. What happens if we pass objects or functions as props?
Objects and functions are compared by reference, not by content.
 
So if you create them inline during render, they usually get new references and cause the memoized child to re-render.
 
Example:
 
```jsx
<Child options={{ dark: true }} onClick={() => {}} />
```
 
Both props are new on every render.
 
### 8. How do `useCallback` and `React.memo` work together?
`React.memo` prevents child renders when props stay the same.
 
`useCallback` helps keep function props stable.
 
Together they reduce unnecessary child renders:
 
```jsx
const Child = React.memo(({ onSave }) => {
  console.log("Child rendered");
  return <button onClick={onSave}>Save</button>;
});
 
function Parent() {
  const onSave = useCallback(() => {
    console.log("saved");
  }, []);
 
  return <Child onSave={onSave} />;
}
```
 
### 9. What is the difference between `React.memo` and `PureComponent`?
`React.memo` is used for function components.
 
`PureComponent` is used for class components.
 
Both use shallow comparison to avoid unnecessary renders, but they apply to different component types.
 
### 10. When should you use `React.memo`?
Use it when:
 
- a component renders often
- its props usually stay the same
- rendering that component is costly
- you have confirmed unnecessary renders
 
Do not wrap every component with `React.memo` by default. It should be a targeted optimization.
 
---
 
## Quick Summary
 
### `useMemo`
- Memoizes computed values
- Useful for expensive calculations and stable object or array props
 
### `useCallback`
- Memoizes function references
- Useful when passing callbacks to memoized children
 
### `React.memo`
- Memoizes functional components
- Prevents child re-renders when props are unchanged
 
