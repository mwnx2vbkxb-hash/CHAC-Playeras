// app.js
// Funciones para los eventos declarados en tu HTML y algunas defensas ante errores de nombres/typos.

// Ejecutar después de que el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {

    /* ------------------ Funcion saludar() ------------------ */
    window.saludar = function () {
      const mensaje = document.getElementById('mensajeOnclick');
      if (mensaje) {
        mensaje.textContent = '¡Hola! Gracias por visitar CC Playeras 😊';
      } else {
        console.log('Saludo: elemento #mensajeOnclick no encontrado.');
      }
    };
  
    /* ------------------ Cambio de color onmouseover ------------------ */
    // Tu HTML tiene id "cuadroColor()" (con paréntesis); getElementById puede usar ese id tal cual.
    const cuadro = document.getElementById('cuadroColor()');
    window.cambiarColor = function () {
      if (cuadro) cuadro.style.backgroundColor = '#dff0d8';
    };
    window.restaurarColor = function () {
      if (cuadro) cuadro.style.backgroundColor = '#eee';
    };
  
    /* ------------------ onchange del select ------------------ */
    window.mostrarSeleccionEjemplo = function () {
      const select = document.getElementById('selectEjemplo');
      const texto = document.getElementById('textoOnchange');
      if (!select) {
        console.log('Select no encontrado: #selectEjemplo');
        return;
      }
      const val = select.value;
      if (texto) {
        if (!val) texto.textContent = 'No seleccionaste nada todavía.';
        else texto.textContent = 'Seleccionaste: ' + val;
      }
    };
  
    /* ------------------ addEventListener en botón de la card ------------------ */
    const btnCard = document.getElementById('btnCambiarCard');
    const cardImg = document.getElementById('cardImagen');
    const cardTitulo = document.querySelector('.cardTitulo');
    const cardTexto = document.querySelector('.cardTexto');
  
    if (btnCard) {
      btnCard.addEventListener('click', function () {
        if (cardImg) {
          // Si la imagen no existe o la ruta es incorrecta, evita romper; alternamos su 'alt'.
          const curSrc = cardImg.getAttribute('src') || '';
          if (curSrc.includes('imagen 8.jpg')) {
            cardImg.setAttribute('src', 'imagen_alterna.jpg'); // reemplaza con una imagen real si la tienes
          } else {
            cardImg.setAttribute('src', 'imagen 8.jpg');
          }
        }
        if (cardTitulo) cardTitulo.textContent = '¡Gracias por ver los lanzamientos!';
        if (cardTexto) cardTexto.textContent = 'Próximamente más modelos y descuentos exclusivos.';
      });
    } else {
      console.log('Botón #btnCambiarCard no encontrado.');
    }
  
    /* ------------------ Pequeño manejo para el formulario (evitar envío real en demo) ------------------ */
    const formulario = document.querySelector('form');
    if (formulario) {
      formulario.addEventListener('submit', function (e) {
        // Evita el envío real para demostración; quita esto si quieres que se envíe.
        e.preventDefault();
        const nombre = document.getElementById('nombre');
        const user = (nombre && nombre.value) ? nombre.value : 'usuario';
        alert('Solicitud enviada. ¡Gracias, ' + user + '!');
        formulario.reset();
      });
    }
  
    /* ------------------ Mejora accesibilidad: apertura segura de WhatsApp en nueva pestaña ------------------ */
    const waFloat = document.querySelector('a.whatsapp-float');
    if (waFloat) {
      // Asegurar que tenga target="_blank" y rel apropiado (tu HTML ya lo tiene, esto solo lo refuerza)
      waFloat.setAttribute('target', '_blank');
      waFloat.setAttribute('rel', 'noopener noreferrer');
    }
  
    /* ------------------ Compatibility notes log ------------------ */
    console.log('app.js cargado: listeners e interacciones inicializadas.');
  });
  