import Image from "next/image";
import { useMemo, useState } from "react";
import styles from "../styles/Home.module.css";

const wallpapers = [
  {
    id: "aurora-peak",
    title: "Aurora Peak",
    author: "Ronan Buckley",
    category: "Nature",
    resolution: "3840×2160",
    colors: ["Green", "Purple"],
    tags: ["mountains", "aurora", "night"],
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "city-neon",
    title: "Cyberpunk Avenue",
    author: "Tom Merz",
    category: "City",
    resolution: "3840×2160",
    colors: ["Magenta", "Blue"],
    tags: ["city", "night", "neon"],
    url: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "zen-garden",
    title: "Zen Garden",
    author: "Marke Montero",
    category: "Abstract",
    resolution: "2560×1440",
    colors: ["Green", "Black"],
    tags: ["minimal", "pattern", "zen"],
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "desert-dawn",
    title: "Desert Dawn",
    author: "Djordje Petrovic",
    category: "Nature",
    resolution: "3840×2160",
    colors: ["Orange", "Blue"],
    tags: ["desert", "sunrise", "sky"],
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "galactic-dreams",
    title: "Galactic Dreams",
    author: "Josh Gordon",
    category: "Space",
    resolution: "5120×2880",
    colors: ["Purple", "Black"],
    tags: ["space", "galaxy", "stars"],
    url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "sakura-street",
    title: "Sakura Street",
    author: "Luna Park",
    category: "City",
    resolution: "2560×1440",
    colors: ["Pink", "Blue"],
    tags: ["city", "spring", "japan"],
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "ocean-breeze",
    title: "Ocean Breeze",
    author: "Alex Perez",
    category: "Nature",
    resolution: "3840×2160",
    colors: ["Blue", "White"],
    tags: ["ocean", "waves", "minimal"],
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "midnight-lights",
    title: "Midnight Lights",
    author: "Javier Santos",
    category: "City",
    resolution: "3440×1440",
    colors: ["Yellow", "Navy"],
    tags: ["city", "bridge", "night"],
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "minimal-dunes",
    title: "Minimal Dunes",
    author: "Reka Biro",
    category: "Abstract",
    resolution: "2560×1440",
    colors: ["Beige", "Blue"],
    tags: ["minimal", "desert", "abstract"],
    url: "https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "stellar-void",
    title: "Stellar Void",
    author: "Noah Walker",
    category: "Space",
    resolution: "5120×2880",
    colors: ["Black", "Blue"],
    tags: ["nebula", "space", "stars"],
    url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "forest-veil",
    title: "Forest Veil",
    author: "Ivana Cajina",
    category: "Nature",
    resolution: "3840×2160",
    colors: ["Green"],
    tags: ["forest", "mist", "trees"],
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "sunset-lagoon",
    title: "Sunset Lagoon",
    author: "Casey Horner",
    category: "Nature",
    resolution: "5120×2880",
    colors: ["Orange", "Purple"],
    tags: ["sunset", "reflection", "water"],
    url: "https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?auto=format&fit=crop&w=1920&q=80"
  }
];

