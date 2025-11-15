import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { Movie } from '../services/movie';
import { fetchMovies } from '../services/tmdb_api';
import MovieCard from '../services/movieCard';

const SearchBar = () => {
  const [search, setSearch] = React.useState('');
  const [movieList, setMovieList] = React.useState<Movie[]>();
  const [movieError, setMovieError] = React.useState<Error | null>(null);
  const [loading, setLoading] = React.useState(false);

  const [page, setPage] = React.useState(1);

  const loadMovies = async () => {
    try {
      setLoading(true);
      setMovieError(null);
      const list = await fetchMovies({query: search, page});
      setMovieList(list);
      console.log(list);
    } catch (e: any) {
      if (e instanceof Error) {
        setMovieError(e);
      }
    } finally {
      setLoading(false);
    }
  }

  const loadMore = async () => {
    setPage((prevPage) => prevPage + 1);
  };
  
  useEffect(() => {
    console.log(movieList)
  }, [movieList])

  useEffect(() => {loadMovies()}, [search])

  return (
    <View>
      <View style={styles.panel}>
        <TextInput style={styles.text} 
          placeholder='Search'
          value={search}
          onChangeText={(value) => setSearch(value)}
          placeholderTextColor={'#b3e0e3ff'}/>
        <Pressable style={styles.button} onPress={() => loadMovies()}>
          <Text style={{color: 'white', textAlign: 'center'}}>Go</Text>
        </Pressable>
      </View>

      <View>
        {loading && (
          <View>
            <ActivityIndicator size="large" color="#0000ff" />
            <Text>Loading data...</Text>
          </View>
        )}

        {!loading && movieError && (
          <View>
            <Text>Error: {movieError.message}</Text>
          </View>
        )}

        {!loading && !movieError && movieList && (
            <FlatList
              data={movieList}
              renderItem={({ item }) => <MovieCard {...item} />}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              onEndReachedThreshold={0.2}
              onEndReached={loadMore}
            />
        )}
      </View>

    </View>
  )
}

export default SearchBar

const styles = StyleSheet.create({
  panel: {
    flexDirection: 'row',
    padding: 5,
    height: 50,
    marginTop: '30%',
    marginLeft: 10,
    
  },
  text: {
    color: 'maroon',
    fontWeight: 600,
    width: '75%',
    padding: 5,
    backgroundColor: 'black',
    textAlign: 'auto',
    borderRadius: 6
  },
  button: {
    width: '24%',
    backgroundColor: '#4a62d9ff',
    padding: 10,
    borderRadius: 6,
    color: 'maroon',
    borderColor: 'black',
    marginLeft: 5,
    textAlign: 'center',
  },
})