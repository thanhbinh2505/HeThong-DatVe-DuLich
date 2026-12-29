import { Image, View } from 'react-native';
import { Button } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import Styles from '../styles/Styles/Styles';

const ImagePickerButton = ({image, onSelect, onError, label = 'Chọn ảnh'}) => {
    const pickImage = async () => {
        try {
            const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (permission.status !== 'granted') {
                onError('Bạn cần cho phép truy cập thư viện ảnh.');
                return;
            }
            const result = await ImagePicker.launchImageLibraryAsync();
            if (!result.canceled) onSelect(result.assets[0]);
        } catch (error) {
            onError('Không thể mở thư viện ảnh.');
        }
    };

    return <View style={Styles.section}>
        {image?.uri && <Image source={{uri: image.uri}} style={[Styles.thumb, {marginBottom: 8}]}/>}
        <Button mode="outlined" icon="image" onPress={pickImage}>{label}</Button>
    </View>;
};

export default ImagePickerButton;