from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.template.response import TemplateResponse
from django.urls import path
from travel.models import User, ProviderProfile, Category, Location, Service, ServiceImage, ServiceSchedule, Booking, Review
# from travel.serializers.bookingSerializers import StatisticsFilterSerializer
# from travel.statistics import getStatistics


class TravelAdminSite(admin.AdminSite):
    site_header = 'Quản trị Du lịch'
    site_title = 'Du lịch'

    def get_urls(self):
        """Bổ sung trang thống kê được bảo vệ bởi quyền quản trị."""
        return [path('stats/', self.admin_view(self.statsView), name='stats')] + super().get_urls()

    def statsView(self, request):
        #Thống kê toàn bộ hệ thống
        serializer = StatisticsFilterSerializer(data={key: value for key, value in request.GET.items() if value})
        report = None
        if serializer.is_valid():
            report = getStatistics(Service.objects.all(), serializer.validated_data)
            report['activeServiceCount'] = Service.objects.filter(
                active=True, provider__status=ProviderProfile.Status.APPROVED,
                provider__user__is_active=True).count()
        context = {**self.each_context(request), 'title': 'Thống kê toàn hệ thống',
                   'report': report, 'errors': serializer.errors,
                   'year': request.GET.get('year', serializer.validated_data.get('year', '')),
                   'month': request.GET.get('month', ''), 'quarter': request.GET.get('quarter', '')}
        return TemplateResponse(request, 'admin/stats.html', context)


class TravelUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (('Thông tin liên lạc', {'fields': ('phone', 'avatar')}),)
    add_fieldsets = UserAdmin.add_fieldsets + (('Thông tin cá nhân', {
        'fields': ('first_name', 'last_name', 'email', 'phone', 'avatar')}),)
    list_display = ['username', 'email', 'first_name', 'last_name', 'is_staff', 'is_active']


class ProviderAdmin(admin.ModelAdmin):
    list_display = ['businessName', 'user', 'status']
    list_filter = ['status']
    search_fields = ['businessName', 'user__username']
    readonly_fields = ['user', 'businessName']

    def has_add_permission(self, request):
        #Hồ sơ tài khoản nhà cung cấp
        return False

    def has_delete_permission(self, request, obj=None):
        #Không xóa hồ sơ
        return False


class ReadOnlyAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        #Dữ liệu chỉ được tạo qua API
        return False

    def has_change_permission(self, request, obj=None):
        #Xem dữ liệu, không sửa dữ liệu
        return False

    def has_delete_permission(self, request, obj=None):
        #Không xóa lịch sử dữ liệu
        return False


class ServiceAdmin(ReadOnlyAdmin):
    list_display = ['name', 'category', 'location', 'provider', 'active']
    search_fields = ['name']
    list_filter = ['active', 'category']


class BookingAdmin(ReadOnlyAdmin):
    list_display = ['id', 'customer', 'schedule', 'quantity', 'status', 'bookedAt']
    list_filter = ['status']


class ScheduleAdmin(ReadOnlyAdmin):
    list_display = ['service', 'startAt', 'endAt', 'unitPrice', 'capacity']


adminSite = TravelAdminSite(name='travelAdmin')
adminSite.register(User, TravelUserAdmin)
adminSite.register(ProviderProfile, ProviderAdmin)
adminSite.register(Category)
adminSite.register(Location)
adminSite.register(Service, ServiceAdmin)
adminSite.register(ServiceImage, ReadOnlyAdmin)
adminSite.register(ServiceSchedule, ScheduleAdmin)
adminSite.register(Booking, BookingAdmin)
adminSite.register(Review, ReadOnlyAdmin)
