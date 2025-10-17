import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Clock, Check } from 'lucide-react'

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const stats = [
    { number: "15+", label: "Anos de Experiência", icon: Clock },
    { number: "500+", label: "Casos Atendidos", icon: Shield },
    { number: "95%", label: "Taxa de Sucesso", icon: Check },
    { number: "24h", label: "Atendimento", icon: Users }
  ]

  const values = [
    {
      title: "Transparência",
      description: "Comunicação clara e honesta em todas as etapas do processo, mantendo o cliente sempre informado sobre o andamento do caso."
    },
    {
      title: "Excelência Técnica",
      description: "Conhecimento profundo da legislação penal e jurisprudência atualizada para oferecer a melhor defesa possível."
    },
    {
      title: "Dedicação Integral",
      description: "Comprometimento total com cada cliente, oferecendo atendimento personalizado e estratégias sob medida."
    },
    {
      title: "Ética Profissional",
      description: "Atuação pautada pelos mais altos padrões éticos da advocacia, respeitando sempre os direitos e garantias constitucionais."
    }
  ]

  return (
    <section id="sobre" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sobre <span className="text-gradient">Nossa Equipe</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Somos especialistas em direito penal com vasta experiência em defesa criminal. 
              Nossa missão é proteger os direitos fundamentais de nossos clientes com dedicação, 
              competência técnica e compromisso ético.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div variants={itemVariants}>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Experiência que Faz a Diferença
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Com anos de atuação exclusiva em direito penal, desenvolvemos uma compreensão 
                profunda das nuances do sistema judiciário criminal. Nossa experiência abrange 
                desde casos de menor complexidade até grandes operações policiais.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Acreditamos que cada cliente merece uma defesa personalizada e eficiente. 
                Por isso, dedicamos tempo para entender completamente cada situação e 
                desenvolvemos estratégias jurídicas específicas para cada caso.
              </p>
              
              <div className="space-y-4">
                {[
                  "Atendimento 24 horas para emergências",
                  "Acompanhamento em todas as instâncias",
                  "Estratégias defensivas personalizadas",
                  "Transparência total nos honorários"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white p-8 rounded-xl shadow-lg text-center card-hover"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                      <IconComponent className="h-8 w-8 text-primary-600" />
                    </div>
                    <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Nossos <span className="text-gradient">Valores</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg card-hover"
                >
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-12 text-center text-white"
          >
            <h3 className="text-3xl font-bold mb-6">
              Pronto para uma Defesa Eficiente?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Entre em contato conosco e garanta a melhor representação legal para seu caso.
            </p>
            <motion.a
              href="tel:5544991-0407"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-primary-600 px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl"
            >
              (55) 44991-0407
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}