const categories = ["All", "Nature", "City", "Abstract", "Space"];
const resolutions = ["All", "5120×2880", "3840×2160", "3440×1440", "2560×1440"];
const colors = ["All", "Blue", "Green", "Purple", "Orange", "Pink", "Yellow", "Black"];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [resolution, setResolution] = useState("All");
  const [color, setColor] = useState("All");
  const [favorites, setFavorites] = useState([]);

  const filteredWallpapers = useMemo(() => {
    return wallpapers.filter((wallpaper) => {
      const matchesSearch =
        wallpaper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wallpaper.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = category === "All" || wallpaper.category === category;
      const matchesResolution = resolution === "All" || wallpaper.resolution === resolution;
      const matchesColor = color === "All" || wallpaper.colors.includes(color);

      return matchesSearch && matchesCategory && matchesResolution && matchesColor;
    });
  }, [searchTerm, category, resolution, color]);

  const featuredWallpaper = wallpapers[0];
  const featuredFavorites = favorites
    .map((favoriteId) => wallpapers.find((item) => item.id === favoriteId))
    .filter(Boolean);

  const toggleFavorite = (wallpaperId) => {
    setFavorites((prev) =>
      prev.includes(wallpaperId)
        ? prev.filter((item) => item !== wallpaperId)
        : [...prev, wallpaperId]
    );
  };

  const handleRandomPick = () => {
    const choices = filteredWallpapers.length ? filteredWallpapers : wallpapers;
    const random = choices[Math.floor(Math.random() * choices.length)];
    if (random && typeof window !== "undefined") {
      const target = document.getElementById(random.id);
      if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Stellar Walls</h1>
          <p>Curated wallpapers for every mood and every screen.</p>
          <div className={styles.heroActions}>
            <button onClick={handleRandomPick}>Surprise Me</button>
            <a href={featuredWallpaper.url} download target="_blank" rel="noreferrer">
              Download Featured
            </a>
          </div>
        </div>
        <div className={styles.heroPreview}>
          <Image
            src={featuredWallpaper.url}
            alt={featuredWallpaper.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 500px"
            className={styles.heroPreviewImage}
          />
        </div>
      </header>

      <section className={styles.filters}>
        <input
          type="text"
          placeholder="Search wallpapers by name or tags..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <div className={styles.filterSelectors}>
          <FilterSelect label="Category" value={category} onChange={setCategory} options={categories} />
          <FilterSelect
            label="Resolution"
            value={resolution}
            onChange={setResolution}
            options={resolutions}
          />
          <FilterSelect label="Color" value={color} onChange={setColor} options={colors} />
        </div>
      </section>

      <section className={styles.grid}>
        {filteredWallpapers.map((wallpaper) => (
          <article className={styles.card} key={wallpaper.id} id={wallpaper.id}>
            <div className={styles.imageWrapper}>
              <Image
                src={wallpaper.url}
                alt={wallpaper.title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className={styles.cardImage}
                priority={wallpaper.id === featuredWallpaper.id}
              />
              <button
                className={`${styles.favoriteButton} ${
                  favorites.includes(wallpaper.id) ? styles.favorited : ""
                }`}
                onClick={() => toggleFavorite(wallpaper.id)}
                aria-label="Toggle favorite"
              >
                ♥
              </button>
            </div>
            <div className={styles.cardBody}>
              <header>
                <h2>{wallpaper.title}</h2>
                <span>{wallpaper.resolution}</span>
              </header>
              <p className={styles.cardMeta}>
                {wallpaper.category} · by {wallpaper.author}
              </p>
              <ul className={styles.tagList}>
                {wallpaper.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
              <div className={styles.cardActions}>
                <a href={wallpaper.url} download target="_blank" rel="noreferrer">
                  Download
                </a>
                <button onClick={() => window.open(wallpaper.url, "_blank", "noopener,noreferrer")}>
                  Preview
                </button>
              </div>
            </div>
          </article>
        ))}
        {!filteredWallpapers.length && (
          <div className={styles.emptyState}>
            <h3>No wallpapers found</h3>
            <p>Try adjusting your filters or search for another keyword.</p>
          </div>
        )}
      </section>

      <section className={styles.favoritesSection}>
        <h3>Your favorites</h3>
        {featuredFavorites.length ? (
          <div className={styles.favoritesGrid}>
            {featuredFavorites.map((item) => (
              <div className={styles.favoriteCard} key={item.id}>
                <Image
                  src={item.url}
                  alt={item.title}
                  width={72}
                  height={72}
                  className={styles.favoriteImage}
                />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.category}</p>
                </div>
                <a href={item.url} download target="_blank" rel="noreferrer">
                  Download
                </a>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.noFavorites}>Tap the heart icon to save wallpapers for later.</p>
        )}
      </section>

      <footer className={styles.footer}>
        <p>
          Crafted with care. Images courtesy of{" "}
          <a href="https://unsplash.com" target="_blank" rel="noreferrer">
            Unsplash
          </a>
          .
        </p>
      </footer>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className={styles.filterSelect}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
