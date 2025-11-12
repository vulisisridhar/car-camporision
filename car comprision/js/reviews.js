// Reviews Page JavaScript with Bootstrap integration
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Helpful button functionality
    const helpfulButtons = document.querySelectorAll('.btn-outline-primary');
    helpfulButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentCount = parseInt(this.textContent.match(/\((\d+)\)/)[1]);
            const newCount = currentCount + 1;
            this.textContent = `Helpful (${newCount})`;
            this.classList.remove('btn-outline-primary');
            this.classList.add('btn-primary');
            this.disabled = true;
            
            // Show toast notification
            showToast('Thanks for your feedback!');
        });
    });

    // Load More Reviews functionality
    const loadMoreBtn = document.querySelector('.btn-lg');
    loadMoreBtn.addEventListener('click', function() {
        this.classList.add('loading');
        this.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Loading...';
        
        // Simulate API call
        setTimeout(() => {
            this.classList.remove('loading');
            this.textContent = 'Load More Reviews';
            showToast('More reviews loaded successfully!');
            
            // Add fade-in animation to new content
            const newReviews = document.createElement('div');
            newReviews.className = 'fade-in';
            newReviews.innerHTML = `
                <div class="card mb-4">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h5 class="card-title">New Review</h5>
                                <div class="rating">
                                    <i class="fas fa-star text-warning"></i>
                                    <i class="fas fa-star text-warning"></i>
                                    <i class="fas fa-star text-warning"></i>
                                    <i class="fas fa-star text-warning"></i>
                                    <i class="far fa-star text-warning"></i>
                                </div>
                            </div>
                            <small class="text-muted">Just now</small>
                        </div>
                        <p class="card-text">"This is a dynamically loaded review to demonstrate the load more functionality."</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-success">Verified Owner</span>
                            <button class="btn btn-outline-primary btn-sm">Helpful (0)</button>
                        </div>
                    </div>
                </div>
            `;
            
            document.querySelector('.col-lg-8.mx-auto').appendChild(newReviews);
            
            // Trigger animation
            setTimeout(() => {
                newReviews.classList.add('visible');
            }, 100);
            
            // Re-attach event listeners to new helpful buttons
            attachHelpfulListeners();
            
        }, 1500);
    });

    // Write Review button functionality
    const writeReviewBtn = document.querySelector('.write-review .btn');
    writeReviewBtn.addEventListener('click', function() {
        showToast('Redirecting to review form...');
        // In a real application, this would redirect to a review form page
        setTimeout(() => {
            window.location.href = '#review-form'; // Placeholder
        }, 1000);
    });

    // Toast notification function
    function showToast(message) {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'position-fixed bottom-0 end-0 p-3';
        toast.style.zIndex = '9999';
        toast.innerHTML = `
            <div class="toast show" role="alert">
                <div class="toast-header">
                    <strong class="me-auto">AutoCompare</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Re-attach helpful button listeners
    function attachHelpfulListeners() {
        const newHelpfulButtons = document.querySelectorAll('.btn-outline-primary');
        newHelpfulButtons.forEach(btn => {
            if (!btn.hasAttribute('data-listener-attached')) {
                btn.setAttribute('data-listener-attached', 'true');
                btn.addEventListener('click', function() {
                    const currentCount = parseInt(this.textContent.match(/\((\d+)\)/)[1]);
                    const newCount = currentCount + 1;
                    this.textContent = `Helpful (${newCount})`;
                    this.classList.remove('btn-outline-primary');
                    this.classList.add('btn-primary');
                    this.disabled = true;
                    showToast('Thanks for your feedback!');
                });
            }
        });
    }

    // Initialize
    attachHelpfulListeners();
});