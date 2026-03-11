import { useMemo, useState } from 'react'

const products = [
  { id: 1, name: 'iPhone 15' },
  { id: 2, name: 'Samsung Galaxy S24' },
  { id: 3, name: 'OnePlus 12' },
  { id: 4, name: 'Google Pixel 8' },
  { id: 5, name: 'Xiaomi Redmi Note 13' },
  { id: 6, name: 'Realme Narzo 70' },
  { id: 7, name: 'Vivo V30' },
  { id: 8, name: 'Oppo Reno 11' },
  { id: 9, name: 'Motorola Edge 50' },
  { id: 10, name: 'Nothing Phone 2' },
  { id: 11, name: 'MacBook Air M3' },
  { id: 12, name: 'Dell XPS 13' },
  { id: 13, name: 'HP Pavilion 15' },
  { id: 14, name: 'Lenovo ThinkPad E14' },
  { id: 15, name: 'Asus ROG Zephyrus' },
  { id: 16, name: 'Acer Aspire 7' },
  { id: 17, name: 'MSI Modern 14' },
  { id: 18, name: 'LG Gram 16' },
  { id: 19, name: 'Sony Bravia 55 TV' },
  { id: 20, name: 'Samsung Crystal UHD TV' },
  { id: 21, name: 'Boat Rockerz 450' },
  { id: 22, name: 'JBL Flip 6' },
  { id: 23, name: 'Sony WH 1000XM5' },
  { id: 24, name: 'AirPods Pro' },
  { id: 25, name: 'Noise Smartwatch' },
  { id: 26, name: 'Apple Watch Series 9' },
  { id: 27, name: 'Samsung Galaxy Watch 6' },
  { id: 28, name: 'iPad Air' },
  { id: 29, name: 'Samsung Galaxy Tab S9' },
  { id: 30, name: 'Amazon Kindle Paperwhite' },
  { id: 31, name: 'Canon EOS 1500D' },
  { id: 32, name: 'Nikon D7500' },
  { id: 33, name: 'GoPro Hero 12' },
  { id: 34, name: 'DJI Mini 4' },
  { id: 35, name: 'Logitech MX Master 3S' },
  { id: 36, name: 'HP Wireless Mouse' },
  { id: 37, name: 'Dell Mechanical Keyboard' },
  { id: 38, name: 'Apple Magic Keyboard' },
  { id: 39, name: 'Sandisk 1TB SSD' },
  { id: 40, name: 'Seagate External Hard Drive' },
  { id: 41, name: 'Mi Power Bank 20000mAh' },
  { id: 42, name: 'Anker Fast Charger' },
  { id: 43, name: 'Syska LED Bulb' },
  { id: 44, name: 'Philips Trimmer' },
  { id: 45, name: 'Dyson Vacuum Cleaner' },
  { id: 46, name: 'Prestige Induction Stove' },
  { id: 47, name: 'Pigeon Mixer Grinder' },
  { id: 48, name: 'Milton Water Bottle' },
  { id: 49, name: 'Wildcraft Backpack' },
  { id: 50, name: 'American Tourister Trolley Bag' },
]

function ProductSearch() {
  const [search, setSearch] = useState('')

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  return (
    <div className="container">
      <h1>Search Products</h1>
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <p>Results: {filteredProducts.length}</p>
      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default ProductSearch
