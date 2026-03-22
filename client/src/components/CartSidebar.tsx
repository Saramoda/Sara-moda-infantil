import { X, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  // Fetch cart items
  const { data: cartItems, refetch } = trpc.cart.list.useQuery(undefined, {
    enabled: isOpen,
  });

  // Remove from cart mutation
  const removeFromCartMutation = trpc.cart.remove.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  // Add to cart mutation
  const addToCartMutation = trpc.cart.add.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleRemove = (cartItemId: number) => {
    removeFromCartMutation.mutate(cartItemId);
  };

  const handleQuantityChange = (cartItemId: number, productId: number, newQuantity: number) => {
    if (newQuantity > 0) {
      setQuantities({ ...quantities, [cartItemId]: newQuantity });
      addToCartMutation.mutate({
        productId,
        quantity: newQuantity - (quantities[cartItemId] || 0),
      });
    }
  };

  const total = cartItems?.reduce((sum, item: any) => {
    return sum + (item.quantity * 100); // Assuming price is in cents
  }, 0) || 0;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-lg transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <h2 className="text-lg font-bold text-gray-900">Carrinho</h2>
            <button
              onClick={onClose}
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems && cartItems.length > 0 ? (
              <div className="space-y-4">
                {cartItems.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-gray-200 pb-4"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        Produto #{item.productId}
                      </h3>
                      {item.size && (
                        <p className="text-sm text-gray-600">Tamanho: {item.size}</p>
                      )}
                      {item.color && (
                        <p className="text-sm text-gray-600">Cor: {item.color}</p>
                      )}
                      <p className="mt-2 font-bold text-gray-900">
                        R$ {(item.quantity * 100 / 100).toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2 border border-gray-300 rounded">
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.id,
                              item.productId,
                              (quantities[item.id] || item.quantity) - 1
                            )
                          }
                          className="p-1 hover:bg-gray-100"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center">
                          {quantities[item.id] || item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.id,
                              item.productId,
                              (quantities[item.id] || item.quantity) + 1
                            )
                          }
                          className="p-1 hover:bg-gray-100"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-center text-gray-600">
                  Seu carrinho está vazio
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems && cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-4">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total:</span>
                <span>R$ {(total / 100).toFixed(2)}</span>
              </div>
              <Link href="/checkout">
                <a>
                  <Button className="w-full" onClick={onClose}>
                    Ir para Checkout
                  </Button>
                </a>
              </Link>
              <Button variant="outline" className="w-full" onClick={onClose}>
                Continuar Comprando
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
