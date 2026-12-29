from rest_framework import generics, parsers, permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from travel.models import User
from travel.serializers.userSerializers import RegisterSerializer


class UserViewSet(viewsets.ViewSet, generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]
    permission_classes = [permissions.AllowAny]

    @action(methods=['get'], detail=False, url_path='current-user',
            permission_classes=[permissions.IsAuthenticated])
    def current_user(self, request):
        return Response(self.get_serializer(request.user).data)