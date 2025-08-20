import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
// import { MangaPicker } from "../components/mangaPicker";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index"
          options={{
            title: "Book Shelf",
            drawerLabel: "Book Shelf",
            // headerRight: () => <MangaPicker />,
          }}
        />
        <Drawer.Screen name="settings" options={{ title: "Settings", drawerLabel: "Settings1" }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}
