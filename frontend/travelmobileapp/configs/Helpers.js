export const getErrorMessage = error => {
    const data = error.response?.data;
    if (typeof data === 'string') return data;
    if (data?.detail) return String(data.detail);
    if (data && typeof data === 'object') {
        return Object.keys(data).map(key => `${key}: ${String(data[key])}`).join('\n');
    }
    return 'Không kết nối được máy chủ. Kiểm tra kết nối và địa chỉ API.';
};

export const appendImage = (form, field, asset) => {
    form.append(field, {
        uri: asset.uri,
        name: asset.fileName || 'image.jpg',
        type: asset.mimeType || 'image/jpeg',
    });
};

export const encodeForm = values => Object.keys(values)
    .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(values[key])).join('&');