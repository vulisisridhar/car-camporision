document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    const selectorCard = document.querySelector('.selector-card');
    const vehicleSearch = document.querySelector('.vehicle-search');
    const selectedVehicles = document.querySelector('.selected-vehicles');
    const compareBtn = document.querySelector('.btn-compare');
    const clearBtn = document.querySelector('.btn-clear');

    let selectedCount = 0;

    selectorCard.addEventListener('click', function() {
        vehicleSearch.style.display = vehicleSearch.style.display === 'block' ? 'none' : 'block';
    });

    document.querySelectorAll('.search-item').forEach(item => {
        item.addEventListener('click', function() {
            if (selectedCount >= 3) {
                alert('Maximum 4 vehicles can be compared');
                return;
            }

            const vehicleId = this.getAttribute('data-vehicle');
            const vehicleName = this.querySelector('h4').textContent;
            const vehiclePrice = this.querySelector('span').textContent;
            const vehicleImg = this.querySelector('img').src;

            const vehicleCard = document.createElement('div');
            vehicleCard.className = 'selected-vehicle';
            vehicleCard.innerHTML = `
                <button class="remove-vehicle">&times;</button>
                <img src="${vehicleImg}" alt="${vehicleName}">
                <h4>${vehicleName}</h4>
                <div class="price">${vehiclePrice}</div>
            `;

            selectedVehicles.appendChild(vehicleCard);
            selectedCount++;

            if (selectedCount >= 2) {
                compareBtn.disabled = false;
            }

            vehicleSearch.style.display = 'none';

            vehicleCard.querySelector('.remove-vehicle').addEventListener('click', function() {
                vehicleCard.remove();
                selectedCount--;
                if (selectedCount < 2) {
                    compareBtn.disabled = true;
                }
            });
        });
    });

    clearBtn.addEventListener('click', function() {
        selectedVehicles.innerHTML = '';
        selectedCount = 0;
        compareBtn.disabled = true;
    });

    compareBtn.addEventListener('click', function() {
        document.querySelector('.comparison-results').scrollIntoView({
            behavior: 'smooth'
        });
    });

    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.addEventListener('change', function() {
        const category = this.value;
        const rows = document.querySelectorAll('.comparison-table tbody tr');
        
        rows.forEach(row => {
            if (category === 'all') {
                row.style.display = '';
            } else if (row.classList.contains('category-header')) {
                const categoryName = row.querySelector('td').textContent.toLowerCase();
                if (categoryName.includes(category)) {
                    row.style.display = '';
                    let nextRow = row.nextElementSibling;
                    while (nextRow && !nextRow.classList.contains('category-header')) {
                        nextRow.style.display = '';
                        nextRow = nextRow.nextElementSibling;
                    }
                } else {
                    row.style.display = 'none';
                    let nextRow = row.nextElementSibling;
                    while (nextRow && !nextRow.classList.contains('category-header')) {
                        nextRow.style.display = 'none';
                        nextRow = nextRow.nextElementSibling;
                    }
                }
            }
        });
    });

    document.querySelectorAll('.btn-save, .btn-share, .btn-email').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('This feature would export/share the comparison in a real application');
        });
    });
});