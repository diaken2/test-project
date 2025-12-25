const coursesData = [
  {
    id: 1,
    title: "User Experience. Human-centered Design",
    category: "design",
    price: 240,
    author: "Cody Fisher",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-1.png"
  },
  {
    id: 2,
    title: "Human Resources – Selection and Recruitment",
    category: "hr",
    price: 150,
    author: "Kathryn Murphy",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-2.png"
  },
  {
    id: 3,
    title: "Highload Software Architecture",
    category: "development",
    price: 600,
    author: "Brooklyn Simmons",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-3.png"
  },
  {
    id: 4,
    title: "Business Development Management",
    category: "management",
    price: 400,
    author: "Dianne Russell",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-4.png"
  },
  {
    id: 5,
    title: "Graphic Design Basic",
    category: "design",
    price: 500,
    author: "Guy Hawkins",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-5.png"
  },
  {
    id: 6,
    title: "Brand Management & PR Communications",
    category: "marketing",
    price: 530,
    author: "Kristin Watson",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-6.png"
  },
  {
    id: 7,
    title: "HR Management and Analytics",
    category: "hr",
    price: 200,
    author: "Leslie Alexander Li",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-7.png"
  },
  {
    id: 8,
    title: "Prduct Management Fundamentals",
    category: "management",
    price: 480,
    author: "Marvin McKinney",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-8.png"
  },
  {
    id: 9,
    title: "The Ultimate Google Ads Training Course",
    category: "marketing",
    price: 100,
    author: "Jerome Bell",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-9.png"
  },
  {
    id: 10,
    title: "Advanced Digital Marketing Strategies",
    category: "marketing",
    price: 350,
    author: "Emily Johnson",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-1.png"
  },
  {
    id: 11,
    title: "Social Media Marketing Mastery",
    category: "marketing",
    price: 280,
    author: "David Wilson",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-2.png"
  },
  {
    id: 12,
    title: "Project Management Professional",
    category: "management",
    price: 450,
    author: "Sarah Thompson",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-3.png"
  },
  {
    id: 13,
    title: "Advanced Web Development",
    category: "development",
    price: 650,
    author: "Michael Chen",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-4.png"
  },
  {
    id: 14,
    title: "Mobile App Development",
    category: "development",
    price: 550,
    author: "Robert Garcia",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-5.png"
  },
  {
    id: 15,
    title: "UI/UX Design Principles",
    category: "design",
    price: 320,
    author: "Jennifer Lee",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-6.png"
  },
  {
    id: 16,
    title: "Talent Acquisition Strategies",
    category: "hr",
    price: 180,
    author: "Thomas Brown",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-7.png"
  },
  {
    id: 17,
    title: "Employee Engagement Programs",
    category: "hr",
    price: 220,
    author: "Lisa Martinez",
    image: "https://c.animaapp.com/mjkvy6b7eE3alM/img/image-8.png"
  }
];

// Класс для управления каталогом курсов
class CoursesCatalog {
  constructor() {
    this.courses = [...coursesData];
    this.filteredCourses = [...coursesData];
    this.currentCategory = 'all';
    this.currentSearch = '';
    this.visibleCount = 9;
    this.cardsPerLoad = 9;
    
    this.init();
  }
  
  init() {
    this.cacheElements();
    this.bindEvents();
    this.renderCourses();
    this.updateCategoryCounts();
  }
  
  cacheElements() {
    this.coursesGrid = document.getElementById('courses-grid');
    this.loadMoreBtn = document.getElementById('load-more');
    this.noResults = document.getElementById('no-results');
    this.searchInput = document.querySelector('.search-input');
    this.tabs = document.querySelectorAll('[data-category]');
    this.categoryCounters = document.querySelectorAll('.counter');
  }
  
