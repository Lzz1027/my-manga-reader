import { DocumentPickerAsset, getDocumentAsync } from 'expo-document-picker';
import { useState } from 'react';
import { Button, Text, View } from 'react-native';

export const MangaPicker = () => {
  const [newManga, setNewManga] = useState<{ mangaFiles: DocumentPickerAsset[] }>({ mangaFiles: [] });
  const pickManga = async () => {
    const result = await getDocumentAsync({
      type: [
        // ZIP
        'application/zip',
        'application/x-zip-compressed',
        'multipart/x-zip',          // 某些老环境
        'public.zip-archive',       // iOS UTI

        // RAR
        'application/vnd.rar',
        'application/x-rar-compressed',
        'application/rar',
        'com.rarlab.rar-archive',   // iOS 可能的 UTI
      ],
      copyToCacheDirectory: true,
    });
    if (!result.canceled) {
      setNewManga({
        mangaFiles: result.assets
      });
    } else {
      console.log("Manga selection canceled");
    }
  };

  return (
    <View>
      <Button title="Pick a Manga" onPress={pickManga} />
      <View>
        <Text>Selected Manga List:</Text>
        {newManga.mangaFiles.map((file) => (
          <Text key={file.uri}>{file.name}</Text>
        ))}
      </View>
    </View>
  );
};
