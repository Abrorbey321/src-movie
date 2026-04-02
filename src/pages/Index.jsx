import { useEffect, useState } from "react";
import { searchMovies } from "../lib/fakeMovies";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import NoResults from "../components/NoResults";
import ThemeToggle from "../components/ThemeToggle";
import { Film, Loader2 } from "lucide-react";

const Index = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      searchMovies(query).then((results) => {
        setMovies(results);
        setLoading(false);
      });
    }, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-7 h-7 text-primary" />
            <h1 className="text-xl font-bold text-foreground">
              Uz<span className="text-primary">Kino</span>
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <section className="container mx-auto px-4 pt-12 pb-8 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
          Sevimli <span className="text-primary">kinolaringizni</span> toping
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Eng mashhur filmlarni qidiring, janr bo'yicha saralang va zavqlaning!
        </p>
        <SearchBar value={query} onChange={setQuery} />
      </section>

      <main className="container mx-auto px-4 pb-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : movies.length === 0 ? (
          <NoResults query={query} />
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              {query ? `"${query}" bo'yicha ${movies.length} ta natija` : `Barcha kinolar (${movies.length})`}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © 2026 UzKino. Barcha huquqlar himoyalangan.
      </footer>
    </div>
  );
};

export default Index;
