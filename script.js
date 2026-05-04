function abrirSite() {
    const overlay = document.getElementById('overlay');
    const container = document.getElementById('main-content');
    const music = document.getElementById('bg-music');
    const stanzas = document.querySelectorAll('.stanza');
    const finalPhoto = document.getElementById('final-photo');
    const footer = document.querySelector('.assinatura-footer');

    // 1. Garante que a página comece no topo absoluto
    window.scrollTo(0, 0);

    // 2. Transição da tela do coração para o site
    overlay.classList.add('hidden');
    container.style.opacity = '1';

    // 3. Tentativa de reprodução da música
    music.play().catch(error => {
        console.warn("A reprodução automática de áudio foi bloqueada pelo navegador.");
    });

    // 4. Lógica de exibição do poema com Auto-Scroll
    stanzas.forEach((stanza, index) => {
        setTimeout(() => {
            // Revela a estrofe atual
            stanza.classList.add('reveal');
            
            // Rola suavemente para o verso ficar no centro da tela
            stanza.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // 5. Lógica para quando chegar no ÚLTIMO verso
            if (index === stanzas.length - 1) {
                
                // Espera o tempo de leitura do último verso e rola para a foto
                setTimeout(() => {
                    finalPhoto.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // 6. Revelação FINAL: O Footer (Assinatura)
                    setTimeout(() => {
                        footer.classList.add('reveal');
                        // Rola até o fim da página para mostrar o footer completo
                        footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
                    }, 2500); // Aparece 2.5 segundos após a foto

                }, 3500); // Tempo de leitura do último verso antes de ir para a foto
            }

        }, index * 3500); // Intervalo de 3.5 segundos entre cada estrofe
    });

    // 7. Efeito visual das pétalas/flores
    setInterval(createPetal, 450);
}

function createPetal() {
    const garden = document.getElementById('garden');
    if(!garden) return;

    const petal = document.createElement('div');
    const icons = ['🌸', '🌺', '🍃', '✨', '🍎'];
    
    petal.classList.add('petal');
    petal.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.fontSize = Math.random() * 20 + 10 + 'px';
    petal.style.animationDuration = Math.random() * 3 + 5 + 's';
    petal.style.opacity = Math.random() * 0.6 + 0.4;
    
    garden.appendChild(petal);

    // Limpeza de memória: remove a pétala após a animação
    setTimeout(() => {
        petal.remove();
    }, 8000);
}