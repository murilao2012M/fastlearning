import { BookOpen, CheckCircle, Star, Zap, Globe, Award, Download, TrendingUp } from 'lucide-react';
import LeadCaptureForm from './components/LeadCaptureForm';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-red-600 text-white py-4 px-6 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8" />
            <span className="text-2xl font-bold">Fast Learning English 2.0</span>
          </div>
          <a
            href="#ebook"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-full transition-all"
          >
            BAIXAR GRÁTIS
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-red-600 via-red-500 to-yellow-500 text-white py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Desvende o Segredo da Fluência em Inglês
              </h1>
              <p className="text-xl md:text-2xl text-gray-100">
                Aprenda inglês de forma <span className="font-bold text-yellow-300">rápida e eficaz</span> sem gastar uma fortuna em aulas presenciais
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Zap className="w-5 h-5 text-yellow-300" />
                  <span className="font-semibold">Método Testado</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Globe className="w-5 h-5 text-yellow-300" />
                  <span className="font-semibold">Para Todos os Níveis</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Award className="w-5 h-5 text-yellow-300" />
                  <span className="font-semibold">100% Prático</span>
                </div>
              </div>
              <a
                href="#ebook"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-xl"
              >
                QUERO APRENDER AGORA!
              </a>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform">
                <div className="bg-gradient-to-br from-red-500 to-yellow-500 p-12 rounded-lg text-white text-center aspect-[3/4]">
                  <div className="text-6xl mb-4">📚</div>
                  <h3 className="text-3xl font-bold mb-2">Fast Learning</h3>
                  <h3 className="text-3xl font-bold mb-4">English 2.0</h3>
                  <p className="text-lg">O seu guia para aprender Inglês</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Por Que Fast Learning English 2.0?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-12 h-12 text-red-600" />,
                title: 'Acelere Seu Aprendizado',
                description: 'Estratégias testadas e comprovadas que aceleram seu progresso de forma incrível'
              },
              {
                icon: <BookOpen className="w-12 h-12 text-red-600" />,
                title: 'Abordagem Prática',
                description: 'Aprenda de maneira objetiva, sem teorias complexas e desnecessárias'
              },
              {
                icon: <Globe className="w-12 h-12 text-red-600" />,
                title: 'Todos os Níveis',
                description: 'Para iniciantes até aqueles que já possuem conhecimento da língua'
              },
              {
                icon: <Zap className="w-12 h-12 text-red-600" />,
                title: 'Resultados Rápidos',
                description: 'Método eficiente que entrega resultados sem complicações'
              },
              {
                icon: <Award className="w-12 h-12 text-red-600" />,
                title: 'Conteúdo Completo',
                description: 'Gramática, vocabulário, pronúncia e exercícios práticos'
              },
              {
                icon: <Star className="w-12 h-12 text-red-600" />,
                title: 'Fluência Real',
                description: 'Comunique-se com confiança e abra oportunidades pessoais e profissionais'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            O Que Você Vai Aprender
          </h2>
          <div className="space-y-4">
            {[
              'História e distribuição geográfica do idioma inglês',
              'Alfabeto, números, cores e vocabulário essencial',
              'Gramática básica: pronomes, verbos, artigos e substantivos',
              'Verbos irregulares e regulares com exemplos práticos',
              'Modal verbs: can, could, may, had better',
              'Preposições e seu uso correto no dia a dia',
              'Adjetivos e como usá-los naturalmente',
              'Diálogos práticos para situações reais',
              'Dicas de pronúncia e compreensão',
              'Estratégias para continuar aprendendo sozinho'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <span className="text-lg text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ebook" className="py-20 px-6 bg-gradient-to-br from-red-600 to-yellow-500">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="bg-yellow-400 text-gray-900 inline-block px-6 py-2 rounded-full font-bold text-sm mb-6">
            🎁 OFERTA ESPECIAL
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Baixe Seu eBook GRATUITO Agora!
          </h2>
          <p className="text-xl text-white mb-8">
            Comece sua jornada rumo à fluência hoje mesmo. Insira seus dados e receba o Fast Learning English 2.0 direto no seu email!
          </p>
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <LeadCaptureForm />
          </div>
          <p className="text-white mt-6 text-sm">
            ⏰ Não perca essa chance única de acelerar seu aprendizado de inglês!
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">28</div>
              <p className="text-gray-300">Páginas de Conteúdo</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">30+</div>
              <p className="text-gray-300">Tópicos Essenciais</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">100%</div>
              <p className="text-gray-300">Prático e Aplicável</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">
            Prepare-se para Transformar Sua Vida
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            O futuro bilíngue que você deseja está ao seu alcance. Com o Fast Learning English 2.0,
            você terá acesso a um método claro, conciso e fácil de seguir, desenvolvido para todos
            os níveis de proficiência. Não deixe escapar essa chance única de acelerar seu aprendizado!
          </p>
          <a
            href="#ebook"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-xl"
          >
            <Download className="w-6 h-6" />
            BAIXAR EBOOK GRATUITO
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-6 h-6" />
            <span className="text-xl font-bold">Fast Learning English 2.0</span>
          </div>
          <p className="text-gray-400">
            © 2022 Murilo da Silva Machado. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Nunca foi tão fácil aprender Inglês.
          </p>
        </div>
      </footer>
    </div>
  );
}
