import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import {
  BookOpen,
  Share2,
  Info,
  ChevronDown,
  ChevronRight,
  X
} from 'lucide-react'
import './index.css'

const screenshots = [
  '/scren/ap.jpg',
  '/scren/ap2.jpg',
  '/scren/ap%203.jpg',
  '/scren/ap4.jpg'
]

function App() {
  const [selected, setSelected] = useState<string | null>(null)

  async function shareApp() {
    if (navigator.share) {
      await navigator.share({
        title: 'APOSTILAS',
        url: window.location.href
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('Link copiado!')
    }
  }

  return (
    <div className="min-h-screen bg-white">

      <header className="border-b border-gray-200">
        <div className="max-w-[1120px] mx-auto h-16 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/imagens/play store.png" className="w-12 h-12 object-contain" alt="Logo" />
            <span className="font-semibold text-lg">
             Google Play Store 
            </span>
          </div>
          <a href="#informacoes">
            <Info size={21} className="text-gray-500" />
          </a>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto">

        <section className="px-6 pt-8 pb-6">

          <div className="flex items-center gap-5">
            <img
              src="/imagens/apostila%20img.jpg"
              alt="APOSTILAS"
              className="w-20 h-20 md:w-32 md:h-32 rounded-2xl border border-gray-200 object-contain"
            />

            <div>
              <h1 className="text-[28px] md:text-5xl font-semibold tracking-tight">
                APOSTILAS
              </h1>

              <p className="text-[#01875f] font-medium mt-1">
                Lorenzo Bianchi
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Educação
              </p>
            </div>
          </div>

          <a
            href="/apostilas-v3.apk"
            download="APOSTILAS.apk"
            className="flex items-center justify-center gap-3 w-full md:max-w-sm h-12 mt-8 bg-[#01875f] hover:bg-[#006b4b] text-white rounded-lg font-semibold text-sm transition-colors"
          >
            <BookOpen size={19} />
            BAIXAR AGORA 
          </a>

          <p className="text-center md:text-left text-xs text-gray-500 mt-3">
            Aplicativo educacional para Android
          </p>

          <div className="flex items-center justify-center md:justify-start gap-8 mt-8 text-[#01875f]">

            <button
              onClick={shareApp}
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Share2 size={18} />
              Compartilhar
            </button>

            <a
              href="#informacoes"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Info size={18} />
              Sobre o aplicativo
            </a>

          </div>

        </section>

        <section className="mt-8 mb-10">

          <div className="flex gap-3 overflow-x-auto px-4 pb-4 snap-x snap-mandatory">

            {screenshots.map((src, index) => (
              <button
                key={src}
                onClick={() => setSelected(src)}
                className="shrink-0 snap-start"
              >
                <img
                  src={src}
                  alt={`Apresentação ${index + 1}`}
                  className="w-[160px] md:w-[240px] rounded-xl border border-gray-200 object-contain"
                />
              </button>
            ))}

          </div>

        </section>

        <section
          id="informacoes"
          className="px-6 pb-10 max-w-[760px]"
        >

          <h2 className="text-xl font-semibold flex items-center gap-2">
            Sobre este aplicativo
            <ChevronRight size={18} />
          </h2>

          <p className="text-[15px] text-gray-600 leading-7 mt-5">
            Revolucione seu aprendizado com o APOSTILAS.
            Explore diferentes disciplinas, materiais
            educacionais e conteúdos organizados para
            estudar com praticidade e flexibilidade.
          </p>

          <span className="inline-block border border-gray-200 rounded-full px-4 py-1 text-xs text-gray-600 mt-5 mb-8">
            Educação
          </span>

          <details open className="border-t border-gray-200 py-5">

            <summary className="flex items-center justify-between font-medium cursor-pointer list-none">
              Informações do aplicativo
              <ChevronDown size={18} />
            </summary>

            <div className="space-y-5 text-sm mt-7">

              <div className="flex justify-between">
                <span className="text-gray-500">Nome</span>
                <span>APOSTILAS</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Desenvolvedor</span>
                <span>Lorenzo Bianchi</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Categoria</span>
                <span>Educação</span>
              </div>

            </div>

          </details>

          <details open className="border-t border-gray-200 py-5">

            <summary className="flex items-center justify-between font-medium cursor-pointer list-none">
              Compatibilidade
              <ChevronDown size={18} />
            </summary>

            <div className="flex justify-between text-sm mt-7">
              <span className="text-gray-500">Plataforma</span>
              <span>Android</span>
            </div>

          </details>

        </section>

      </main>

      <footer className="border-t border-gray-200 px-6 py-8 text-center text-xs text-gray-500">
        Portal independente de apresentação do aplicativo APOSTILAS
      </footer>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-5"
        >
          <button
            className="absolute top-5 right-5 text-white"
            aria-label="Fechar imagem"
            onClick={() => setSelected(null)}
          >
            <X size={30} />
          </button>

          <img
            src={selected}
            alt="Imagem ampliada"
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

    </div>
  )
}

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
