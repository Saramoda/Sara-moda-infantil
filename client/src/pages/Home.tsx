import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartSidebar from "@/components/CartSidebar";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch featured products
  const { data: products, isLoading } = trpc.products.list.useQuery({
    limit: 8,
  });

  // Add to cart mutation
  const addToCartMutation = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success("Produto adicionado ao carrinho!");
    },
    onError: () => {
      toast.error("Erro ao adicionar ao carrinho");
    },
  });

  const handleAddToCart = (productId: number) => {
    if (!isAuthenticated) {
      toast.error("Faça login para adicionar ao carrinho");
      return;
    }
    addToCartMutation.mutate({
      productId,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative bg-gradient-to-r from-pink-500 to-purple-600 text-white py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Moda Infantil com Estilo e Conforto
                </h1>
                <p className="text-lg md:text-xl text-pink-100 mb-8">
                  Descubra nossa coleção exclusiva de roupas para crianças. Qualidade, durabilidade e muito estilo!
                </p>
                <div className="flex gap-4">
                  <Link href="/products">
                    <a>
                      <Button size="lg" variant="secondary">
                        Explorar Produtos
                        <ArrowRight size={20} className="ml-2" />
                      </Button>
                    </a>
                  </Link>
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-pink-600">
                    Saiba Mais
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="text-8xl">👧👦</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <Truck className="text-pink-600" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Envio Rápido</h3>
                <p className="text-gray-600">
                  Entrega em todo o Brasil com rastreamento em tempo real
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <Shield className="text-pink-600" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Segurança</h3>
                <p className="text-gray-600">
                  Compra segura com proteção de dados e garantia de qualidade
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <RotateCcw className="text-pink-600" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Devolução Fácil</h3>
                <p className="text-gray-600">
                  Devolva em até 30 dias sem complicações
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Produtos em Destaque</h2>
              <p className="text-gray-600">
                Confira nossa seleção especial de roupas infantis
              </p>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
              </div>
            ) : products && products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {products.slice(0, 8).map((product: any) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      discountPrice={product.discountPrice}
                      image={product.image}
                      rating={product.rating}
                      reviewCount={product.reviewCount}
                      onAddToCart={() => handleAddToCart(product.id)}
                    />
                  ))}
                </div>

                <div className="mt-12 text-center">
                  <Link href="/products">
                    <a>
                      <Button size="lg" variant="outline">
                        Ver Todos os Produtos
                        <ArrowRight size={20} className="ml-2" />
                      </Button>
                    </a>
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">Nenhum produto disponível no momento</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-pink-50 py-16">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Receba Nossas Novidades
            </h2>
            <p className="text-gray-600 mb-8">
              Inscreva-se em nossa newsletter e receba descontos exclusivos
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu email"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
              <Button>Inscrever</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
