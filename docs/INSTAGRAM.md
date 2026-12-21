# Instagram en la sección de noticias

La tabla `news` ya acepta publicaciones de Instagram (`source = 'instagram'`, con `image_url`, `link`, `external_id` y `posted_at`), y el sitio las muestra junto a las noticias propias con la etiqueta «Instagram».

Para traerlas solas hace falta, del lado de Meta:

1. Que la cuenta @biomedical_sci_research_lab sea profesional (empresa o creador).
2. Que esté vinculada a una página de Facebook.
3. Una app en developers.facebook.com con el permiso `instagram_basic` (o el acceso de Instagram API con inicio de sesión de Instagram) y un token de larga duración.
4. Guardar ese token como secreto de una función de Supabase (`instagram-sync`) que lea las últimas publicaciones y las guarde en `news`. Se puede programar para que corra cada día.

Publicar en Instagram desde el chat es otra cosa: se hace con un conector (Metricool o Windsor.ai) y cada publicación sale solo con el sí del laboratorio.