  bindEvents() {
    // Поиск
    this.searchInput.addEventListener('input', (e) => {
      this.currentSearch = e.target.value.toLowerCase();
      this.filterCourses();
    });
    
    this.tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleCategoryChange(tab.dataset.category);
      });
      
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.handleCategoryChange(tab.dataset.category);
        }
      });
    });
    
    if (this.loadMoreBtn) {
      this.loadMoreBtn.addEventListener('click', () => {
        this.loadMoreCourses();
      });
    }
  }
  
  handleCategoryChange(category) {
    this.currentCategory = category;
    
    this.tabs.forEach(tab => {
      const isActive = tab.dataset.category === category;
      tab.setAttribute('aria-selected', isActive);
      
      if (isActive) {
        tab.classList.add('tab-number');
        tab.classList.remove('inner-wrapper');
        tab.querySelector('.text-wrapper-7, .text-wrapper-9, .text-wrapper-11')?.classList.remove('text-wrapper-9', 'text-wrapper-11');
        tab.querySelector('.text-wrapper-7, .text-wrapper-9, .text-wrapper-11')?.classList.add('text-wrapper-7');
        tab.querySelector('.text-wrapper-8, .text-wrapper-10')?.classList.remove('text-wrapper-10');
        tab.querySelector('.text-wrapper-8, .text-wrapper-10')?.classList.add('text-wrapper-8');
      } else {
        tab.classList.remove('tab-number');
        tab.classList.add('inner-wrapper');
        tab.querySelector('.text-wrapper-7, .text-wrapper-9, .text-wrapper-11')?.classList.remove('text-wrapper-7');
        tab.querySelector('.text-wrapper-7, .text-wrapper-9, .text-wrapper-11')?.classList.add('text-wrapper-9');
        tab.querySelector('.text-wrapper-8, .text-wrapper-10')?.classList.remove('text-wrapper-8');
        tab.querySelector('.text-wrapper-8, .text-wrapper-10')?.classList.add('text-wrapper-10');
      }
    });
    
    this.filterCourses();
  }
  
  filterCourses() {
    this.filteredCourses = this.courses.filter(course => {
      const categoryMatch = this.currentCategory === 'all' || course.category === this.currentCategory;
      
      const searchMatch = this.currentSearch === '' || 
        course.title.toLowerCase().includes(this.currentSearch) ||
        course.author.toLowerCase().includes(this.currentSearch);
      
      return categoryMatch && searchMatch;
    });
    
    this.visibleCount = Math.min(this.cardsPerLoad, this.filteredCourses.length);
    this.renderCourses();
    this.updateLoadMoreButton();
  }
  
  renderCourses() {
    if (this.filteredCourses.length === 0) {
      this.coursesGrid.innerHTML = '';
      this.noResults.style.display = 'block';
      this.loadMoreBtn.style.display = 'none';
      return;
    }
    
    this.noResults.style.display = 'none';
    
    const coursesToShow = this.filteredCourses.slice(0, this.visibleCount);
    this.coursesGrid.innerHTML = coursesToShow.map(course => this.createCourseCard(course)).join('');
  }
  
  createCourseCard(course) {
    const categoryClasses = {
      'design': 'badge',
      'marketing': 'badge-3',
      'management': 'badge-2',
      'hr': 'HR-recruting-wrapper',
      'development': 'div-wrapper'
    };
    
    const categoryText = {
      'design': 'Design',
      'marketing': 'Marketing',
      'management': 'Management',
      'hr': 'HR & Recruting',
      'development': 'Development'
    };
    
    const badgeClass = categoryClasses[course.category] || 'badge';
    const categoryName = categoryText[course.category] || 'Other';
    
    return `
      <div class="card-vertical" data-category="${course.category}" data-id="${course.id}">
        <img class="image" src="${course.image}" alt="${course.title}" loading="lazy" />
        <div class="card-content">
          <div class="${badgeClass}"><div class="text-wrapper-2">${categoryName}</div></div>
          <div class="text-wrapper-3">${course.title}</div>
          <div class="info">
            <div class="text-wrapper-4">$${course.price}</div>
            <img class="divider" src="https://c.animaapp.com/mjkvy6b7eE3alM/img/divider.svg" alt="" />
            <div class="text-wrapper-5">by ${course.author}</div>
          </div>
        </div>
      </div>
    `;
  }
  
  loadMoreCourses() {
    this.visibleCount = Math.min(this.visibleCount + this.cardsPerLoad, this.filteredCourses.length);
    this.renderCourses();
    this.updateLoadMoreButton();
    
    const newCards = this.coursesGrid.querySelectorAll('.card-vertical');
    if (newCards.length > 0) {
      const lastCard = newCards[newCards.length - 1];
      lastCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  
  updateLoadMoreButton() {
    if (this.filteredCourses.length <= this.visibleCount) {
      this.loadMoreBtn.style.display = 'none';
    } else {
      this.loadMoreBtn.style.display = 'flex';
    }
  }
  
  updateCategoryCounts() {
    const counts = {
      all: this.courses.length,
      design: this.courses.filter(c => c.category === 'design').length,
      marketing: this.courses.filter(c => c.category === 'marketing').length,
      management: this.courses.filter(c => c.category === 'management').length,
      hr: this.courses.filter(c => c.category === 'hr').length,
      development: this.courses.filter(c => c.category === 'development').length
    };
    
    this.categoryCounters.forEach(counter => {
      const category = counter.dataset.category;
      if (counts[category]) {
        counter.textContent = counts[category];
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CoursesCatalog();
});


document.addEventListener('DOMContentLoaded', function() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        cardObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.card-vertical').forEach(card => {
    cardObserver.observe(card);
  });
  
  const observerCallback = function(mutationsList) {
    for (const mutation of mutationsList) {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1 && node.classList.contains('card-vertical')) {
            cardObserver.observe(node);
          }
        });
      }
    }
  };
  
  const gridObserver = new MutationObserver(observerCallback);
  const coursesGrid = document.getElementById('courses-grid');
  if (coursesGrid) {
    gridObserver.observe(coursesGrid, { childList: true });
  }
});