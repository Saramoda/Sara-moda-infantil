import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <span className="text-2xl">👶</span>
              Sara Moda Infantil
            </h3>
            <p className="text-sm text-gray-400">
              Roupas infantis de qualidade com estilo e conforto para seus filhos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products">
                  <a className="hover:text-white transition-colors">Produtos</a>
                </Link>
              </li>
              <li>
                <Link href="/categories">
                  <a className="hover:text-white transition-colors">Categorias</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:text-white transition-colors">Sobre Nós</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="hover:text-white transition-colors">Contato</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-white font-semibold mb-4">Políticas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy">
                  <a className="hover:text-white transition-colors">Privacidade</a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a className="hover:text-white transition-colors">Termos de Uso</a>
                </Link>
              </li>
              <li>
                <Link href="/shipping">
                  <a className="hover:text-white transition-colors">Envios</a>
                </Link>
              </li>
              <li>
                <Link href="/returns">
                  <a className="hover:text-white transition-colors">Devoluções</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <Mail size={16} />
                contato@saramoda.com.br
              </p>
              <p className="text-gray-400">
                Seg-Sex: 9h às 18h<br />
                Sab: 9h às 13h
              </p>
              <div className="flex gap-3 mt-4">
                <a
                  href="#"
                  className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <p>&copy; {currentYear} Sara Moda Infantil. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Serviço
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
