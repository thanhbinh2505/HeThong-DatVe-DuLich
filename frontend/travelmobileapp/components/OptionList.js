import { View } from 'react-native';
import { Chip } from 'react-native-paper';
import Styles, {colors} from '../styles/Styles';

const OptionList = ({items, value, onSelect}) => (
    <View style={[Styles.row, {marginBottom: 10}]}>
        {items.map(item => <Chip key={String(item.id)} selected={value === item.id}
            onPress={() => onSelect(item.id)}
            style={{backgroundColor: value === item.id ? colors.lavender : colors.gray}}>
            {item.name}
        </Chip>)}
    </View>
);

export default OptionList;
