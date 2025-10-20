import { Component } from '@angular/core';
import { ProjectComponent } from '../project/project.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects: any[] = [
    {
      id: 1,
      image: '../../assets/images/ecommerce.png',
      video: '../../assets/images/ecom.gif',
      title: 'FreshCart',
      titleAr: 'فريش كارت',
      description:
        'An Angular-based eCommerce web application that provides product browsing, cart management, and user authentication features',
      descriptionAr:
        '.تطبيق تجارة إلكترونية مبني بإطار عمل انجولار يتيح تصفح المنتجات وإدارة سلة التسوق وميزات تسجيل دخول المستخدمين.',
      link: 'https://ecommerce-blond-ten-93.vercel.app/',
      github: 'https://github.com/mahmouddessoki/ecommerce',
    },
    {
      id: 3,
      image: '../../assets/images/linkedPosts.PNG',
      video: '../../assets/images/LinkedPosts.gif',
      title: 'Linked Posts',
      titleAr: 'منشورات مرتبطة',
      description:
        'LinkedPosts is an Angular-based web application designed for sharing and discovering interconnected posts across categories with a modern and responsive interface.',
      descriptionAr:
        '   منشورات مترابطه هو تطبيق ويب مبني بإطار انجولار يتيح مشاركة واكتشاف المنشورات المرتبطة ضمن فئات مختلفة بواجهة حديثة ومتجاوبة.',
      link: 'https://linked-posts-neon.vercel.app/',
      github: 'https://github.com/mahmouddessoki/linkedPosts',
    },

    {
      id: 7,
      image: '../../assets/images/rose.PNG',
      video: '../../assets/images/rose.PNG',
      title: 'Rose E-Commerce Platform',
      titleAr: 'منصة روز للتجارة الإلكترونية',
      description:
        'Rose is a modern Angular-based eCommerce platform built with NX, PrimeNG, and TypeScript. It delivers a world-class shopping experience with powerful features, scalable architecture, and stunning responsive design.',
      descriptionAr:
        'روز هي منصة تجارة إلكترونية حديثة مبنية باستخدام Angular و NX و PrimeNG و TypeScript، تقدم تجربة تسوق عالمية بميزات قوية وتصميم متجاوب وهيكل قابل للتوسع.',
      link: 'https://rose-chi-nine.vercel.app/',
      github: 'https://github.com/Reham-Gomaa/Rose',
    }
,
    {
      id: 4,
      image: '../../assets/images/movies.jpg',
      video: '../../assets/images/movie-app.gif',
      title: 'Movie App',
      titleAr: 'تطبيق أفلام',
      description:
        'Showcasing movies and series that were the trend last week and showcasing picture popular people in the cinema',
      descriptionAr:
        'يعرض الأفلام والمسلسلات الأكثر رواجًا خلال الأسبوع، ويستعرض صور أبرز الشخصيات السينمائية.',
     link: 'https://movie-app-lime-three.vercel.app/',  // change to real deployment link
     github: 'https://github.com/mahmouddessoki/movie-app',
    },
    {
      id: 5,
      image: '../../assets/images/quiz.png',
      video: '../../assets/images/quiz-app.gif',
      title: 'Quiz App',
      titleAr: 'تطبيق الاختبارات',
      description:
        'Quiz App is a dynamic web application that allows users to take quizzes, track their scores, and test knowledge across multiple topics.',
      descriptionAr:
        'تطبيق الاختبارات هو تطبيق ويب تفاعلي يتيح للمستخدمين أداء اختبارات، تتبّع نتائجهم، واختبار المعرفة في مواضيع متعددة.',
      link: 'https://quiz-app-one-sandy.vercel.app/',  // replace with real link if deployed
      github: 'https://github.com/mahmouddessoki/quiz-app',
    },
    {
      id: 8,
      image: '../../assets/images/iLand.PNG',
      video: '../../assets/images/iLands.gif',
      title: 'iLand',
      titleAr: 'آي لاند',
      description:
        'iLand is a modern platform designed for [describe main feature, e.g. “virtual real estate tours”, “land management”, etc.], built using Angular and supporting rich interactive features.',
      descriptionAr:
        'آي لاند هو منصة حديثة مخصصة لـ [وصف الميزة الأساسية، مثل “جولات العقارات الافتراضية”، “إدارة الأراضي”... الخ]، مبنية باستخدام Angular وتدعم ميزات تفاعلية قوية.',
      link: 'https://mahmouddessoki.github.io/iLand/',
      github: 'https://github.com/mahmouddessoki/iLand',
    },
    {
      id: 9,
      image: '../../assets/images/mealify.PNG',
      video: '../../assets/images/mealify.gif',
      title: 'Mealify',
      titleAr: 'ميلفي',
      description:
        'Mealify is a responsive web app built using HTML, CSS and media queries, offering a sleek interface for browsing meal options with dark mode support.',
      descriptionAr:
        'ميلفي هو تطبيق ويب متجاوب مبني بـ HTML و CSS واستعلامات الوسائط، يقدم واجهة أنيقة لتصفح خيارات الوجبات مع دعم الوضع المظلم.',
      link: 'https://mahmouddessoki.github.io/mealify/',  // replace with real deployed URL
      github: 'https://github.com/mahmouddessoki/mealify',
    }


  ];
}
