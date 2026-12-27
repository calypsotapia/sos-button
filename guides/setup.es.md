# Guía de configuración

[In English](setup.md)

Necesitas una computadora, los dos celulares, una cuenta **personal** de Google (las del trabajo o la escuela suelen bloquear el paso 1) y una cuenta gratuita de GitHub. Calcula unos 45 minutos. Los nombres de los botones pueden variar según el idioma de tu cuenta.

## 1. Crea tu receptor

Esta parte guarda las grabaciones en tu Google Drive.

1. Entra a [script.google.com](https://script.google.com) y elige **Proyecto nuevo**.
2. Borra lo que aparece. Pega todo el contenido de [`receiver/Code.gs`](../receiver/Code.gs) y guarda.
3. En la barra de arriba, elige la función **setup** y presiona **Ejecutar**.
4. Acepta los permisos. Google te va a avisar que la app no está verificada. Es normal, porque es tu propio programa privado. Elige **Configuración avanzada** y continúa.
5. El registro muestra una clave (**KEY**). Guárdala en un lugar seguro, como si fuera una contraseña.

## 2. Conecta Telegram y publica el receptor

1. Instala la app gratuita **Telegram** en tu celular y permite las notificaciones.
2. En Telegram, busca **@BotFather** (el que tiene la palomita azul). Envía `/newbot`, elige un nombre y luego un usuario que termine en `bot`.
3. BotFather te contesta con un token. No lo compartas con nadie. Luego abre tu nuevo bot, presiona **Iniciar** y mándale "hola".
4. En Apps Script, abre **Configuración del proyecto** (el engrane) y busca **Propiedades de la secuencia de comandos**. Agrega una que se llame `TELEGRAM_TOKEN`, pega el token como valor y guarda.
5. Regresa al código y ejecuta **setup** otra vez. El registro debe decir **TELEGRAM: working** y te llegará un mensaje.
6. Elige **Implementar**, **Nueva implementación** y el tipo **Aplicación web**. En *Ejecutar como* elige **Yo**, y en *Quién tiene acceso* elige **Cualquier persona**. Implementa y copia la URL que termina en `/exec`.

"Cualquier persona" permite que el celular mande los avisos sin iniciar sesión. El programa rechaza todo lo que no traiga tu clave y nunca muestra tus archivos.

## 3. Publica el botón

1. En la página de este proyecto en GitHub, elige **Use this template** y luego **Create a new repository**. Tiene que ser público. Si no ves ese botón, elige **Fork**.
2. En tu copia, abre **Settings** y luego **Pages**. En *Build and deployment*, elige **Deploy from a branch**, la rama **main** y la carpeta **/docs**. Guarda.
3. Después de unos minutos, vuelve a cargar esa página para ver tu dirección.
4. Abre la dirección. Llena la URL, la clave y el nombre, deja vacío el canal de ntfy y presiona **Probar y crear el enlace**. Te va a llegar una alerta de prueba al celular.

Tu clave nunca se guarda en GitHub. Solo está en el enlace, así que compártelo solo con la persona que va a traer el botón.

## 4. Prepara su celular

1. Mándale el enlace completo. Ábrelo en **Safari** si es iPhone o en **Chrome** si es Android.
2. **iPhone:** abre el menú de la página junto a la dirección, entra a **Configuración del sitio web** y pon **Micrófono** y **Ubicación** en **Permitir**. Luego **Compartir**, **Agregar a Inicio**, y apaga **Abrir como app web**. Si la dejas prendida, el iPhone pide permiso para el micrófono cada vez. **Android:** usa el menú y elige **Agregar a la pantalla principal**.
3. Ábrelo desde el ícono nuevo. Presiona **Hacer una prueba** y permite la ubicación y el micrófono.
4. Ciérralo por completo, vuélvelo a abrir y repite la prueba. Si vuelve a pedir permiso, asegúrate de que la persona sepa tocar **Permitir**.

### Si su iPhone usa Edge o Chrome como navegador predeterminado

El ícono anterior se abriría en ese navegador, que pide permiso para el micrófono cada vez. Mejor crea el ícono con la app Atajos de Apple. Su navegador predeterminado no cambia.

1. Abre el enlace una vez en Safari y pon **Micrófono** y **Ubicación** en **Permitir**, como arriba.
2. En **Atajos**, toca **+** y agrega **Abrir URL**. Pega el enlace completo y cambia `https://` al principio por `x-safari-https://`.
3. Ponle el nombre **SOS** y elige **Agregar a Inicio**. Si pide permiso para abrir Safari, elige **Permitir siempre**.

Repite la prueba después de cada actualización del iPhone, porque Apple podría cambiar esto.

## Enséñale cuándo presionarlo

- **Más vale antes que después.** Que lo presione en cuanto sienta que algo anda raro. Si todo sale bien, luego lo detiene.
- **Si la policía para su carro,** que lo presione antes de que alguien se acerque, que suelte el celular y que deje las dos manos a la vista. Cuando el oficial ya esté ahí, que no agarre el celular. La [ACLU del Norte de California](https://www.aclunc.org/sites/default/files/KYR%20-%20Black%20Brown%20Police%20Aug%2017%202020%20ENGLISH.pdf) da el mismo consejo sobre grabar.
- **Si está en peligro, que llame primero al 911** si puede.

## Para escuchar una grabación

Descarga de Drive la carpeta de la alerta y descomprímela. Abre la dirección de tu botón con `/listen.html` al final y elige todos los archivos de audio. Se escuchan como una sola grabación con más volumen. No se sube nada a internet.

## 5. Pruébalo antes de confiarte

- [ ] La alerta suena en tu celular, también con la configuración que usas de noche
- [ ] El enlace al mapa muestra el lugar correcto
- [ ] Las grabaciones aparecen en Drive, en **SOS recordings**, y se escuchan en tu celular
- [ ] Funciona con los datos del celular y el Wi-Fi apagado
- [ ] Después de un minuto en modo avión, las grabaciones llegan cuando regresa la señal
- [ ] La persona puede usarlo sin ayuda

Repite la prueba si cambia de celular o después de una actualización importante.

## Más de una persona

- **Otro botón:** abre la dirección de tu botón sin nada después y llena el formulario otra vez con la misma URL y clave, pero con otro nombre. Cada persona recibe su propio enlace y su nombre aparece en las alertas.
- **Avisarle a alguien más:** en Apps Script, abre **Configuración del proyecto**, luego **Propiedades de la secuencia de comandos**, y escribe las dos direcciones en `EMAIL` separadas por una coma. Esa persona va a recibir los correos de todos los botones. Telegram solo te avisa a ti. Para que escuche las grabaciones, compártele la carpeta **SOS recordings** en Drive.

## Si algo falla

| Qué ves | Qué hacer |
| --- | --- |
| No se pudo conectar con el receptor | Implementa de nuevo con acceso para **Cualquier persona** y usa la URL que termina en `/exec` |
| La clave es incorrecta | Ejecuta **setup** otra vez. Muestra la misma clave |
| El receptor es una versión anterior | Pega el `Code.gs` actual, ejecuta **setup** y luego **Implementar**, **Administrar implementaciones**, editar, **Nueva versión** |
| No llega la alerta | Ejecuta **setup** y lee la línea TELEGRAM del registro. Revisa que las notificaciones de Telegram estén prendidas |
| El ícono abre la configuración | Se guardó desde la dirección corta. Bórralo, abre el enlace completo y agrégalo de nuevo |
| Micrófono o ubicación bloqueados | Permítelos para el sitio en la configuración del celular |
| Alguien más vio el enlace | En Apps Script, abre **Configuración del proyecto**, borra la propiedad `KEY`, ejecuta **setup** y crea un enlace nuevo |
| Cambiaste `Code.gs` | **Implementar**, **Administrar implementaciones**, editar, **Nueva versión**. La URL no cambia |
