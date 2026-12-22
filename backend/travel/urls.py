from django.urls import include, path
from rest_framework.routers import DefaultRouter
# from travel.views import userViews, serviceViews, bookingViews

router = DefaultRouter()
# router.register('users', userViews.UserViewSet, basename='users')
# router.register('categories', serviceViews.CategoryViewSet, basename='categories')
# router.register('locations', serviceViews.LocationViewSet, basename='locations')
# router.register('services', serviceViews.ServiceViewSet, basename='services')
# router.register('provider-services', serviceViews.ProviderServiceViewSet, basename='provider-services')
# router.register('provider-schedules', serviceViews.ProviderScheduleViewSet, basename='provider-schedules')
# router.register('provider-images', serviceViews.ProviderImageViewSet, basename='provider-images')
# router.register('bookings', bookingViews.BookingViewSet, basename='bookings')
# router.register('provider-bookings', bookingViews.ProviderBookingViewSet, basename='provider-bookings')
# router.register('reviews', bookingViews.ReviewViewSet, basename='reviews')
# router.register('provider-statistics', bookingViews.ProviderStatisticsViewSet, basename='provider-statistics')
urlpatterns = [path('', include(router.urls))]
