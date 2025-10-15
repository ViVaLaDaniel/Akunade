import Image from 'next/image';

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, description, image }) => {
  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:shadow-light-purple/50">
      <div className="relative h-48">
        <Image src={image} alt={name} layout="fill" objectFit="cover" className="opacity-80 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
