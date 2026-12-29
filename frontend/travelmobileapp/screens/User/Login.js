import { View, Text } from "react-native";
import Styles from "../../styles/Styles";
import { Button, HelperText, TextInput } from "react-native-paper";
import { useState } from "react";
import Apis, { authApis, clientId, endpoints } from "../../configs/Apis";
import { useNavigation } from "@react-navigation/native";
import { encodeForm, getErrorMessage } from "../../configs/Helpers";

const Login = ({ route, onLogin }) => {
    const info = [{
        field: 'username',
        label: 'Tên đăng nhập',
        icon: 'account'
    }, {
        field: 'password',
        label: 'Mật khẩu',
        icon: 'eye',
        secureTextEntry: true
    }];

    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(false);
    const [errMsg, setErrMsg] = useState();
    const nav = useNavigation();

    const login = async () => {
        if (!user.username?.trim() || !user.password?.trim()) {
            setErrMsg('Vui lòng nhập tên đăng nhập và mật khẩu!');
            return;
        }

        try {
            setLoading(true);
            setErrMsg();

            const body = encodeForm({
                grant_type: 'password',
                username: user.username.trim(),
                password: user.password.trim(),
                client_id: clientId
            });

            let res = await Apis.post(endpoints['token'], body, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });

            let u = await authApis(res.data.access_token).get(endpoints['currentUser']);

            onLogin({ token: res.data.access_token, user: u.data });

            const next = route.params?.next;
            if (next)
                nav.navigate(next);
            else
                nav.popToTop();
        } catch (ex) {
            console.error(ex);
            setErrMsg(getErrorMessage(ex));
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={[Styles.container, Styles.content]}>
            <Text style={Styles.title}>Đăng nhập tài khoản</Text>

            <HelperText type="error" visible={!!errMsg}>{errMsg}</HelperText>

            {info.map(f => <TextInput value={user[f.field] || ''} onChangeText={t => setUser({ ...user, [f.field]: t })}
                    style={Styles.input} secureTextEntry={f.secureTextEntry} autoCapitalize="none" key={f.field}
                    label={f.label} right={<TextInput.Icon icon={f.icon} />} />)}

            <Button disabled={loading} onPress={login} loading={loading} mode="contained">Đăng nhập</Button>
            <Button onPress={() => nav.navigate('register')}>Chưa có tài khoản? Đăng ký</Button>
        </View>
    );
}

export default Login;
