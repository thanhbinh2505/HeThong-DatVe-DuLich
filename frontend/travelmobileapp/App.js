import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import Home from './screens/Home/Home';
import Register from './screens/User/Register';
import Login from './screens/User/Login';

const Stack = createNativeStackNavigator();

const App = () => {
    const [session, setSession] = useState(null);

    return <PaperProvider>
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="home" options={{title: 'Trang chủ'}}>
                {props => <Home {...props} session={session} onLogout={() => setSession(null)}/>}
            </Stack.Screen>
            <Stack.Screen name="register" component={Register} options={{title: 'Đăng ký'}}/>
            <Stack.Screen name="login" options={{title: 'Đăng nhập'}}>
                {props => <Login {...props} onLogin={setSession}/>}
            </Stack.Screen>
        </Stack.Navigator>
    </NavigationContainer>
</PaperProvider>;
};

export default App;