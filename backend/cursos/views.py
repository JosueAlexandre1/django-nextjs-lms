from rest_framework import viewsets
from .models import Curso
from .serializers import CursoSerializer

class CursoViewSet(viewsets.ModelViewSet):
    """
    API endpoint que permite visualizar ou editar cursos.
    """
    queryset = Curso.objects.all().order_by('-data_criacao')
    serializer_class = CursoSerializer