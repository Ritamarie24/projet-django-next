from django import forms
from .models import Product, Client

class ProductForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = ['name', 'description', 'price', 'quantity', 'image']

class ClientForm(forms.ModelForm):
    class Meta:
        model = Client
        fields = ['phone', 'address', 'avatar']
