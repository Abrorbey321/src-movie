export const movies = [
  {
    id: 1, title: "The Dark Knight", titleUz: "Qorong'u ritsar",
    year: 2008, rating: 9.0, genre: ["Action", "Drama"],
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    description: "Batman Jokerga qarshi kurashadi va Gotham shahrini himoya qiladi."
  },
  {
    id: 2, title: "Inception", titleUz: "Boshlang'ich",
    year: 2010, rating: 8.8, genre: ["Sci-Fi", "Thriller"],
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
    description: "Tush ichida tush — aqlingizni o'g'irlash mumkinmi?"
  },
  {
    id: 3, title: "Interstellar", titleUz: "Yulduzlararo",
    year: 2014, rating: 8.6, genre: ["Sci-Fi", "Adventure"],
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop",
    description: "Insoniyatni qutqarish uchun kosmosga safar."
  },
  {
    id: 4, title: "The Matrix", titleUz: "Matriks",
    year: 1999, rating: 8.7, genre: ["Sci-Fi", "Action"],
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=600&fit=crop",
    description: "Haqiqat nima? Qizil tabletkani tanlang."
  },
  {
    id: 5, title: "Gladiator", titleUz: "Gladiator",
    year: 2000, rating: 8.5, genre: ["Action", "Drama"],
    poster: "https://images.unsplash.com/photo-1608346128025-1896b97a6fa7?w=400&h=600&fit=crop",
    description: "Rim generali gladiatorga aylanadi va qasos olish uchun jang qiladi."
  },
  {
    id: 6, title: "Avengers: Endgame", titleUz: "Qasoskorlar: Yakuniy jang",
    year: 2019, rating: 8.4, genre: ["Action", "Sci-Fi"],
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
    description: "Qahramonlar Thanosga qarshi yakuniy jangda birlashadi."
  },
  {
    id: 7, title: "Parasite", titleUz: "Parazit",
    year: 2019, rating: 8.5, genre: ["Thriller", "Drama"],
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
    description: "Ikki oila — boy va kambag'al. Kutilmagan burilishlar."
  },
  {
    id: 8, title: "Spider-Man: No Way Home", titleUz: "O'rgimchak odam: Uyga yo'l yo'q",
    year: 2021, rating: 8.3, genre: ["Action", "Adventure"],
    poster: "https://images.unsplash.com/photo-1604200213928-ba3cf4fc8436?w=400&h=600&fit=crop",
    description: "Piter Parker multiverse bilan yuzlashadi."
  },
  {
    id: 9, title: "Joker", titleUz: "Joker",
    year: 2019, rating: 8.4, genre: ["Drama", "Thriller"],
    poster: "https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?w=400&h=600&fit=crop",
    description: "Artur Flek qanday qilib Jokerga aylangani haqida."
  },
  {
    id: 10, title: "Dune", titleUz: "Qum tepasi",
    year: 2021, rating: 8.0, genre: ["Sci-Fi", "Adventure"],
    poster: "https://images.unsplash.com/photo-1547700055-b61cacebece9?w=400&h=600&fit=crop",
    description: "Pol Atreydes sahroda o'z taqdirini topadi."
  },
  {
    id: 11, title: "John Wick", titleUz: "Jon Vik",
    year: 2014, rating: 7.4, genre: ["Action", "Thriller"],
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
    description: "Nafaqadagi qotil qasos uchun qaytadi."
  },
  {
    id: 12, title: "Oppenheimer", titleUz: "Oppenheimer",
    year: 2023, rating: 8.5, genre: ["Drama", "History"],
    poster: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a05a7?w=400&h=600&fit=crop",
    description: "Atom bombasini yaratgan olim hayoti."
  },
];

export function searchMovies(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query.trim()) {
        resolve(movies);
        return;
      }
      const q = query.toLowerCase();
      const results = movies.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.titleUz.toLowerCase().includes(q) ||
          m.genre.some((g) => g.toLowerCase().includes(q))
      );
      resolve(results);
    }, 400);
  });
}

export function getAllMovies() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(movies), 300);
  });
}
