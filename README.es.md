# Botón SOS

**Con solo presionar un botón, tu familia recibe una alerta, la ubicación y el audio, que se va guardando mientras graba.**

[Read in English](README.md) · [Cómo configurarlo](guides/setup.es.md) · [Límites](#conoce-los-límites)

Botón SOS es una app web gratuita y bilingüe para un familiar que viaja o vive solo. Se abre desde un ícono en su celular, como cualquier otra app. Las grabaciones llegan a tu propio Google Drive. No hay que pagar suscripción ni abrir cuenta con otra empresa para guardarlas.

Se creó pensando en las hijas mayores de familias inmigrantes, las que terminan siendo el contacto de emergencia y el soporte técnico de toda la familia.

| El botón | Después de presionarlo |
| --- | --- |
| ![Pantalla oscura con un gran botón rojo SOS](guides/images/button-es.png) | ![Pantalla que muestra la alerta enviada, la ubicación compartida y la grabación guardada](guides/images/alert-es.png) |

> [!WARNING]
> Esto no es un servicio de emergencias y no llama al 911 por sí solo. Es un respaldo para avisarle a la familia. Pruébalo en los celulares que van a usar antes de confiarte.

## Qué hace

- **Te avisa** con un mensaje de Telegram y un correo, enviados desde tu propia cuenta de Google.
- **Comparte un enlace al mapa** en cuanto el celular encuentra su ubicación, y otra vez si la persona se mueve.
- **Graba audio** en archivos de 10 segundos que se guardan uno por uno en tu Google Drive.
- **Espera si no hay señal.** Lo que falta por enviar se queda en el celular y se manda cuando regresa la señal, con la página abierta.
- **Funciona en español y en inglés.** El botón y las alertas pueden estar en idiomas distintos.
- **Une los archivos para escucharlos.** La página `/listen.html` convierte los archivos de una alerta en una sola grabación con más volumen, sin subir nada a internet.
- **Tiene un modo de prueba** para practicar sin asustar a nadie.

## Cómo funciona

![Diagrama: al presionar el botón en su celular, el aviso llega a tu programa privado de Google, que solo acepta la clave de tu familia. El programa envía una alerta de Telegram con un enlace al mapa, envía un correo como segunda alerta y guarda el audio y las ubicaciones en tu Google Drive.](guides/images/how-it-works-es.png)

Cada familia usa su propia copia. No hay un servidor compartido, así que nadie más guarda tus grabaciones.

## Configuración

Calcula unos 45 minutos, con una computadora y los dos celulares a la mano. No necesitas saber programar.

**[Sigue la guía de configuración](guides/setup.es.md)**

## Conoce los límites

- La pantalla tiene que quedarse prendida y la página abierta. Si se bloquea el celular, cambia de app o entra una llamada, la grabación se puede detener.
- El iPhone puede volver a pedir permiso para usar el micrófono al presionar el botón. La guía explica cómo evitarlo.
- Si no hay señal, no te llega nada hasta que regrese.
- Si el celular se destruye, se pierde lo que todavía no se había mandado.
- Google limita el uso gratuito. Alcanza para una familia, no para una organización.
- En algunos lugares, todas las personas deben aceptar que se grabe una conversación privada. Revisa las reglas del lugar.

## Licencia

[MIT](LICENSE). Puedes usarlo, copiarlo y cambiarlo gratis. No tiene garantía.
