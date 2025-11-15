import React from 'react';
import { Pressable, StyleSheet, View, Image, Text } from 'react-native';
import { Movie } from './movie';
import { Link } from 'expo-router';

const MovieCard = ( { id, title, poster_path, release_date, vote_count} : Movie) => {
    return (
        <Link href={`./movie/${id}`} asChild>
            <Pressable style={styles.button}>
                <Image source={{ uri: `https://image.tmdb.org/t/p/w500/${poster_path}`}} 
                    resizeMode='cover'
                    style={styles.image}/>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.text}>{release_date?.split('-')[0]}</Text>
            </Pressable>
        </Link>
    );
}


export default MovieCard;
const styles = StyleSheet.create({
    button: {
        backgroundColor: "#797523ff",
        padding: 10,
        borderRadius: 5,
        color: 'lightgreen',
        width: '50%',
        height: 160,
        margin: 2
    },
    image: {
        height: '60%',
        width: '90%',
        margin: 2
    },
    item: {
        height: 200,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'lightgray'
    },
    text: {
        color: 'lightgray',
        fontSize: 9,
        textAlign: 'left'
    }
})


