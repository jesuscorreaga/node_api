# Estructura profesional de una API en node.js 

NODE API
  |-src **Aquí va todo el código real del proyecto**
    |-config **Congifuraciones globales**
    |-controllers **Controla las peticiones HTTPS**
    |-middleware **Intermediario de seguridad y validación**
    |-models **Representa las tablas de la base de datos**
    |-routes **Define las URLs de las api**
    |-services **Lógica del negocio**
    |-utils **Funciones reutilizables**
    |-app.js **Configuración de la aplicación**
    |-server.js **Punto de arranque**
  |-.env **Variables de entorno**


# proyecto en visual
  ´´ npm install dotenv sequelize mysql2 pg pg-hstore´´
# mongodb
  user = iocorreatest_db_user
  ip = 179.1.219.230
  pass = gMVZcmYz1ZsS2YFo
mongosh "mongodb+srv://cluster0.icvdrxb.mongodb.net/" --apiVersion 1 --username iocorreatest_db_user --password gMVZcmYz1ZsS2YFo
