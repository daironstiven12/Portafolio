/* ==========================================================================
   ai-flow.js — Panel «Ejemplo: depurar un error con IA»
   --------------------------------------------------------------------------
   Los cuatro pasos se revelan en orden al entrar en pantalla. Si falta GSAP,
   el usuario prefiere movimiento reducido o el script no se ejecuta, los
   pasos quedan visibles desde el principio: el contenido nunca se oculta.
   ========================================================================== */
(function () {
    'use strict';

    var flow = document.querySelector('[data-ai-flow]');
    if (!flow) return;

    var steps = Array.prototype.slice.call(flow.querySelectorAll('[data-ai-step]'));
    if (!steps.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || !window.gsap || !window.ScrollTrigger) return;

    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    flow.classList.add('is-armed');

    gsap.to(steps, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.18,
        scrollTrigger: {
            trigger: flow.querySelector('.ai-flow-steps') || flow,
            start: 'top 86%',
            once: true
        },
        onComplete: function () {
            steps.forEach(function (step) { step.classList.add('is-in'); });
        }
    });
})();
