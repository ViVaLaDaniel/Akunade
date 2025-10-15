import ProductCard from '@/components/ProductCard';

const menuItems = {
  bubbleTea: [
    { name: 'Classic Milk Tea', description: 'A timeless classic with black tea, milk, and tapioca pearls.', image: '/placeholder.svg' },
    { name: 'Taro Milk Tea', description: 'A sweet and creamy tea with a unique taro flavor.', image: '/placeholder.svg' },
    { name: 'Matcha Latte', description: 'A rich and earthy green tea latte with a foamy top.', image: '/placeholder.svg' },
  ],
  cheesecakes: [
    { name: 'New York Cheesecake', description: 'A dense, rich, and creamy cheesecake with a graham cracker crust.', image: '/placeholder.svg' },
    { name: 'Strawberry Cheesecake', description: 'A classic cheesecake topped with fresh strawberries and a sweet glaze.', image: '/placeholder.svg' },
    { name: 'Chocolate Cheesecake', description: 'A decadent chocolate cheesecake with a chocolate cookie crust.', image: '/placeholder.svg' },
  ],
  pancakes: [
    { name: 'Fluffy Japanese Pancakes', description: 'Three thick and fluffy pancakes served with butter and syrup.', image: '/placeholder.svg' },
    { name: 'Matcha Pancakes', description: 'Japanese pancakes infused with matcha green tea.', image: '/placeholder.svg' },
    { name: 'Strawberry Pancakes', description: 'Fluffy pancakes topped with fresh strawberries and whipped cream.', image: '/placeholder.svg' },
  ],
};

const MenuPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Menu</h1>

      <section id="bubble-tea">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Bubble Tea</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.bubbleTea.map((item, index) => (
            <ProductCard key={index} name={item.name} description={item.description} image={item.image} />
          ))}
        </div>
      </section>

      <section id="cheesecakes" className="mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Cheesecakes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.cheesecakes.map((item, index) => (
            <ProductCard key={index} name={item.name} description={item.description} image={item.image} />
          ))}
        </div>
      </section>

      <section id="pancakes" className="mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Japanese Pancakes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.pancakes.map((item, index) => (
            <ProductCard key={index} name={item.name} description={item.description} image={item.image} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
