import { TextInput } from 'react-native-paper';
import Styles from '../styles/styles';

const FormField = ({label, value, onChangeText, secureTextEntry, keyboardType, multiline, autoCapitalize = 'none'}) => (
    <TextInput mode="outlined" label={label} value={value || ''} onChangeText={onChangeText}
        secureTextEntry={secureTextEntry} keyboardType={keyboardType} multiline={multiline}
        autoCapitalize={autoCapitalize} style={Styles.input} />
);

export default FormField;
