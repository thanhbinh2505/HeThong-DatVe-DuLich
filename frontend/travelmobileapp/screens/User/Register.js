import { ScrollView, Text, TouchableOpacity, Image, Alert } from "react-native";
import Styles from "../../styles/Styles";
import { Button, HelperText, TextInput } from "react-native-paper";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import Apis, { endpoints } from "../../configs/Apis";
import { useNavigation } from "@react-navigation/native";
import OptionList from "../../components/OptionList";
import { getErrorMessage } from "../../configs/Helpers";

const Register = () => {
    const info = [{
        field: 'lastName',
        label: 'Họ và tên lót',
        icon: 'text'
    }, {
        field: 'firstName',
        label: 'Tên',
        icon: 'text'
    }, {
        field: 'username',
        label: 'Tên đăng nhập',
        icon: 'account'
    }, {
        field: 'email',
        label: 'Email',
        icon: 'email',
        keyboardType: 'email-address'
    }, {
        field: 'phone',
        label: 'Số điện thoại',
        icon: 'phone',
        keyboardType: 'phone-pad'
    }, {
        field: 'password',
        label: 'Mật khẩu',
        icon: 'eye',
        secureTextEntry: true
    }, {
        field: 'confirm',
        label: 'Xác nhận mật khẩu',
        icon: 'eye',
        secureTextEntry: true
    }];

    const roles = [{ id: 'customer', name: 'Khách hàng' }, { id: 'provider', name: 'Nhà cung cấp' }];

    const [user, setUser] = useState({ role: 'customer' });
    const [loading, setLoading] = useState(false);
    const [errMsg, setErrMsg] = useState();
    const nav = useNavigation();

    const change = (field, value) => setUser(current => ({ ...current, [field]: value }));

    const pickImage = async () => {
        let { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert("Bạn cần cho phép truy cập thư viện ảnh!");
        } else {
            const result = await ImagePicker.launchImageLibraryAsync();
            if (!result.canceled)
                change('avatar', result.assets[0]);
        }
    }

    const validate = () => {
        if (info.some(f => !user[f.field]?.trim()) || !user.avatar) {
            setErrMsg('Hãy nhập đủ thông tin và chọn ảnh đại diện!');
            return false;
        }

        if (user.password !== user.confirm) {
            setErrMsg('Mật khẩu KHÔNG khớp!');
            return false;
        }

        if (user.role === 'provider' && !user.businessName?.trim()) {
            setErrMsg('Hãy nhập tên nhà cung cấp!');
            return false;
        }

        setErrMsg();
        return true;
    }

    const register = async () => {
        if (validate()) {
            let form = new FormData();
            for (let key in user) {
                if (key === 'confirm' || (key === 'businessName' && user.role !== 'provider'))
                    continue;

                if (key === 'avatar') {
                    form.append('avatar', {
                        uri: user.avatar.uri,
                        name: user.avatar.fileName || 'avatar.jpg',
                        type: user.avatar.mimeType || 'image/jpeg'
                    });
                } else
                    form.append(key, user[key]);
            }

            try {
                setLoading(true);
                await Apis.post(endpoints['register'], form, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });

                Alert.alert('Đăng ký thành công', 'Tài khoản đã được tạo.');
                nav.replace('login');
            } catch (ex) {
                console.error(ex);
                setErrMsg(getErrorMessage(ex));
            } finally {
                setLoading(false);
            }
        }
    }

    return (
        <ScrollView style={Styles.container} contentContainerStyle={Styles.content}>
            <Text style={Styles.title}>Tạo tài khoản</Text>

            <OptionList items={roles} value={user.role} onSelect={value => change('role', value)} />
            {user.role === 'provider' &&
                <Text style={Styles.body}>Tài khoản cần được quản trị viên duyệt trước khi đăng dịch vụ.</Text>}

            {info.map(f => <TextInput value={user[f.field] || ''} onChangeText={t => change(f.field, t)}
                    style={Styles.input} secureTextEntry={f.secureTextEntry} keyboardType={f.keyboardType}
                    autoCapitalize="none" key={f.field} label={f.label} right={<TextInput.Icon icon={f.icon} />} />)}

            {user.role === 'provider' &&
                <TextInput value={user.businessName || ''} onChangeText={t => change('businessName', t)}
                    style={Styles.input} label="Tên nhà cung cấp" right={<TextInput.Icon icon="store" />} />}

            <TouchableOpacity style={Styles.section} onPress={pickImage}>
                <Text style={Styles.body}>Chọn ảnh đại diện...</Text>
            </TouchableOpacity>

            {user.avatar && <Image source={{ uri: user.avatar.uri }} style={[Styles.thumb, Styles.section]} />}

            <HelperText type="error" visible={!!errMsg}>{errMsg}</HelperText>

            <Button disabled={loading} onPress={register} loading={loading} mode="contained">Đăng ký</Button>
        </ScrollView>
    );
}

export default Register;