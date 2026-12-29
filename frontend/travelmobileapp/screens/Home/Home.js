import { ScrollView, Text } from 'react-native';
import { Button } from 'react-native-paper';
import Styles from '../../styles/Styles';

const Home = ({navigation}) => <ScrollView style={Styles.container} contentContainerStyle={Styles.content}>
    <Text style={Styles.title}>Trang chủ</Text>
    <Button mode="contained" onPress={() => navigation.navigate('register')}>Đăng ký</Button>
</ScrollView>;

export default Home;
