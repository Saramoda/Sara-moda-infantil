import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";

interface HeaderProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export default function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-lg text-pink-600 hover:text-pink-700">
              <span className="text-2xl">👶</span>
              Sara Moda Infantil
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products">
              <a className="text-gray-700 hover:text-pink-600 transition-colors">Produtos</a>
            </Link>
            <Link href="/categories">
              <a className="text-gray-700 hover:text-pink-600 transition-colors">Categorias</a>
            </Link>
            <Link href="/about">
              <a className="text-gray-700 hover:text-pink-600 transition-colors">Sobre</a>
            </Link>
            <Link href="/contact">
              <a className="text-gray-700 hover:text-pink-600 transition-colors">Contato</a>
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-pink-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-gray-700">{user?.name || "Usuário"}</span>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-red-600"
                >
                  <LogOut size={18} />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                size="sm"
                className="hidden md:inline-flex"
              >
                Entrar
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-pink-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-gray-200 py-4 space-y-3">
            <Link href="/products">
              <a className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Produtos
              </a>
            </Link>
            <Link href="/categories">
              <a className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Categorias
              </a>
            </Link>
            <Link href="/about">
              <a className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Sobre
              </a>
            </Link>
            <Link href="/contact">
              <a className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Contato
              </a>
            </Link>
            <div className="border-t border-gray-200 pt-3 px-4">
              {isAuthenticated ? (
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  <LogOut size={18} className="mr-2" />
                  Sair
                </Button>
              ) : (
                <Button
                  onClick={() => (window.location.href = getLoginUrl())}
                  className="w-full"
                >
                  Entrar
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
