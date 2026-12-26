import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from './screens/Home/Home';
import Register from './screens/User/Register';

const Stack = createNativeStackNavigator();

const App = () => <SafeAreaProvider><PaperProvider>
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="home" component={Home} options={{title: 'Đặt vé du lịch'}}/>
            <Stack.Screen name="register" component={Register} options={{title: 'Đăng ký'}}/>
        </Stack.Navigator>
    </NavigationContainer>
</PaperProvider></SafeAreaProvider>;

export default App;