from django.contrib import admin
from .models import Job, Class, Task


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'desc')
    search_fields = ('title', 'desc')


@admin.register(Class)
class ClassAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'content')
    search_fields = ('name', 'content')


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'desc')
    search_fields = ('name', 'desc')
