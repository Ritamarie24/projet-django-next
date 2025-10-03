from django.contrib import admin
from django.urls import path, include
from django.shortcuts import redirect
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from account.urls import router  # router de l'app account

urlpatterns = [
    path("admin/", admin.site.urls),

    # JWT Auth
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    # Redirection racine vers /account/
    path("", lambda request: redirect("account/")),

    # Application account
    path("account/", include("account.urls")),

    # API accessible directement depuis /api/... (optionnel)
    path("api/", include(router.urls)),
]
