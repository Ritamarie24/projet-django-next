from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.decorators import login_required
from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Product, Client, Order
from .serializers import ProductSerializer, ClientSerializer, OrderSerializer, UserSerializer
from django.contrib.auth.models import User

# ======================
# VUES CLASSIQUES
# ======================

def home(request):
    return render(request, "account/home.html")

@login_required
def dashboard(request):
    return render(request, "account/dashboard.html")

def register(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("login")
    else:
        form = UserCreationForm()
    return render(request, "account/register.html", {"form": form})

def user_login(request):
    if request.method == "POST":
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect("dashboard")
    else:
        form = AuthenticationForm()
    return render(request, "account/login.html", {"form": form})

def user_logout(request):
    logout(request)
    return redirect("home")

# ======================
# PRODUITS
# ======================

@login_required
def product_list(request):
    products = Product.objects.all()
    return render(request, "account/product_list.html", {"products": products})

@login_required
def product_add(request):
    from .forms import ProductForm  # Assure-toi d'avoir un form ProductForm
    if request.method == "POST":
        form = ProductForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect("product_list")
    else:
        form = ProductForm()
    return render(request, "account/product_add.html", {"form": form})

@login_required
def product_edit(request, pk):
    from .forms import ProductForm
    product = get_object_or_404(Product, pk=pk)
    if request.method == "POST":
        form = ProductForm(request.POST, request.FILES, instance=product)
        if form.is_valid():
            form.save()
            return redirect("product_list")
    else:
        form = ProductForm(instance=product)
    return render(request, "account/product_edit.html", {"form": form})

@login_required
def product_delete(request, pk):
    product = get_object_or_404(Product, pk=pk)
    product.delete()
    return redirect("product_list")

# ======================
# CLIENTS
# ======================

@login_required
def client_list(request):
    clients = Client.objects.all()
    return render(request, "account/client_list.html", {"clients": clients})

@login_required
def client_add(request):
    from .forms import ClientForm  # Assure-toi d'avoir un form ClientForm
    if request.method == "POST":
        form = ClientForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("client_list")
    else:
        form = ClientForm()
    return render(request, "account/client_add.html", {"form": form})

# ======================
# API REST
# ======================

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def profile(request):
    user = request.user
    return Response({
        "id": user.id,
        "username": user.username,
        "email": user.email,
    })
