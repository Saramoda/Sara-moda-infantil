import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  discountPrice?: number;
  image?: string;
  rating?: number;
  reviewCount?: number;
  onAddToCart?: () => void;
  onFavorite?: () => void;
}

export default function ProductCard({
  id,
  name,
  price,
  discountPrice,
  image,
  rating = 0,
  reviewCount = 0,
  onAddToCart,
  onFavorite,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const displayPrice = discountPrice || price;
  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : 0;

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    onFavorite?.();
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gray-200">
            <span className="text-gray-400">Sem imagem</span>
          </div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
            -{discount}%
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute left-2 top-2 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-gray-100"
        >
          <Heart
            size={18}
            className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">{name}</h3>

        {/* Rating */}
        {rating > 0 && (
          <div className="mt-2 flex items-center gap-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xs ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-600">({reviewCount})</span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            R$ {(displayPrice / 100).toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="text-sm text-gray-500 line-through">
              R$ {(price / 100).toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={onAddToCart}
          className="mt-4 w-full"
          size="sm"
        >
          <ShoppingCart size={16} className="mr-2" />
          Adicionar
        </Button>
      </div>
    </div>
  );
}
