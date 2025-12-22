import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Share2, Facebook, Twitter, Bookmark, ArrowLeft, Volume2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ArticleCard from '../components/ArticleCard';
import { mainArticles, secondaryArticles, podcastArticles } from '../data/mock';

const ArticlePage = () => {
  const { id } = useParams();
  
  // Find article from all articles
  const allArticles = [...mainArticles, ...secondaryArticles, ...podcastArticles];
  const article = allArticles.find(a => a.id === parseInt(id)) || {
    id: 1,
    title: "CAN 2025: l'Angola égalise et pose des problèmes à l'Afrique du Sud",
    category: "CAN 2025",
    categorySlug: "afrique-foot",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=675&fit=crop",
    date: "22 décembre 2025",
    author: "RFI Sport"
  };

  const relatedArticles = allArticles.filter(a => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-6">
            <Link to="/" className="text-gray-500 hover:text-[#e30613] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" />
              Accueil
            </Link>
            <span className="text-gray-300">/</span>
            <Link to={`/category/${article.categorySlug}`} className="text-[#e30613] hover:text-[#0b1b2b] transition-colors">
              {article.category}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Article content */}
            <article className="lg:col-span-8">
              {/* Category & Meta */}
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-[#e30613] text-white text-xs font-medium px-3 py-1 uppercase tracking-wide">
                  {article.category}
                </span>
                {article.hasAudio && (
                  <span className="flex items-center gap-1 text-[#e30613] text-sm">
                    <Volume2 className="w-4 h-4" />
                    Audio disponible
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-[#0b1b2b] leading-tight mb-4">
                {article.title}
              </h1>

              {/* Meta info */}
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  5 min de lecture
                </span>
              </div>

              {/* Featured image */}
              <div className="relative rounded-xl overflow-hidden mb-8">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-sm">© AFP / Photo d'illustration</p>
                </div>
              </div>

              {/* Share buttons */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
                <span className="text-sm text-gray-500 flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Partager
                </span>
                <button className="p-2 bg-[#1877f2] text-white rounded-full hover:bg-[#1877f2]/90 transition-colors">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="p-2 bg-[#1da1f2] text-white rounded-full hover:bg-[#1da1f2]/90 transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-2 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 transition-colors ml-auto">
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>

              {/* Article content */}
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Dans un match palpitant du groupe E de la Coupe d'Afrique des Nations 2025, l'Angola a réussi à égaliser face à l'Afrique du Sud, offrant un spectacle de haute intensité aux spectateurs.
                </p>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  La rencontre a débuté sur un rythme soutenu, avec les deux équipes déterminées à bien entamer leur compétition. Les Bafana Bafana ont ouvert le score en première période, mettant la pression sur les Palancas Negras.
                </p>

                <h2 className="text-2xl font-bold text-[#0b1b2b] mt-8 mb-4">Une égalisation méritée</h2>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  L'Angola n'a pas tardé à réagir. Portée par une équipe solidaire et un public acquis à sa cause, la sélection angolaise a multiplié les offensives jusqu'à trouver la faille dans la défense sud-africaine.
                </p>

                <blockquote className="border-l-4 border-[#e30613] pl-6 my-8 italic text-gray-700">
                  "C'est un match qui illustre parfaitement la compétitivité du football africain. Les deux équipes ont montré un engagement remarquable."
                  <cite className="block mt-2 text-sm text-gray-500 not-italic">- Analyste RFI Sport</cite>
                </blockquote>

                <p className="text-gray-600 leading-relaxed mb-6">
                  Ce résultat laisse le groupe E grand ouvert, avec toutes les équipes encore en course pour la qualification aux phases finales du tournoi.
                </p>

                <h2 className="text-2xl font-bold text-[#0b1b2b] mt-8 mb-4">Les prochaines rencontres</h2>

                <p className="text-gray-600 leading-relaxed mb-6">
                  Les deux équipes devront maintenant se concentrer sur leurs prochains matchs pour espérer se qualifier. L'Angola affrontera le Mali tandis que l'Afrique du Sud défiera la Zambie dans ce qui s'annonce comme un groupe très disputé.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-200">
                <span className="text-sm text-gray-500">Tags:</span>
                {['CAN 2025', 'Angola', 'Afrique du Sud', 'Football'].map((tag) => (
                  <Link
                    key={tag}
                    to="#"
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-[#e30613] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <Sidebar podcasts={podcastArticles} />
            </div>
          </div>

          {/* Related articles */}
          <section className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-[#0b1b2b] mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#e30613]" />
              Articles liés
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ArticlePage;