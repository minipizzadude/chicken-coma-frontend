import React from 'react';
import { Award, Users, Heart, Star } from 'lucide-react';
import { Card } from '../components/ui/card';
import { restaurantInfo } from '../mock';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We believe in quality food over fancy decor. Every piece of chicken is carefully prepared with our signature thin, crispy coating.'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Fresh ingredients, authentic Korean recipes, and a passion for creating the perfect fried chicken experience.'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Serving the Prenzlauer Berg community with generous portions at honest prices. We\'re here for you.'
    },
    {
      icon: Star,
      title: 'Customer Satisfaction',
      description: 'With a 4.7-star rating from 241+ reviews, our customers\' happiness is our biggest achievement.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-black mb-6">About Chicken Coma</h1>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Welcome to Chicken Coma, where authentic Korean fried chicken meets Berlin's vibrant food scene. 
                Operated by Lee & Leem, we're on a mission to bring you the crispiest, most satisfying fried chicken 
                experience in the city.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our name says it all - indulgent satisfaction in every bite. We believe that great food doesn't need 
                flashy presentation. What matters is the thin, crispy coating, the generous portions, and the clean, 
                bold flavors that keep our customers coming back.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
                alt="Korean Fried Chicken"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-black mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Lee & Leem founded Chicken Coma with a simple philosophy: honor the Korean fried chicken tradition 
              while making it accessible to Berlin's diverse community. Having grown up with authentic Korean 
              flavors, they knew that the secret to great fried chicken lies in the technique - a thin, crispy 
              coating that doesn't overpower the chicken, and fresh preparation that ensures every bite is 
              perfectly non-greasy.
            </p>
            <p>
              Located in the heart of Prenzlauer Berg, we've become a neighborhood favorite. Our commitment to 
              quality means we use only fresh chicken, prepare everything boneless for easy eating, and offer 
              both traditional and innovative sauce options. We've even created a plant-based chicken option 
              with the same signature crispy coating, so everyone can enjoy the Chicken Coma experience.
            </p>
            <p>
              Today, with over 241 reviews and a 4.7-star rating, we're proud to be one of Berlin's go-to spots 
              for Korean fried chicken. But what makes us most proud is hearing customers say, "I'd eat here 
              every day if I could" - that's the real measure of our success.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: '#f5f5dc' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-black mb-12 text-center">What We Stand For</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#e6e67c' }}>
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-3 text-black">{value.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-black mb-2">{restaurantInfo.rating}</div>
              <div className="text-gray-600 text-lg">Star Rating</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">{restaurantInfo.reviewCount}+</div>
              <div className="text-gray-600 text-lg">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">7+</div>
              <div className="text-gray-600 text-lg">Sauce Options</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">100%</div>
              <div className="text-gray-600 text-lg">Fresh & Boneless</div>
            </div>
          </div>
        </div>
      </section>

      {/* Korean Tradition Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-black mb-6">The Korean Fried Chicken Tradition</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Korean fried chicken is famous worldwide for its ultra-crispy coating and bold flavors. Unlike traditional 
            American fried chicken, Korean-style uses a thinner batter that creates an incredibly crunchy exterior 
            while keeping the meat juicy inside.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We honor this tradition by double-frying our chicken to achieve that signature crunch, then tossing it in 
            authentic Korean sauces - from the classic Yang Nyum (sweet and spicy) to innovative flavors like Honey 
            Butter and Cream & Sprinkle. Every bite is an experience in texture and taste.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;