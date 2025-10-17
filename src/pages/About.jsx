import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Clock, Check, Star, Gavel } from 'lucide-react'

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
      description: "Comunicação clara e honesta em todas as etapas do processo, mantendo o cliente sempre informado sobre o andamento do caso.",
      icon: Check
    },
    {
      title: "Excelência Técnica",
      description: "Conhecimento profundo da legislação penal e jurisprudência atualizada para oferecer a melhor defesa possível.",
      icon: Star
    },
    {
      title: "Dedicação Integral",
      description: "Comprometimento total com cada cliente, oferecendo atendimento personalizado e estratégias sob medida.",
      icon: Users
    },
    {
      title: "Ética Profissional",
      description: "Atuação pautada pelos mais altos padrões éticos da advocacia, respeitando sempre os direitos e garantias constitucionais.",
      icon: Gavel
    }
  ]

  const timeline = [
    {
      year: "2008",
      title: "Fundação do Escritório",
      description: "Início das atividades com foco exclusivo em direito penal e defesa criminal."
    },
    {
      year: "2012",
      title: "Expansão dos Serviços",
      description: "Ampliação do atendimento para crimes empresariais e operações complexas."
    },
    {
      year: "2016",
      title: "Reconhecimento Profissional",
      description: "Consolidação como referência em defesas criminais na região."
    },
    {
      year: "2020",
      title: "Modernização Digital",
      description: "Implementação de tecnologias avançadas para melhor atendimento aos clientes."
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Sobre <span className="text-gradient">Nossa Equipe</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Somos especialistas em direito penal com vasta experiência em defesa criminal. 
                Nossa missão é proteger os direitos fundamentais de nossos clientes com dedicação, 
                competência técnica e compromisso ético.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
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
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Experiência que Faz a Diferença
                </h2>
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
                className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-12 text-white"
              >
                <h3 className="text-2xl font-bold mb-6">Nossa Missão</h3>
                <p className="text-lg mb-6 opacity-90">
                  Garantir a proteção dos direitos fundamentais de nossos clientes, 
                  oferecendo defesa criminal de excelência com base em conhecimento 
                  técnico, experiência prática e compromisso ético.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-6 w-6 text-accent-200" />
                    <span>Proteção integral dos direitos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Gavel className="h-6 w-6 text-accent-200" />
                    <span>Defesa técnica especializada</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-6 w-6 text-accent-200" />
                    <span>Atendimento humanizado</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
                Nossos <span className="text-gradient">Valores</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => {
                  const IconComponent = value.icon
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ y: -10 }}
                      className="bg-white p-8 rounded-xl shadow-lg card-hover text-center"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                        <IconComponent className="h-8 w-8 text-primary-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
                Nossa <span className="text-gradient">Trajetória</span>
              </h2>
              <div className="max-w-4xl mx-auto">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex flex-col md:flex-row items-start md:items-center mb-12 last:mb-0"
                  >
                    <div className="flex-shrink-0 w-24 h-24 bg-primary-600 text-white rounded-full flex items-center justify-center text-lg font-bold mb-4 md:mb-0 md:mr-8">
                      {item.year}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para uma Defesa Eficiente?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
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
        </div>
      </section>
    </div>
  )
}