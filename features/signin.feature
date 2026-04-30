# language: es
Característica: Sign In - Autenticación de usuarios

  Como usuario registrado
  Quiero autenticarme en la aplicación
  Para acceder a funcionalidades protegidas

  Antecedentes:
    Dado que la aplicación está en la página de login
    Y el usuario "john.doe" existe en la base de datos
    Y la contraseña del usuario "john.doe" es "SecurePass@123"

  @p0
  Escenario: Login exitoso con usuario y contraseña válidos
    Dado que ingreso el usuario "john.doe"
    Y ingreso la contraseña "SecurePass@123"
    Cuando hago clic en el botón "Sign In"
    Entonces debería ser redirigido a la página de inicio
    Y debería ver el nombre del usuario en el perfil
    Y la sesión debería estar activa en la base de datos
