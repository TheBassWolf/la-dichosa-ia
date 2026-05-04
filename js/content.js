export class ContentManager {
  getSection(section) {

      const data = {

          inicio: `
          <div>
              <div class="hero-intro">
                  <h2>¿Qué está pasando con la IA?</h2>
                  <p>
                      La Inteligencia Artificial ha cambiado la forma en que usamos internet.
                      Hoy puede crear textos, audios, imágenes y videos muy realistas.
                      Aunque tiene grandes beneficios, también ha permitido crear desinformación,
                      manipular contenido y realizar estafas digitales.
                      Por eso es importante aprender a identificar estos riesgos y fortalecer
                      nuestro pensamiento crítico.
                  </p>
              </div>

              <div class="problem-grid">

                  <button class="problem-btn" data-problem="fakeNews">
                      Noticias falsas
                  </button>

                  <button class="problem-btn" data-problem="deepfakes">
                      Deepfakes
                  </button>

                  <button class="problem-btn" data-problem="scams">
                      Estafas de voz
                  </button>

                  <button class="problem-btn" data-problem="verify">
                      Verificación
                  </button>

              </div>
          </div>
          `,

          fakeNews: `
          <div class="card-section">
              <div>
                  <h2>Noticias falsas generadas por IA</h2>
                  <p>
                      Las noticias falsas generadas por Inteligencia Artificial son contenidos
                      diseñados para parecer reales, pero contienen información falsa o manipulada.
                      Estas noticias pueden influir en opiniones, generar miedo y causar confusión.
                      Gracias a la velocidad de internet, se vuelven virales muy rápido.
                      Es importante revisar la fuente y contrastar información.
                      Más información:
                      <a href="https://es.wikipedia.org/wiki/Fake_news" target="_blank">Wikipedia</a>
                  </p>
              </div>
              <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c">
          </div>
          `,

          deepfakes: `
          <div class="card-section">
              <div>
                  <h2>Deepfakes</h2>
                  <p>
                      Los deepfakes son videos, imágenes o audios manipulados con IA para hacer
                      parecer que alguien dijo o hizo algo que nunca ocurrió.
                      Son peligrosos porque pueden dañar reputaciones, manipular elecciones
                      o generar desinformación masiva.
                      Detectarlos requiere observación y verificación.
                      Más información:
                      <a href="https://es.wikipedia.org/wiki/Deepfake" target="_blank">Wikipedia</a>
                  </p>
              </div>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMenm6UBFMnQtBV0rt_iezotirHTJmFBuEZg&s">
          </div>
          `,

          scams: `
          <div class="card-section">
              <div>
                  <h2>Estafas con voz artificial</h2>
                  <p>
                      La Inteligencia Artificial puede copiar voces humanas con gran precisión.
                      Esto ha permitido nuevas estafas donde delincuentes se hacen pasar por familiares
                      o conocidos para pedir dinero o información.
                      El sentido común y la verificación son la mejor defensa.
                      Más información:
                      <a href="https://www.miteksystems.com/es/blog/fraude-por-voz-telefonico" target="_blank">Mitek Systems</a>
                  </p>
              </div>
              <img src="https://www.incibe.es/sites/default/files/2024-10/FOTO%20BLOG%20MAQUETACION.jpg">
          </div>
          `,

          verify: `
          <div class="card-section">
              <div>
                  <h2>Verificación de información</h2>
                  <p>
                      Verificar información es fundamental para evitar compartir contenido falso.
                      Revisar fuentes, fechas, contexto y comparar información ayuda a reducir
                      la desinformación y fortalece el pensamiento crítico.
                      Antes de compartir, hay que comprobar.
                      Más información:
                      <a href="https://es.wikipedia.org/wiki/Verificaci%C3%B3n_de_hechos" target="_blank">Wikipedia</a>
                  </p>
              </div>
              <img src="https://undetectable.ai/blog/wp-content/uploads/2026/02/ffffff-38-1024x683.jpg">
          </div>
          `,

          detectores: `
          <div class="card-section">
              <div>
                  <h2>Detectores de IA</h2>
                  <p>
                      Existen detectores de texto, imagen y audio creados con IA.
                      Son útiles para apoyar la identificación de contenido falso,
                      pero no son perfectos.
                      Pueden equivocarse o dar resultados falsos.
                      Debemos usarlos como apoyo y no como verdad absoluta.
                      El pensamiento crítico sigue siendo la herramienta principal.
                  </p>
              </div>
              <img src="https://www.laprensalibre.cr/wp-content/uploads/2025/02/Detectores-de-IA.jpg">
          </div>
          `,

          buenUso: `
          <div class="card-section">
              <div>
                  <h2>Buen uso de la IA</h2>
                  <p>
                      La IA puede ayudar en educación, medicina, productividad y automatización.
                      Puede ahorrar tiempo, mejorar procesos y facilitar el aprendizaje.
                      El problema no es la IA, sino el uso irresponsable.
                      Usarla correctamente puede traer grandes beneficios.
                  </p>
              </div>
              <img src="https://www.ciat.org/wp-content/uploads/2024/05/Uso-ia-maureen900x500.png">
          </div>
          `,

          conciencia: `
          <div class="card-section">
              <div>
                  <h2>Concientización</h2>
                  <p>
                      Depender demasiado de la IA puede afectar nuestra capacidad de análisis.
                      Si dejamos que piense por nosotros, perdemos criterio propio.
                      La tecnología debe apoyar nuestro pensamiento, no reemplazarlo.
                      Pensar sigue siendo nuestra responsabilidad.
                  </p>
              </div>
              <img src="https://unamglobal.unam.mx/wp-content/uploads/2022/08/inteligencia-artificial-empleo.jpg">
          </div>
          `,

          contacto: `
          <div class="card-section">
              <div>
                  <h2>Contacto</h2>
                  <p>
                      📧 infoIADANGER@info.co <br>
                      📞 555-4455-55 <br><br>
                      Estamos comprometidos con la educación digital y la prevención
                      de la desinformación.
                  </p>
              </div>
              <img src="https://static.kiteprop.com/kp/blogposts/23/2ac064/lg/2ac064ce99001ce4c7e09060034c0f9d.jpg">
          </div>
          `
      };

      return data[section];
  }
}