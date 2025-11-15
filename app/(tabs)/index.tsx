import { Text, View } from "react-native";
import  SearchBar from "../components/searchBar"

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        backgroundColor: '#222831ff'
      }}
    >
      <SearchBar />
    </View>
  );
}
