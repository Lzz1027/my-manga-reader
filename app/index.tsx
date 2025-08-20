import { View } from "react-native";
import Bookshelf from "../components/bookshelf";
import "../global.css";

export default function Index() {
  return (
    <View
      style={{
        flex: 1
      }}
    >
      <Bookshelf />
    </View>
  );
}

