import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Chip, Searchbar } from 'react-native-paper';
import Styles from '../../styles/Styles';

const categories = ['Tất cả', 'Tour', 'Khách sạn', 'Vé di chuyển'];

// Dữ liệu mẫu để xem giao diện, sau này thay bằng dữ liệu từ API
const services = [
    { id: 1, name: 'Tour Đà Nẵng - Hội An', category: 'Tour', location: 'Đà Nẵng', price: '2.500.000 ₫' },
    { id: 2, name: 'Khách sạn Biển Xanh', category: 'Khách sạn', location: 'Nha Trang', price: '800.000 ₫' },
    { id: 3, name: 'Xe giường nằm TP.HCM - Đà Lạt', category: 'Vé di chuyển', location: 'Đà Lạt', price: '300.000 ₫' },
];

const soon = () => Alert.alert('Thông báo', 'Chức năng đang được phát triển.');

const Home = ({ navigation, session, onLogout }) => {
    const [q, setQ] = useState('');
    const [category, setCategory] = useState('Tất cả');

    const results = services.filter(s => (category === 'Tất cả' || s.category === category)
        && s.name.toLowerCase().includes(q.trim().toLowerCase()));

    return <ScrollView style={Styles.container} contentContainerStyle={Styles.content}>
        <View style={local.row}>
            {session ? <>
                <Text>Xin chào, {session.user.username}!</Text>
                <Button mode="outlined" icon="logout" onPress={onLogout}>Đăng xuất</Button>
            </> : <>
                <Button mode="outlined" onPress={() => navigation.navigate('login')}>Đăng nhập</Button>
                <Button onPress={() => navigation.navigate('register')}>Đăng ký</Button>
            </>}
        </View>

        <Text style={Styles.title}>Tìm dịch vụ</Text>
        <Searchbar placeholder="Tên tour, khách sạn, vé..." value={q} onChangeText={setQ} style={local.gap} />

        <View style={local.row}>
            {categories.map(c => <Chip key={c} selected={category === c} onPress={() => setCategory(c)}>{c}</Chip>)}
        </View>

        <Button mode="outlined" onPress={soon} style={local.gap}>Bộ lọc và sắp xếp</Button>

        <Text style={local.gap}>{results.length} dịch vụ</Text>
        {!results.length && <Text style={local.gap}>Không tìm thấy dịch vụ.</Text>}

        {results.map(s => <View key={s.id} style={local.card}>
            <Text style={local.name}>{s.name}</Text>
            <Text>{s.category} · {s.location}</Text>
            <Text style={local.price}>{s.price}</Text>
            <View style={local.row}>
                <Button mode="contained" onPress={soon}>Xem chi tiết</Button>
                <Button mode="outlined" onPress={soon}>So sánh</Button>
            </View>
        </View>)}
    </ScrollView>;
};

const local = StyleSheet.create({
    row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 12 },
    gap: { marginBottom: 12 },
    card: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE3E8', borderRadius: 8, padding: 14, marginBottom: 12 },
    name: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
    price: { fontSize: 18, fontWeight: '700', color: '#6F4E37', marginVertical: 8 },
});

export default Home;