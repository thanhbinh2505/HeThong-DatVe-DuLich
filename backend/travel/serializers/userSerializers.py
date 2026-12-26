from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction
from rest_framework import serializers
from travel.models import ProviderProfile, User


class UserSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source='first_name', max_length=150)
    lastName = serializers.CharField(source='last_name', max_length=150)
    role = serializers.CharField(read_only=True)
    providerStatus = serializers.CharField(source='providerProfile.status', read_only=True, default=None)
    businessName = serializers.CharField(source='providerProfile.businessName', read_only=True, default=None)

    class Meta:
        model = User
        fields = ['id', 'username', 'firstName', 'lastName', 'email', 'phone', 'avatar',
                  'role', 'providerStatus', 'businessName']
        read_only_fields = ['id', 'username', 'email']


class RegisterSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source='first_name', max_length=150)
    lastName = serializers.CharField(source='last_name', max_length=150)
    role = serializers.ChoiceField(choices=['customer', 'provider'], write_only=True)
    businessName = serializers.CharField(max_length=150, required=False, write_only=True)
    avatar = serializers.ImageField(required=True)

    class Meta:
        model = User
        fields = ['username', 'password', 'email', 'phone', 'avatar', 'firstName', 'lastName',
                  'role', 'businessName']
        extra_kwargs = {'password': {'write_only': True}, 'email': {'required': True}}

    def validate(self, attrs):
        """Kiểm tra mật khẩu và tên đơn vị khi đăng ký."""
        if attrs['role'] == 'provider' and not attrs.get('businessName'):
            raise serializers.ValidationError({'businessName': 'Hãy nhập tên nhà cung cấp.'})
        try:
            validate_password(attrs['password'], User(username=attrs['username'],
                                                      email=attrs['email']))
        except ValidationError as error:
            raise serializers.ValidationError({'password': error.messages})
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        """Tạo tài khoản và hồ sơ nhà cung cấp nếu đăng ký vai trò này."""
        role = validated_data.pop('role')
        businessName = validated_data.pop('businessName', '')
        user = User.objects.create_user(**validated_data)
        if role == 'provider':
            ProviderProfile.objects.create(user=user, businessName=businessName)
        return user

    def to_representation(self, instance):
        """Trả lại hồ sơ, không trả mật khẩu."""
        return UserSerializer(instance, context=self.context).data