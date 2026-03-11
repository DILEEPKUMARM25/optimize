import { memo, useCallback, useMemo, useState } from 'react'

const products = Array.from({ length: 120 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  price: (index + 1) * 10,
}))

const ProductItem = memo(function ProductItem({ product, onSelect }) {
  console.log('Product item rendered:', product.name)

  return (
    <li>
      {product.name} - ${product.price}
      <button onClick={() => onSelect(product.id)}>Select</button>
    </li>
  )
})

function ProductListOptimization() {
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [count, setCount] = useState(0)

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleSelect = useCallback((id) => {
    setSelectedId(id)
  }, [])

  return (
    <div className="container">
      <h1>Product List Optimization</h1>
      <p>Unrelated Parent Count: {count}</p>
      <button onClick={() => setCount((currentCount) => currentCount + 1)}>
        Re-render Parent
      </button>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p>Results: {filteredProducts.length}</p>
      <p>Selected Product ID: {selectedId ?? 'None'}</p>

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
  )
}

export default ProductListOptimization
