import { StyleSheet, Text, View, Image } from 'react-native'
import {useEffect, useState} from 'react'
import { useLocalSearchParams } from 'expo-router'
import { Movie } from '@/app/services/movie';
import { fetchMoviesDetails } from '@/app/services/tmdb_api';


const Details = () => {
    const { id } = useLocalSearchParams();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [movieError, setMovieError] = useState<Error | null>(null);

    const loadMovie = async () => {
        try {
            const _movie = await fetchMoviesDetails(id as string)
            setMovie(_movie);
        }
        catch(error) {
            if (error instanceof Error)
                setMovieError(error)
            else
                setMovieError(new Error('An error occured!'))
        }
    }

    useEffect( () => {loadMovie()}, [id])

  return (
    <View style={styles.container}>
      { movie ? (
        <>
            <Image
                source = {{uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`}}    
                resizeMode = 'cover'
                style = {styles.image}
            />
            <Text>{movie.title}</Text>
        </>
      ) : (
        <Text>No movie avaliable</Text>
      )}
    </View>
  )
}

export default Details

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        backgroundColor: '#222'
    },
    image: {
        width: '90%',
        height: '90%',
        margin: 2
    },

})