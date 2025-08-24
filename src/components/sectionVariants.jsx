import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Target, Heart, Camera, Image } from 'lucide-react';

// Placeholder for image imports
// import teamPhoto from '/images/team.jpg';
// import companyBuilding from '/images/company.jpg';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function AboutPage() {
  const teamMembers = [
    { id: 1, name: "Andi Pratama", role: "CEO & Founder", image: '/images/placeholder.svg' },
    { id: 2, name: "Dewi Lestari", role: "Head of Design", image: '/images/placeholder.svg' },
    { id: 3, name: "Rian Hidayat", role: "Marketing Manager", image: '/images/placeholder.svg' },
  ];

  return (
    <div className="pt-24"> {/* Add padding to avoid overlap with fixed navbar */}
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center bg-gradient-to-r from-secondary to-accent text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center z-10">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4 hero-text-shadow"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
          >
            Tentang Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            Kisah kami, nilai-nilai kami, dan tim di balik setiap langkah.
          </motion.p>
        </div>
        {/* Optional: Add a subtle background image */}
        {/* <img src="/images/about-hero.jpg" alt="About Us Hero" className="absolute inset-0 w-full h-full object-cover opacity-30" /> */}
      </section>

      {/* Company Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-primary">Perjalanan Kami</h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Didirikan pada tahun 2015, Toko Sepatu Sandal bermula dari sebuah visi sederhana: menyediakan alas kaki berkualitas tinggi yang tidak hanya nyaman tetapi juga mencerminkan gaya personal setiap individu. Kami percaya bahwa setiap langkah adalah sebuah pernyataan, dan sepatu yang tepat dapat memberdayakan kepercayaan diri.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Sejak awal, kami telah berdedikasi untuk memilih material terbaik, berinovasi dalam desain, dan memastikan setiap produk memenuhi standar kualitas tertinggi. Kami bangga menjadi bagian dari perjalanan gaya Anda.
            </p>
          </motion.div>
          <motion.div
            className="relative"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              src="/images/placeholder.svg" // Replace with actual company image
              alt="Company Story"
              className="w-full h-auto rounded-lg shadow-custom-card object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary rounded-full opacity-50 blur-xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-dark">Misi & Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="service-card">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Misi</h3>
                <p className="text-gray-700">Menjadi destinasi utama untuk alas kaki berkualitas, memberikan inspirasi gaya, dan kenyamanan tak tertandingi bagi setiap pelanggan.</p>
              </div>
            </motion.div>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="service-card">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Nilai</h3>
                <p className="text-gray-700">Kualitas, Kenyamanan, Gaya, Inovasi, dan Kepuasan Pelanggan adalah pilar utama kami.</p>
              </div>
            </motion.div>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="service-card">
                <Building className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Komitmen</h3>
                <p className="text-gray-700">Kami berkomitmen pada praktik bisnis yang berkelanjutan dan memberikan dampak positif bagi komunitas.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-dark">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <Card className="flex flex-col items-center h-full">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mb-4 shadow-md border-4 border-primary"
                    loading="lazy"
                  />
                  <h4 className="text-2xl font-bold mb-1">{member.name}</h4>
                  <p className="text-gray-600 mb-4">{member.role}</p>
                  <div className="flex space-x-3">
                    <a href="#" aria-label="LinkedIn"><Users className="w-5 h-5 text-secondary hover:text-primary transition-colors duration-300" /></a>
                    <a href="#" aria-label="Email"><Mail className="w-5 h-5 text-secondary hover:text-primary transition-colors duration-300" /></a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;