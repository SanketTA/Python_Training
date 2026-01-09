from rest_framework import serializers
from .models import Recipe

class RecipeSerializer(serializers.ModelSerializer):
    title = serializers.CharField(max_length=200)
    description = serializers.CharField(allow_blank=True)
    ingredients = serializers.CharField()
    cooking_time = serializers.IntegerField(default=0)
    servings = serializers.IntegerField(default=1)

    class Meta:
        model = Recipe
        fields = '__all__'
