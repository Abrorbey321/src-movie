import { Star } from "lucide-react";
import { Link } from "react-router-dom"; // 1. Linkni import qilamiz

const MovieCard = ({ movie }) => {
  return (
    /* 2. Eng tashqi 'div'ni 'Link'ga almashtiramiz va 'to' manzilini beramiz */
    <Link 
      to={`/movie/${movie.id}`} 
      className="group movie-card-glow rounded-xl overflow-hidden bg-card border border-border cursor-pointer block no-underline"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.titleUz}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[hsl(var(--movie-overlay)/0.4)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-[hsl(var(--movie-badge))] px-2 py-0.5">
          <Star className="w-3 h-3 fill-current text-[hsl(var(--movie-badge-foreground))]" />
          <span className="text-xs font-bold text-[hsl(var(--movie-badge-foreground))]">{movie.rating}</span>
        </div>
        <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[hsl(var(--movie-overlay)/0.9)] to-transparent">
          <p className="text-xs text-[hsl(0_0%_90%)] line-clamp-3">{movie.description}</p>
        </div>
      </div>
      
      <div className="p-3 space-y-1">
        <h3 className="font-semibold text-sm text-card-foreground truncate">{movie.titleUz}</h3>
        <p className="text-xs text-muted-foreground">{movie.title} • {movie.year}</p>
        <div className="flex flex-wrap gap-1 pt-1">
          {movie.genre.map((g) => (
            <span key={g} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
              {g}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;