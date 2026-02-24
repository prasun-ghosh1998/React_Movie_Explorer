import axios from 'axios';
import  { useEffect, useState } from 'react'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const imageURL="https://media.themoviedb.org/t/p/w300"

const Movieexplorer = () => {
    const[movies,setMovies]=useState<any[]>([]);
    const[selectedMovie,setSelectedMovie]=useState<any|null>(null);
    const[loading,setLoading]=useState<boolean>(false);
    const[error,setError]=useState<string|null>(null);
    const [search, setSearch] = useState("");

     const fetchTrending = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
      );
      setMovies(res.data.results);
    } catch (error:any) {
      setError(error.message)
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `https://api.themoviedb.org/3/search/movie`,
        {
          params: {
            api_key: API_KEY,
            query: search,
          },
        }
      );
      setMovies(res.data.results);
    } catch (error:any) {
      setError(error.message)
    } finally {
      setLoading(false);
    }
  };
  const fetchMovieDetails = async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}`,
        {
          params: {
            api_key: API_KEY,
          },
        }
      );
      setSelectedMovie(res.data);
    } catch (error:any) {
      setError(error.message)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrending();
  }, []);
  return (
    <div style={{ padding: "30px" }}>
      <h1>Movie Explorer</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              width: "200px",
              cursor: "pointer",
              border: "1px solid gray",
              padding: "10px",
            }}
            onClick={() => fetchMovieDetails(movie.id)}
          >
            {movie.poster_path && (
              <img
                src={`${imageURL}${movie.poster_path}`}
                alt={movie.title}
                style={{ width: "100%" }}
              />
            )}
            <h3>{movie.title}</h3>
            <p>{movie.vote_average}</p>
            <p>{movie.release_date}</p>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div
          style={{
            marginTop: "40px",
            borderTop: "2px solid black",
            paddingTop: "20px",
          }}
        >
          <h2>{selectedMovie.title}</h2>

          <p><strong>Overview:</strong> {selectedMovie.overview}</p>

          <p>
            <strong>Genres:</strong>{" "}
            {selectedMovie.genres.map((genre: any) => genre.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  )
}

export default Movieexplorer