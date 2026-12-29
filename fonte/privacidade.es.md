# Política de Privacidad de nanabi

Última actualización: 29 de diciembre de 2026
Responsable: Lucian Tavares Martins da Silva · Contacto: lucian.sistemas.sc@gmail.com

## 1. Lo que se queda en tu dispositivo
nanabi guarda en el propio dispositivo los registros del bebé (alimentación, sueño, pañales, salud, crecimiento, consultas, recordatorios) y las fotos y PDF que adjuntas. La app no tiene cuenta, no pide tu correo y no envía esos registros a ningún servidor nuestro. La cámara y las fotos solo se usan cuando eliges adjuntar un archivo.

Si la copia de seguridad de Android está activada en tu dispositivo, Google puede guardar una copia de la base de datos de la app en tu cuenta de Google, según los ajustes del sistema. Lo hace el sistema, no nanabi. Los identificadores de los servicios de la sección 3 no forman parte de esa copia.

## 2. Suscripción Premium y compras
El pago se hace en Google Play. nanabi nunca ve ni guarda el número de tu tarjeta ni tus datos de pago.

Para saber si la suscripción está activa, la app usa el servicio **RevenueCat**. Al abrir la app, al comprar y al restaurar compras, RevenueCat recibe:
- el historial de compras y el estado de la suscripción (producto, fechas, prueba gratis, renovación);
- un **identificador anónimo** generado por el servicio para esta app en este dispositivo (no es tu nombre, correo ni cuenta);
- datos técnicos de la conexión, como la dirección IP, de la que deduce un **país aproximado**, además de la versión de la app y del sistema.

La app no envía tu nombre, correo, los registros del bebé ni atributos de perfil a RevenueCat, no usa el identificador de publicidad del dispositivo y mantiene desactivados los diagnósticos opcionales de RevenueCat. La política de privacidad de RevenueCat está en https://www.revenuecat.com/privacy.

Para que "Restaurar compras" funcione después de reinstalar la app, el identificador anónimo también puede guardarse en **Google Block Store**. Esto significa que Google puede conservar una copia de ese identificador, vinculada a tu cuenta de Google, y que puede recuperarse en el mismo dispositivo o en otro. Los registros del bebé no van a Block Store.

## 3. Informes de errores y datos de uso
Esta sección se aplica a partir de la versión 1.0.4 de la app; las versiones anteriores no envían informes de errores ni datos de uso.
Para corregir fallos y saber qué partes de la app se usan, nanabi envía informes de errores y datos de uso. Viene **activado** y puedes desactivarlo cuando quieras en **Ajustes > Privacidad > Enviar errores y datos de uso**.

**Lo que registras sobre el bebé no se envía:** ni nombres, fechas, valores, notas, fotos o adjuntos. Los datos de uso solo dicen, por ejemplo, que se abrió la pantalla de sueño o que se guardó un registro de pañal.

Usamos tres servicios:

- **Firebase Crashlytics (Google):** cuando la app falla, recibe el informe técnico (traza de ejecución y mensaje del error, estado de la app y del dispositivo en ese momento, como memoria, espacio libre y orientación de la pantalla), modelo, fabricante y versión del sistema del dispositivo, versión de la app, hora y un identificador de instalación.
- **Google Analytics para Firebase (Google):** recibe las pantallas abiertas y las acciones hechas en la app (guardar, editar, eliminar, cronómetros, suscripción, exportación, permiso de notificaciones), primera apertura, sesiones y tiempo de uso, actualizaciones de la app y del sistema y, cuando hay una compra en Google Play, el producto y el precio; un identificador de la instancia de la app y un identificador de instalación de Firebase; modelo del dispositivo, versión del sistema, idioma, versión de la app y la **ubicación aproximada** (país, región y ciudad), deducida de la dirección IP.
- **PostHog (servidores en Estados Unidos):** recibe las mismas pantallas y acciones; un identificador anónimo y de sesión creados por la app; fabricante, modelo y tipo de dispositivo, nombre y versión del sistema, tamaño de la pantalla, idioma, zona horaria, nombre y versión de la app; y la **ubicación aproximada** deducida de la dirección IP. La dirección IP se usa para esa deducción y no se guarda.

La app no usa GPS, no pide permiso de ubicación, no usa el identificador de publicidad, no graba la pantalla y no tiene anuncios. Los datos no se venden ni se usan para publicidad. La transmisión está cifrada (HTTPS).

**Al desactivarlo:** la app deja de enviar, también después de cerrarla y abrirla de nuevo, descarta lo que aún no se había enviado y reinicia el identificador de Google Analytics. Lo ya recibido se conserva durante los plazos siguientes.

**Durante cuánto tiempo:** informes de errores, 90 días; datos de uso en Google Analytics, 14 meses; en PostHog, 1 año.

Políticas de los servicios: https://firebase.google.com/support/privacy y https://posthog.com/privacy.

Las notificaciones (recordatorios) siguen creándose en el dispositivo. La app no envía notificaciones desde servidores.

## 4. Compartir
Cuando exportas un informe (PDF o CSV), va adonde elijas en el menú de compartir del sistema. Aparte de eso, no compartimos datos con terceros salvo Google (Google Play, Block Store, Firebase Crashlytics y Google Analytics para Firebase), RevenueCat y PostHog, descritos arriba.

## 5. Tus derechos y cómo borrar
Los registros están solo en tu dispositivo: borrar los datos de la app o desinstalarla los elimina. Para el historial de compras que guardan RevenueCat y Google, escribe a lucian.sistemas.sc@gmail.com o usa los controles de tu cuenta de Google. Para pedir la eliminación de lo que guarda RevenueCat, escribe a lucian.sistemas.sc@gmail.com indicando el número de pedido de Google Play (aparece en el recibo que te envía Google); con él localizamos tu registro y pedimos a RevenueCat que lo elimine.

**Datos de errores y de uso:** no llevan tu nombre ni tu correo, y la app no muestra los identificadores, por lo que normalmente no podemos saber cuáles son los tuyos. Para detener el envío, desactiva la opción en Ajustes; desinstalar la app elimina los identificadores del dispositivo. Esos identificadores, y los informes aún no enviados, quedan fuera de la copia de seguridad de Android y de la transferencia a otro dispositivo. Para pedir la eliminación, escribe a lucian.sistemas.sc@gmail.com indicando el modelo del dispositivo, la versión de la app y las fechas aproximadas de uso; borramos lo que podamos localizar. Sin solicitud, los datos se borran al final de los plazos anteriores.

## 6. Menores
La app es para que madres, padres y tutores registren la rutina de un bebé; no está dirigida a menores.

## 7. Cambios
Si esta política cambia, la nueva versión se publicará en esta dirección con la fecha actualizada.
