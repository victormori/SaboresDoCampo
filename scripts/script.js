document.addEventListener('DOMContentLoaded', () => {
    const tableContainer = document.getElementById('tableContainer');

    // Smooth scrolling using mouse dragging or touch
    let isDown = false;
    let isDragging = false;
    let startX;
    let scrollLeft;

    // Confiugred sizes to calculate offset
    const getPlateWidth = () => window.innerWidth <= 768 ? 220 : 260;

    // Initialize scrolling to the first item (center offset calculation)
    const resetTableScroll = () => {
        const viewportWidth = window.innerWidth;
        const plateWidth = getPlateWidth();
        const offsetLeft = 80;
        tableContainer.scrollTo({
            left: (viewportWidth / 2) - (plateWidth / 2) - offsetLeft,
            behavior: 'auto'
        });
    };

    setTimeout(() => {
        resetTableScroll();
    }, 500);

    // Mouse Events for Dragging
    tableContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        isDragging = false;
        tableContainer.classList.add('active');
        startX = e.pageX - tableContainer.offsetLeft;
        scrollLeft = tableContainer.scrollLeft;
        tableContainer.style.scrollBehavior = 'auto'; // cancel smooth while dragging
    });

    tableContainer.addEventListener('mouseleave', () => {
        isDown = false;
        tableContainer.classList.remove('active');
    });

    tableContainer.addEventListener('mouseup', () => {
        isDown = false;
        tableContainer.classList.remove('active');
    });

    tableContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - tableContainer.offsetLeft;
        const walk = (x - startX) * 1.5;

        if (Math.abs(walk) > 5) {
            isDragging = true;
        }

        tableContainer.scrollLeft = scrollLeft - walk;
    });

    // Touch Events for Mobile & tablets
    tableContainer.addEventListener('touchstart', (e) => {
        isDown = true;
        isDragging = false;
        startX = e.touches[0].pageX - tableContainer.offsetLeft;
        scrollLeft = tableContainer.scrollLeft;
        tableContainer.style.scrollBehavior = 'auto';
    });

    tableContainer.addEventListener('touchend', () => {
        isDown = false;
    });

    tableContainer.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - tableContainer.offsetLeft;
        const walk = (x - startX) * 1.5;

        if (Math.abs(walk) > 5) {
            isDragging = true;
        }

        tableContainer.scrollLeft = scrollLeft - walk;
    });

    // Modal Logic
    const items = document.querySelectorAll('.dish');
    const modal = document.getElementById('dishModal');
    const closeModal = document.getElementById('closeModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    items.forEach(dish => {
        dish.addEventListener('click', (e) => {
            // Se o usuário apenas arrastou, não abre o modal
            if (isDragging) return;

            // Popula o Modal
            modalImg.src = dish.getAttribute('data-img');
            modalTitle.innerText = dish.getAttribute('data-title');
            modalDesc.innerText = dish.getAttribute('data-desc');

            // Exibe Modal
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });
    });

    // Close Modal Logic
    const closeHelper = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 200);
    };

    closeModal.addEventListener('click', closeHelper);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeHelper();
        }
    });

    // Toggle Tab Logic (Pratos vs Bebidas)
    const tabs = document.querySelectorAll('.menu-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Se já está ativo, ignora
            if (tab.classList.contains('active')) return;

            // Muda a classe active na Tab (Botão)
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const target = tab.getAttribute('data-target'); // 'food' or 'drink'

            // Efeito de escurecer a mesa
            tableContainer.style.opacity = '0';

            setTimeout(() => {
                // Ao ficar escuro, trocamos a visibilidade dos pratos
                items.forEach(item => {
                    // se for .food-item e clicou food, mostra. se for drink-item e clicou drink, mostra.
                    if (item.classList.contains(target + '-item')) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Retorna scroll pro inicio
                resetTableScroll();

                // Volta a clarear a mesa com as coisas novas nela
                tableContainer.style.opacity = '1';
            }, 400); // espera a transiçao de opacidade completar
        });
    });

    // Marketing/Social Interactions
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.innerText === 'Instagram') {
                alert('Aqui você pode redirecionar para o perfil do Instagram: @saboresdocampo');
            } else if (e.target.innerText === 'Google Maps') {
                alert('Aqui você pode redirecionar para a página de avaliação do Google Maps do restaurante!');
            }
        });
    });
});
