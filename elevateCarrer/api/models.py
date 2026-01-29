from django.db import models


class Job(models.Model):
    title = models.CharField(max_length=200)
    desc = models.TextField()

    def __str__(self):
        return self.title


class Class(models.Model):
    name = models.CharField(max_length=200)
    content = models.TextField()

    def __str__(self):
        return self.name


class Task(models.Model):
    name = models.CharField(max_length=200)
    desc = models.TextField()

    def __str__(self):
        return self.name