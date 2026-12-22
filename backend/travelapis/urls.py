from django.conf import settings
from django.conf.urls.static import static
from django.urls import path, include
from drf_yasg import openapi
from drf_yasg.views import get_schema_view
from rest_framework.permissions import AllowAny
from travel.admin import adminSite

schemaView = get_schema_view(
    openapi.Info(title='Travel API', default_version='v1', description='Hệ thống đặt vé du lịch'),
    public=True, permission_classes=[AllowAny],
)
urlpatterns = [
    path('', include('travel.urls')),
    path('admin/', adminSite.urls),
    path('o/', include('oauth2_provider.urls', namespace='oauth2_provider')),
    path('swagger/', schemaView.with_ui('swagger', cache_timeout=0), name='swagger'),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
