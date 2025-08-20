import { StorageAccessFramework } from 'expo-file-system';
import { useState } from "react";
import { Button, Text, View } from "react-native";




const AddDir = () => {

  const [newDir, setNewDir] = useState<string>("");
  const getDirPermission = async () => {
    const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync();
    if (permissions.granted) {
      console.log("Permission granted");
      setNewDir(permissions.directoryUri);
    } else {
      console.log("Permission denied");
    }
  }

  return <View>
    <Button title="+" onPress={getDirPermission} />
    <Text>newDir:{newDir}</Text>
  </View>
}

export default AddDir;