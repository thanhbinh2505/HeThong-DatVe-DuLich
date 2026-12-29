import { StyleSheet } from 'react-native';

export const colors = {
    brown: '#6F4E37',
    gray: '#DDE3E8',
    lavender: '#E6E0F0',
    blue: '#D7EAF8',
    blueText: '#315873',
    white: '#FFFFFF',
    text: '#292624',
    muted: '#636363',
    danger: '#A33F35',
};

export default StyleSheet.create({
    container: {flex: 1, backgroundColor: '#F8F8F7'},
    content: {padding: 16, paddingBottom: 36},
    section: {marginBottom: 16},
    row: {flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8},
    title: {fontSize: 22, fontWeight: '700', color: colors.brown, marginBottom: 8},
    body: {fontSize: 15, color: colors.text, lineHeight: 22, marginBottom: 5},
    input: {marginBottom: 10, backgroundColor: colors.white},
    thumb: {width: 80, height: 80, borderRadius: 6, backgroundColor: colors.gray},
    error: {color: colors.danger, fontSize: 14, marginVertical: 8},
});
