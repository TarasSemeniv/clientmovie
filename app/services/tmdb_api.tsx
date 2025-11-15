export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3/',
    API_KEY: 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhYmIxODI2NzIzODhkNzU2ZTA3MWQ5OTk5OGMxMjExNCIsIm5iZiI6MTc2MDM3MTkzNS42ODgsInN1YiI6IjY4ZWQyNGRmOGM1YmM5Y2I5Mjc4NTBlYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.c8J8NNevWuaY8ou1vvmVuhDrhxivQ00gNlqhlyy-1DQ',
    HEADERS: {
        Accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhYmIxODI2NzIzODhkNzU2ZTA3MWQ5OTk5OGMxMjExNCIsIm5iZiI6MTc2MDM3MTkzNS42ODgsInN1YiI6IjY4ZWQyNGRmOGM1YmM5Y2I5Mjc4NTBlYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.c8J8NNevWuaY8ou1vvmVuhDrhxivQ00gNlqhlyy-1DQ'
    }
}

export const fetchMovies = async ({query, page}:{query:string, page:number}) => {
    const url = query ?
        `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` : 
        `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc&page=${page.toString()}`;
    const responce = await fetch(url, { method: 'GET', headers: TMDB_CONFIG.HEADERS })
    if(!responce.ok)
    {
        throw new Error('Failed to fetch movies: ' + responce.statusText)
    }
    const data = await responce.json();
    return data.results;
}

export const fetchMoviesDetails = async (movieId: string) => {
    try
    {
        const responce = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key${TMDB_CONFIG.API_KEY}`,
            {method: 'GET',  headers: TMDB_CONFIG.HEADERS });
        if (!responce.ok) 
        {
            throw new Error('Failed to fetch movie details')
        }
        const data = await responce.json();
        return data;
    }
    catch(error)
    {
        console.log(error)
    }
}