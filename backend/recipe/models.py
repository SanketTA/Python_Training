from django.db import models

# Create your models here.
class Recipe(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    ingredients = models.TextField()
    cooking_time = models.IntegerField(default=0)
    servings = models.IntegerField(default=1)

    def __str__(self):
        return self.title
