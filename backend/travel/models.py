
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db import models


class User(AbstractUser):
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    avatar = models.ImageField(upload_to='avatars/%Y/%m/', blank=True)

    @property
    def role(self):
        #Xác định role
        if self.is_staff:
            return 'admin'
        if hasattr(self, 'providerProfile'):
            return 'provider'
        return 'customer'


class ProviderProfile(models.Model):
    class Status(models.TextChoices):
        PENDING = 'pending', 'Chờ duyệt'
        APPROVED = 'approved', 'Đã duyệt'
        REJECTED = 'rejected', 'Từ chối'

    user = models.OneToOneField(User, on_delete=models.PROTECT, related_name='providerProfile')
    businessName = models.CharField(max_length=150)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)

    def __str__(self):
        #Tên nhà cung cấp dịch vụ
        return self.businessName


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        #Tên sản phẩm dịch vụ
        return self.name


class Location(models.Model):
    name = models.CharField(max_length=150, unique=True)

    def __str__(self):
        #Tên địa điểm
        return self.name


class Service(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name='services')
    location = models.ForeignKey(Location, on_delete=models.PROTECT, related_name='services')
    provider = models.ForeignKey(ProviderProfile, on_delete=models.PROTECT, related_name='services')
    active = models.BooleanField(default=True)

    def __str__(self):
        #Tên dịch vụ
        return self.name


class ServiceImage(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='services/%Y/%m/')


class ServiceSchedule(models.Model):
    service = models.ForeignKey(Service, on_delete=models.PROTECT, related_name='schedules')
    startAt = models.DateTimeField()
    endAt = models.DateTimeField()
    unitPrice = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    capacity = models.PositiveIntegerField(validators=[MinValueValidator(1)])

    class Meta:
        unique_together = ('service', 'startAt', 'endAt')
        ordering = ['startAt', 'id']

    def __str__(self):
        #Lịch
        return f'{self.service} - {self.startAt:%d/%m/%Y %H:%M}'


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = 'pending', 'Chờ xác nhận'
        CONFIRMED = 'confirmed', 'Đã xác nhận'
        COMPLETED = 'completed', 'Hoàn thành'
        CANCELLED = 'cancelled', 'Đã hủy'

    customer = models.ForeignKey(User, on_delete=models.PROTECT, related_name='bookings')
    schedule = models.ForeignKey(ServiceSchedule, on_delete=models.PROTECT, related_name='bookings')
    quantity = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    # Đơn giá tại lúc đặt là dữ kiện giao dịch, khác với giá niêm yết hiện tại.
    unitPrice = models.DecimalField(max_digits=12, decimal_places=2)
    bookedAt = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)

    class Meta:
        ordering = ['-bookedAt', '-id']


class Review(models.Model):
    # Khách hàng và dịch vụ suy ra từ booking, không lưu thêm FK trùng lặp.
    booking = models.OneToOneField(Booking, on_delete=models.PROTECT, related_name='review')
    rating = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    comment = models.TextField(max_length=1000)
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt', '-id']

