from django.urls import include, path
from rest_framework.routers import DefaultRouter
from travel.views import userViews

router = DefaultRouter()
router.register('users', userViews.UserViewSet, basename='users')

urlpatterns = [path('', include(router.urls))]