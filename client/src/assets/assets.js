import logo from './logo.jpg';
import profile from './profile.avif';
import download from './download.jpeg';
import sample_img_1 from './sample_img_1.png';
import sample_img_2 from './sample_img_2.jpeg';
import profile_img_1 from './profile_img_1.jpeg';
import profile_img_2 from './profile_img_2.jpeg';
import profile_img_3 from './profile_img_3.jpeg';
import profile_img_4 from './profile_img_4.jpeg';
import facebook from './facebook.png';
import instagram from './instagram.jpeg';
import twitter from './twitter.jpeg';
import lock from './lock.png';
import email from './email.jpg';
import cross from './cross.png';
const assets = {
  logo,
  profile,
  download,
  sample_img_1,
  sample_img_2,
  facebook,
  instagram,
  twitter,
  lock,
  email,
  cross,
};
export const testimonialsData=[
  {
    image:profile_img_1,
    name:'Priyanshu',
    role:'Graphic Designer',
    stars:5,
    text:`This service has transformed my design workflow. The AI-generated images are stunning and save me so much time. Highly recommend!`
  },
  {
    image:profile_img_2,
    name:'Rajat',
    role:'Web Developer',
    stars:5,
    text:`The AI image generator is a game-changer. It allows me to create unique and creative designs with ease. Great job!`
  },
  {
    image:profile_img_3,
    name:'Aditi',
    role:'Content Writer',
    stars:5,
    text:`I've never seen such amazing AI-generated images before. This tool is a must-have for any content creator!`
  },
  {
    image:profile_img_4,
    name:'Vedanshi',
    role:'Product Manager',
    stars:5,
    text:`This tool has significantly improved my team's productivity. The AI-generated images are top-notch!`
  }
]
export const plans = [
  {
    id: 'Basic',
    price: 99,
    credits: 10,
    desc: 'Perfect starter package for occasional AI image generation.',
  },
  {
    id: 'Pro',
    price: 199,
    credits: 25,
    desc: 'Better for frequent users who need more generation power.',
  },
  {
    id: 'Premium',
    price: 499,
    credits: 80,
    desc: 'Best value for heavy users and advanced workflows.',
  },
];

export default assets;
