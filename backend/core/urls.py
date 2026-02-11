from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from cursos.views import CursoViewSet

# Configuração do Router para a API
router = routers.DefaultRouter()
router.register(r'cursos', CursoViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),  # O ERRO ESTAVA AQUI: deve ser admin.site.urls
    path('api/', include(router.urls)),
]