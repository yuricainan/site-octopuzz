import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, ExternalLink, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navigationItems = [
  { title: "Início", url: createPageUrl("Home") },
  { title: "Sobre", url: createPageUrl("About") },
  { title: "Serviços", url: createPageUrl("Services") },
  { title: "Cases", url: createPageUrl("Cases") },
  { title: "Blog", url: createPageUrl("Blog") },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Scroll para o topo quando a página muda
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#090d1c]">
      <style>
        {`
          :root {
            --primary: 250 40% 54%;
            --primary-foreground: 0 0% 100%;
            --secondary: 226 30% 14%;
            --secondary-foreground: 210 40% 98%;
            --muted: 226 30% 14%;
            --muted-foreground: 220 14% 68%;
            --accent: 226 30% 14%;
            --accent-foreground: 210 40% 98%;
            --destructive: 0 62.8% 30.6%;
            --destructive-foreground: 210 40% 98%;
            --border: 226 30% 18%;
            --input: 226 30% 18%;
            --ring: 250 40% 54%;
            --background: 228 45% 7%;
            --foreground: 210 40% 98%;
          }

          html { scroll-behavior: smooth; }
          body {
            background: #090d1c;
            color: #eef0f8;
            font-family: "Inter Variable", Inter, system-ui, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          h1, h2, h3, h4, .font-display {
            font-family: "Manrope Variable", Manrope, "Inter Variable", system-ui, sans-serif;
            letter-spacing: -0.025em;
          }
          h1 { line-height: 1.06; font-weight: 700; }
          h2 { line-height: 1.12; font-weight: 700; }

          /* Destaque de palavra: cor sólida da marca, sem degradê */
          .gradient-text { color: #b9aef2; }

          /* Superfícies: planas, com borda fina, sem blur de vidro */
          .glass-effect {
            background: #0e1326;
            border: 1px solid rgba(255, 255, 255, 0.09);
            border-radius: 14px;
          }
          nav.glass-effect {
            background: rgba(9, 13, 28, 0.88);
            backdrop-filter: blur(12px);
            border-radius: 0;
            border-width: 0 0 1px 0;
          }
          .service-card {
            background: #0e1326;
            border: 1px solid rgba(255, 255, 255, 0.09);
            border-radius: 14px;
            box-shadow: none;
          }

          /* Sem efeitos decorativos */
          .aurora-blob { display: none; }

          /* Widget de automação (hero) */
          .demo-widget {
            background: #0e1326;
            border: 1px solid rgba(255,255,255,0.10);
            border-radius: 14px;
            overflow: hidden;
          }
          .demo-widget-bar {
            display: flex; align-items: center; gap: 0.4rem;
            padding: 0.7rem 0.9rem;
            border-bottom: 1px solid rgba(255,255,255,0.09);
          }
          .demo-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,0.18); }
          .demo-widget-title {
            margin-left: 0.5rem; font-size: 0.72rem; color: #7d86a6;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
          }
          .demo-widget-live {
            margin-left: auto; display: flex; align-items: center; gap: 0.35rem;
            font-size: 0.68rem; color: #b9aef2;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
          }
          .demo-widget-live .pip { width: 6px; height: 6px; border-radius: 50%; background: #8f7de0; animation: demo-blink 1.6s ease-in-out infinite; }
          @keyframes demo-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

          .demo-pipeline { position: relative; padding: 1.4rem 1.6rem 1.1rem; }
          .demo-track { position: relative; height: 2px; background: rgba(255,255,255,0.10); margin: 0 26px; }
          .demo-particle {
            position: absolute; top: 50%; width: 6px; height: 6px; margin-top: -3px;
            border-radius: 50%; background: #b9aef2;
            animation: demo-travel 4s linear infinite; left: 0;
          }
          .demo-nodes { display: flex; justify-content: space-between; margin-top: -20px; }
          .demo-node { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; width: 60px; }
          .demo-node .ic {
            width: 40px; height: 40px; border-radius: 10px; background: #0e1326;
            border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center;
            justify-content: center; animation: demo-pulse 4s ease-in-out infinite;
          }
          .demo-node svg { width: 18px; height: 18px; stroke: #b9aef2; }
          .demo-node:nth-child(1) .ic { animation-delay: 0s; }
          .demo-node:nth-child(2) .ic { animation-delay: 1s; }
          .demo-node:nth-child(3) .ic { animation-delay: 2s; }
          .demo-node:nth-child(4) .ic { animation-delay: 3s; }
          @keyframes demo-pulse {
            0%, 85%, 100% { border-color: rgba(255,255,255,0.12); }
            8% { border-color: #6A55BC; }
            20% { border-color: rgba(255,255,255,0.12); }
          }
          .demo-node span { font-size: 0.66rem; color: #7d86a6; text-align: center; }
          @keyframes demo-travel {
            0% { left: 0%; opacity: 0; } 5% { opacity: 1; } 95% { opacity: 1; } 100% { left: 100%; opacity: 0; }
          }
          .demo-term-divider { height: 1px; background: rgba(255,255,255,0.09); }
          .demo-term-body {
            padding: 1rem 1.2rem 1.2rem;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 0.79rem; line-height: 1.85; min-height: 132px;
          }
          .demo-term-line { display: flex; align-items: center; gap: 0.5rem; }
          .demo-term-line .tick { color: #b9aef2; width: 1rem; flex-shrink: 0; opacity: 0; }
          .demo-term-line.done .tick { opacity: 1; }
          .demo-term-line .txt { color: #a3abc6; }
          .demo-caret { display: inline-block; width: 6px; height: 1em; background: #b9aef2; margin-left: 2px; animation: demo-caret-blink 1s step-start infinite; vertical-align: text-bottom; }
          @keyframes demo-caret-blink { 50% { opacity: 0; } }

          @media (prefers-reduced-motion: reduce) {
            .demo-particle, .demo-node .ic, .demo-widget-live .pip { animation: none !important; }
          }
        `}
      </style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to={createPageUrl("Home")} className="flex items-center">
              <img
                src="https://supabase.octopuzz.com.br/storage/v1/object/public/site-assets/logo-icon.png"
                alt="Octopuzz"
                className="h-10 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.url
                      ? "text-[#a99ced]"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
              <div className="flex items-center gap-4">
                <Button asChild className="bg-[#6A55BC] hover:bg-[#7a66cc] text-white">
                   <Link to={createPageUrl("Contact")}>Fale Conosco</Link>
                </Button>
                <Button asChild variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <a href="https://erp.octopuzz.com.br" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    ERP
                  </a>
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-effect"
            >
              <div className="px-4 py-4 space-y-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.title}
                    to={item.url}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      location.pathname === item.url
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
                <div className="pt-4 mt-2 space-y-2 border-t border-slate-700/50">
                   <Button asChild className="w-full bg-[#6A55BC]">
                      <Link to={createPageUrl("Contact")} onClick={() => setMobileMenuOpen(false)}>Fale Conosco</Link>
                   </Button>
                   <Button asChild variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
                      <a href="https://erp.octopuzz.com.br" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        ERP
                      </a>
                   </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <img
                src="https://supabase.octopuzz.com.br/storage/v1/object/public/site-assets/logo-icon.png"
                alt="Octopuzz"
                className="h-10 w-auto mb-4"
              />
              <p className="text-gray-400 max-w-md">
                Soluções tecnológicas inteligentes para transformar seu negócio.
                Automação, IA, consultoria e desenvolvimento personalizado.
              </p>
              <div className="mt-6 space-y-1.5">
                <p className="text-sm text-gray-400 flex items-center gap-2"><MapPin className="h-4 w-4 text-gray-500" />Fortaleza - CE</p>
                <p className="text-sm text-gray-400 flex items-center gap-2"><Phone className="h-4 w-4 text-gray-500" />(85) 9 8501-1755</p>
                <p className="text-sm text-gray-400 flex items-center gap-2"><Mail className="h-4 w-4 text-gray-500" />contato@octopuzz.com.br</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Serviços</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Equipamentos e Manutenção</li>
                <li>Análise de Dados</li>
                <li>ERP/CRM/PDV</li>
                <li>Desenvolvimento</li>
                <li>Consultoria</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to={createPageUrl("About")} className="hover:text-white">Sobre</Link></li>
                <li><Link to={createPageUrl("Cases")} className="hover:text-white">Cases</Link></li>
                <li><Link to={createPageUrl("Blog")} className="hover:text-white">Blog</Link></li>
                <li><Link to={createPageUrl("Contact")} className="hover:text-white">Contato</Link></li>
                <li><Link to={createPageUrl("Privacidade")} className="hover:text-white">Privacidade</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © 2024 Octopuzz. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
