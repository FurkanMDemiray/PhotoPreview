import { useCallback, useState } from 'react';
import {
  ScrollView,
  Image,
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  GestureViewer,
  GestureTrigger,
  useGestureViewerController,
  useGestureViewerState,
} from 'react-native-gesture-image-viewer';
//import react vector icons

const IMAGES = [
  'https://picsum.photos/id/10/800/1200',
  'https://picsum.photos/id/11/800/1200',
  'https://picsum.photos/id/12/800/1200',
  'https://picsum.photos/id/13/800/1200',
];
const ImagePreview = () => {
  const insets = useSafeAreaInsets();
  const [visible, setVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { goToIndex, goToNext, goToPrevious, rotate } =
    useGestureViewerController();
  const { currentIndex, totalCount } = useGestureViewerState();

  const openViewer = (index: number) => {
    setSelectedIndex(index);
    setVisible(true);
  };

  const closeViewer = () => {
    setVisible(false);
  };

  const renderImage = useCallback((imageUrl: string) => {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={styles.fullscreenImage}
        resizeMode="contain"
      />
    );
  }, []);

  const viewerStyle = {
    paddingTop: insets.top,
    paddingBottom: insets.bottom,
    paddingLeft: insets.left,
    paddingRight: insets.right,
  };

  const controlsStyle = {
    bottom: 40 + insets.bottom,
    left: insets.left,
    right: insets.right,
  };

  const topControlsStyle = {
    bottom: 90 + insets.bottom,
    left: insets.left,
    right: insets.right,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tap an image to view fullscreen</Text>
      <ScrollView contentContainerStyle={styles.thumbnailGrid}>
        {IMAGES.map((uri, index) => (
          <GestureTrigger key={uri} onPress={() => openViewer(index)}>
            <Pressable>
              <Image source={{ uri }} style={styles.thumbnail} />
            </Pressable>
          </GestureTrigger>
        ))}
      </ScrollView>

      <Modal visible={visible} transparent onRequestClose={closeViewer}>
        <View style={[styles.modalContainer, viewerStyle]}>
          <GestureViewer
            data={IMAGES}
            initialIndex={selectedIndex}
            renderItem={renderImage}
            ListComponent={ScrollView}
            onDismiss={closeViewer}
          />
          <View style={[styles.topControls, topControlsStyle]}>
            <Pressable style={styles.button} onPress={() => rotate(90)}>
              <Text>Rotate Left</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => rotate(90, false)}>
              <Text>Rotate Right</Text>
            </Pressable>
          </View>
          <View style={[styles.controls, controlsStyle]}>
            <Pressable style={styles.button} onPress={goToPrevious}>
              <Text style={styles.buttonText}>Prev</Text>
            </Pressable>
            <Text style={styles.pageIndicator}>
              {currentIndex + 1} / {totalCount}
            </Text>
            <Pressable style={styles.button} onPress={goToNext}>
              <Text style={styles.buttonText}>Next</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 16,
  },
  thumbnailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    padding: 10,
  },
  thumbnail: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  fullscreenImage: {
    width: '100%',
    height: '100%',
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  topControls: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  buttonImage: {
    width: 24,
    height: 24,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  pageIndicator: {
    color: 'white',
    fontSize: 16,
  },
});

export default ImagePreview;
