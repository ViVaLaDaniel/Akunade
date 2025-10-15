'use client';

import { useState } from 'react';

const products = [
  { name: 'Classic Milk Tea', price: 5 },
  { name: 'Taro Milk Tea', price: 5.5 },
  { name: 'Matcha Latte', price: 6 },
  { name: 'New York Cheesecake', price: 7 },
  { name: 'Strawberry Cheesecake', price: 7.5 },
  { name: 'Chocolate Cheesecake', price: 7.5 },
  { name: 'Fluffy Japanese Pancakes', price: 10 },
  { name: 'Matcha Pancakes', price: 11 },
  { name: 'Strawberry Pancakes', price: 12 },
];

const OrderPage = () => {
  const [order, setOrder] = useState<{ [key: string]: number }>({});
  const [total, setTotal] = useState(0);

  const handleQuantityChange = (productName: string, quantity: number) => {
    const newOrder = { ...order, [productName]: quantity };
    if (quantity === 0) {
      delete newOrder[productName];
    }
    setOrder(newOrder);
    calculateTotal(newOrder);
  };

  const calculateTotal = (currentOrder: { [key: string]: number }) => {
    let newTotal = 0;
    for (const productName in currentOrder) {
      const product = products.find(p => p.name === productName);
      if (product) {
        newTotal += product.price * currentOrder[productName];
      }
    }
    setTotal(newTotal);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this to a server
    console.log('Order submitted:', { order, total });
    alert('Your order has been submitted!');
    setOrder({});
    setTotal(0);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">How to Order</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Order</h2>
        <div className="space-y-4 mb-6">
          {products.map(product => (
            <div key={product.name} className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-gray-600">${product.price.toFixed(2)}</p>
              </div>
              <input
                type="number"
                min="0"
                value={order[product.name] || 0}
                onChange={e => handleQuantityChange(product.name, parseInt(e.target.value))}
                className="w-20 px-3 py-1 border border-gray-300 rounded-md"
              />
            </div>
          ))}
        </div>
        <div className="text-2xl font-bold text-right mb-6">
          Total: ${total.toFixed(2)}
        </div>
        <button type="submit" className="w-full bg-light-purple text-white px-6 py-3 rounded-md font-semibold hover:bg-opacity-80 transition duration-300">
          Submit Order
        </button>
      </form>
    </div>
  );
};

export default OrderPage;
