import { useParams, Link } from 'react-router-dom';
import { movies } from '../lib/fakeMovies';
import { Star, Calendar, Clock, ArrowLeft } from "lucide-react";

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movies.find((m) => String(m.id) === String(id));

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold opacity-50">Kino topilmadi!</h2>
          <Link to="/" className="text-primary hover:underline flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Asosiy sahifaga qaytish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-300">
      
      {/* 1. Dinamik Background Blur */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src={movie.poster} 
          className="w-full h-full object-cover opacity-[0.1] dark:opacity-[0.15] blur-[100px] scale-125"
          alt="" 
        />
        {/* Gradient: Light modeda oqish, Dark modeda qoraroq o'tish beradi */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        
        {/* 2. Back Button (Adaptive) */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl 
                     bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 
                     hover:bg-black/10 dark:hover:bg-white/10 transition-all mb-12 
                     text-sm font-medium backdrop-blur-xl"
        >
          <ArrowLeft className="w-4 h-4" /> Orqaga
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* 3. Poster Section */}
          <div className="lg:col-span-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl 
                            border border-black/5 dark:border-white/10 aspect-[2/3] 
                            shadow-black/20 dark:shadow-none">
              <img 
                src={movie.poster} 
                alt={movie.titleUz} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 4. Content Section */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span key={g} className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-bold tracking-widest uppercase border border-primary/20">
                    {g}
                  </span>
                ))}
              </div>
              
              {/* Sarlavha Light/Dark rejimga qarab rangini o'zgartiradi */}
              <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-foreground">
                {movie.titleUz}
              </h1>
              <p className="text-xl opacity-60 font-medium tracking-wide">
                {movie.title} • {movie.year}
              </p>
            </div>

            {/* Ma'lumotlar bloki (Border ranglari o'zgaradi) */}
            <div className="flex flex-wrap items-center gap-10 py-8 border-y border-black/5 dark:border-white/5">
              <div className="flex flex-col gap-1">
                <span className="text-xs opacity-50 uppercase font-bold tracking-widest">IMDb Reyting</span>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  <span className="text-2xl font-bold">{movie.rating}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1 border-l border-black/5 dark:border-white/5 pl-10">
                <span className="text-xs opacity-50 uppercase font-bold tracking-widest">Yil</span>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-xl font-bold">{movie.year}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold uppercase tracking-widest opacity-80">Tavsif</h3>
              <p className="text-lg opacity-70 leading-relaxed max-w-2xl font-light">
                {movie.description}
              </p>
            </div>

            {/* 5. Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <button className="px-10 py-4 rounded-2xl bg-primary text-primary-foreground font-black hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-primary/20">
                TOMOSHA QILISH
              </button>
              <button className="px-10 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-bold hover:bg-black/10 dark:hover:bg-white/10 transition-all">
                TREYLER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;