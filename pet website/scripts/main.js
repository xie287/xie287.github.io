        // 当文档加载完成后执行
        document.addEventListener('DOMContentLoaded', function() {
            // 获取元素
            const bannerImage = document.getElementById('banner-image');
            const changeImageBtn = document.getElementById('change-image-btn');
            const contactForm = document.getElementById('contact-form');
            const imageError = document.getElementById('image-error');
            
            // 横幅图片数组
            const bannerImages = [
            'images/pet1.jpg',
            'https://ts1.tc.mm.bing.net/th/id/OIP-C.CNnFq7b2fpSfiVyLiaTQvAHaFj?w=251&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc5&dpr=1.5&pid=3.1&rm=2/1200/400',
            'images/pet2.jpg'
            ];
            
            const backToTopBtn = document.getElementById('back-to-top');
            window.addEventListener('scroll', () => {
            // 滚动超过300px时显示按钮
            backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
            });
            backToTopBtn.addEventListener('click', () => {
             window.scrollTo({ top: 0, behavior: 'smooth' }); // 平滑滚动到顶部
            });

            let currentImageIndex = 0;
            
            // 设置初始图片
            function setInitialImage() {
                bannerImage.src = bannerImages[currentImageIndex];
                bannerImage.alt = "宠物横幅图片 " + (currentImageIndex + 1);
            }
            
            // 在页面加载时设置初始图片
            setInitialImage();
            
            // 切换图片函数
            function changeBannerImage() {
                currentImageIndex = (currentImageIndex + 1) % bannerImages.length;
                bannerImage.src = bannerImages[currentImageIndex];
                bannerImage.alt = "宠物横幅图片 " + (currentImageIndex + 1);
            }
            
            // 添加按钮点击事件
            changeImageBtn.addEventListener('click', changeBannerImage);
            
            // 图片加载错误处理
            bannerImage.addEventListener('error', function() {
                imageError.style.display = 'block';
                // 设置备用图片
                this.src = 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=1000&h=400&fit=crop';
            });
            
            // 图片加载成功处理
            bannerImage.addEventListener('load', function() {
                imageError.style.display = 'none';
            });
            
            // 表单提交事件
            contactForm.addEventListener('submit', function(event) {
                event.preventDefault(); // 阻止表单默认提交行为
                
                // 获取表单数据
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // 简单验证
                if (name && email && message) {
                    // 在实际应用中，这里会发送数据到服务器
                    alert(`谢谢您的消息，${name}！我们会尽快回复您。`);
                    contactForm.reset(); // 清空表单
                } else {
                    alert('请填写所有字段');
                }
            });
            
            // 平滑滚动到锚点
            document.querySelectorAll('nav a').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 20,
                        behavior: 'smooth'
                    });
                });
            });

            // 所有筛选按钮和宠物卡片
        const filterButtons = document.querySelectorAll('.filter-btn'); // 筛选按钮组
        const petCards = document.querySelectorAll('.pet-card'); // 所有宠物卡片

        // 给每个筛选按钮添加点击事件
        filterButtons.forEach(button => {
        button.addEventListener('click', () => {
        // 切换按钮选中状态
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        // 获取当前按钮的筛选类型（data-filter的值）
        const filterType = button.getAttribute('data-filter');
        
        // 根据筛选类型显示/隐藏对应的宠物卡片
        petCards.forEach(card => {
            // 获取卡片的类型（data-type的值）
            const cardType = card.getAttribute('data-type');
            
            // 如果筛选类型是"all"，显示所有卡片；否则只显示类型匹配的卡片
            if (filterType === 'all' || filterType === cardType) {
                card.style.display = 'block'; // 显示卡片
            } else {
                card.style.display = 'none'; // 隐藏卡片
            }
        });
    });
});
        // 初始状态：默认选中"全部宠物"按钮
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
});