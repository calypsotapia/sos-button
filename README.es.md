# Botón SOS

**Con una sola pulsación, tu familia recibe una alerta, la ubicación y el audio, que se guarda mientras se graba.**

[Read in English](README.md) · [Cómo configurarlo](guides/setup.es.md) · [Límites](#conoce-los-límites)

Botón SOS es una aplicación web gratuita y bilingüe para un familiar que viaja o vive solo. Se abre desde un ícono en su teléfono, como cualquier otra aplicación. Las grabaciones llegan a tu propio Google Drive, sin suscripciones ni cuentas de ninguna empresa de por medio.

Se creó pensando en las hijas mayores de familias inmigrantes, las que terminan siendo el contacto de emergencia y el soporte técnico de todos.

| El botón | Después de presionarlo |
| --- | --- |
| ![Pantalla oscura con un gran botón rojo SOS](guides/images/button-es.png) | ![Pantalla que muestra la alerta enviada, la ubicación compartida y la grabación guardada](guides/images/alert-es.png) |

> [!WARNING]
> Esto no es un servicio de emergencias y no llama al 911 por sí solo. Es un respaldo para avisar a la familia. Pruébalo en los teléfonos reales antes de que alguien dependa de él.

## Qué hace

- **Te avisa** con un mensaje de Telegram y un correo, enviados desde tu propia cuenta de Google.
- **Comparte un enlace al mapa** en cuanto el teléfono encuentra su ubicación, y de nuevo si la persona se mueve.
- **Graba audio** en archivos de 10 segundos que se guardan uno por uno en tu Google Drive.
- **Espera si no hay señal.** Lo que falta por enviar se queda en el teléfono y sale cuando vuelve la conexión con la página abierta.
- **Funciona en español y en inglés.** El botón y las alertas pueden usar idiomas distintos.
- **Une los archivos para escucharlos.** La página `/listen.html` convierte los archivos de una alerta en una sola grabación con más volumen, sin subir nada.
- **Tiene un modo de prueba** para practicar sin asustar a nadie.

## Cómo funciona

![Diagrama: una pulsación en su teléfono llega a tu programa privado de Google, que solo acepta la clave de tu familia. El programa envía una alerta de Telegram con un enlace al mapa, envía un correo como segunda alerta y guarda el audio y las ubicaciones en tu Google Drive.](guides/images/how-it-works-es.png)

Cada familia usa su propia copia. No hay un servidor compartido, así que nadie más guarda tus grabaciones.

## Configuración

Calcula unos 45 minutos con una computadora y los dos teléfonos. No hace falta saber programar.

**[Sigue la guía de configuración](guides/setup.es.md)**

## Conoce los límites

- La pantalla debe quedar encendida y la página abierta. Bloquear el teléfono, cambiar de aplicación o recibir una llamada puede detener la grabación.
- Un iPhone puede volver a pedir permiso para usar el micrófono al presionar el botón.
- Sin señal, no te llega nada hasta que vuelva la conexión.
- Si el teléfono se destruye, se pierde lo que todavía no se había enviado.
- Google limita el uso gratuito. Alcanza para una familia, no para una organización.
- En algunos lugares, todas las personas deben aceptar que se grabe una conversación privada. Consulta las reglas del lugar.

## Licencia

[MIT](LICENSE). Puedes usarlo, copiarlo y cambiarlo gratis. No tiene garantía.
