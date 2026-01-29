from rest_framework import viewsets
from django.shortcuts import render
from .models import Job, Class, Task
from .serializers import JobSerializer, ClassSerializer, TaskSerializer


class JobViewSet(viewsets.ModelViewSet):
    queryset = Job.objects.all()
    serializer_class = JobSerializer


class ClassViewSet(viewsets.ModelViewSet):
    queryset = Class.objects.all()
    serializer_class = ClassSerializer


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer


def frontend_view(request):
    """Serve the frontend HTML file"""
    return render(request, 'index.html')
