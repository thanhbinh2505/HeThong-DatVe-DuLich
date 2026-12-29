import { useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';
import { Button } from 'react-native-paper';
import Apis, {endpoints} from '../../configs/Apis';
import {appendImage, getErrorMessage} from '../../configs/Helpers';
import Styles from '../../styles/Styles';
import FormField from '../../components/FormField';
import OptionList from '../../components/OptionList';
import ImagePickerButton from '../../components/ImagePickerButton';

const fields = [
    {key: 'lastName', label: 'Họ và tên lót'}, {key: 'firstName', label: 'Tên'},
    {key: 'username', label: 'Tên đăng nhập'}, {key: 'email', label: 'Email', keyboardType: 'email-address'},
    {key: 'phone', label: 'Số điện thoại', keyboardType: 'phone-pad'},
    {key: 'password', label: 'Mật khẩu', secure: true}, {key: 'confirm', label: 'Xác nhận mật khẩu', secure: true},
];

const Register = ({navigation}) => {
    const [user, setUser] = useState({role: 'customer'});
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const changeField = (key, value) => setUser(current => ({...current, [key]: value}));

    const validateRegister = () => {
        if (fields.some(field => !user[field.key]?.trim()) || !image) return 'Hãy nhập đủ thông tin và chọn ảnh đại diện.';
        if (user.password !== user.confirm) return 'Mật khẩu xác nhận không khớp.';
        if (user.role === 'provider' && !user.businessName?.trim()) return 'Hãy nhập tên nhà cung cấp.';
        return '';
    };

    const buildRegisterForm = () => {
        const form = new FormData();
        Object.keys(user).forEach(key => {
            if (key !== 'confirm' && (key !== 'businessName' || user.role === 'provider')) {
                form.append(key, user[key]);
            }
        });
        appendImage(form, 'avatar', image);
        return form;
    };

    const register = async () => {
        const validation = validateRegister();
        if (validation) return setError(validation);
        setLoading(true);
        setError('');
        try {
            await Apis.post(endpoints.register, buildRegisterForm(), {headers: {'Content-Type': 'multipart/form-data'}});
            Alert.alert('Đăng ký thành công', 'Tài khoản đã được tạo.');
            navigation.goBack();
        } catch (ex) {setError(getErrorMessage(ex));}
        finally {setLoading(false);}
    };

    return <ScrollView style={Styles.container} contentContainerStyle={Styles.content}>
        <Text style={Styles.title}>Tạo tài khoản</Text>
        <OptionList items={[{id: 'customer', name: 'Khách hàng'}, {id: 'provider', name: 'Nhà cung cấp'}]}
            value={user.role} onSelect={value => changeField('role', value)}/>
        {user.role === 'provider' && <Text style={Styles.body}>Tài khoản cần được quản trị viên duyệt trước khi đăng dịch vụ.</Text>}
        {fields.map(field => <FormField key={field.key} label={field.label} value={user[field.key]} secureTextEntry={field.secure}
            keyboardType={field.keyboardType} onChangeText={value => changeField(field.key, value)}/>)}
        {user.role === 'provider' && <FormField label="Tên nhà cung cấp" value={user.businessName} onChangeText={value => changeField('businessName', value)}/>}
        <ImagePickerButton image={image} onSelect={setImage} onError={setError} label="Chọn ảnh đại diện"/>
        {error ? <Text style={Styles.error}>{error}</Text> : null}
        <Button mode="contained" loading={loading} disabled={loading} onPress={register}>Đăng ký</Button>
    </ScrollView>;
};

export default Register;
