import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Truck, Star, Camera, Image } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

// Placeholder for image imports if you have them
// import heroImage from '/images/hero-shoes.jpg';
// import service1 from '/images/service1.jpg';
// import testimonial1 from '/images/testimonial1.jpg';

const heroVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

function HomePage() {
  const services = [
    { id: 1, title: "Koleksi Terbaru", description: "Temukan sepatu dan sandal dengan desain terkini.", icon: ShoppingCart },
    { id: 2, title: "Pengiriman Cepat", description: "Kami antar pesanan Anda dengan aman dan tepat waktu.", icon: Truck },
    { id: 3, title: "Kualitas Terjamin", description: "Produk berkualitas tinggi untuk kenyamanan maksimal.", icon: Star },
  ];

  const testimonials = [
    { id: 1, name: "Budi Santoso", quote: "Sangat puas dengan kualitas sepatu di sini. Pelayanan juga ramah!", image: '/images/placeholder.svg' },
    { id: 2, name: "Siti Aminah", quote: "Model sandalnya selalu update dan nyaman dipakai sehari-hari.", image: '/images/placeholder.svg' },
    { id: 3, name: "Agus Wijaya", quote: "Pengiriman sangat cepat, barang sampai dengan selamat. Rekomended!", image: '/images/placeholder.svg' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center gradient-background text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4 hero-text-shadow"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            Langkah Gaya Anda Dimulai Di Sini
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            Temukan koleksi sepatu dan sandal terbaru yang memadukan gaya, kenyamanan, dan kualitas terbaik untuk setiap momen.
          </motion.p>
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            <Button>Jelajahi Koleksi</Button>
          </motion.div>
        </div>
        {/* Optional: Add a subtle background image or animation */}
        {/* <motion.img
          src="/images/hero-background.jpg" // Replace with your image
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        /> */}
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-primary">Mengapa Memilih Kami?</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Kami berkomitmen untuk memberikan pengalaman terbaik dalam setiap pembelian Anda.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <Card className="flex flex-col items-center justify-center h-full">
                  <service.icon className="w-16 h-16 text-secondary mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-dark">Apa Kata Pelanggan Kami</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Ribuan pelanggan telah menemukan sepatu dan sandal impian mereka bersama kami.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <Card className="flex flex-col items-center h-full">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-24 h-24 rounded-full object-cover mb-4 shadow-md"
                    loading="lazy"
                  />
                  <p className="text-gray-700 italic mb-4 flex-grow">"{testimonial.quote}"</p>
                  <h4 className="text-xl font-bold text-primary">{testimonial.name}</h4>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-4xl font-bold mb-4"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            Siap Tampil Beda?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            Temukan koleksi terbaru kami dan dapatkan penawaran spesial hari ini.
          </motion.p>
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            <Link to="/gallery">
              <Button variant="secondary">Lihat Semua Produk</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;