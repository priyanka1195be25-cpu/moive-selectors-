import { useState } from "react"
import "./App.css"

const App=()=>{
  const [search,setSearch] = useState("");
  const [result,setResult] = useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  async function searchMovie(e){
    e.preventDefault();
    let api = "d6b9aba4";
    let url = `https://www.omdbapi.com/?apikey=${api}&s=${encodeURIComponent(search)}`
    try{
      setLoading(true);
      const res = await fetch(url);
      if(!res.ok) throw new Error("Movie Not Found");
      const data = await res.json();
      setResult(data);
      console.log(data);
    }
    catch(err){setError(err.message)}
    finally{setLoading(false)}
  }

  return(<>
  <div className="container">
  <h1>Movie Search App</h1>
  <form onSubmit={searchMovie}>
    <input type="search" value={search}
    onChange={(e)=>setSearch(e.target.value)}/>
    <button>Search</button>
  </form>

  <div className="movie-List">
    {result && (result.Search.map((val)=>(
      <div className="movie">
        <img src={val.Poster} alt=" "/>
        <h4>{val.Title}</h4>
        </div>)
    ))}

  </div>
  </div>
  </>)
}
export default App
