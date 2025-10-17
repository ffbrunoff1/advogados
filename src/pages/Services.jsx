import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Gavel, Briefcase, Users, Clock, Phone, Check, Star } from 'lucide-react'

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  const services = [
    {
      icon: Shield,
      title: "Defesa Criminal",
      description: "Representação completa em processos criminais, desde o inquérito policial até recursos em tribunais superiores.",
      features: ["Análise detalhada do caso", "Estratégia defensiva personalizada", "Acompanhamento processual", "Recursos em todas as instâncias"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Gavel,
      title: "Júri Popular",
      description: "Especialização em defesas perante o Tribunal do Júri, com estratégias específicas para convencer o corpo de jurados.",
      features: ["Preparação da tese defensiva", "Oratória especializada", "Análise do perfil dos jurados", "Recursos pós-julgamento"],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Briefcase,
      title: "Habeas Corpus",
      description: "Impetração de habeas corpus preventivo e liberatório para garantir o direito de liberdade de locomoção.",
      features: ["Análise de ilegalidades", "Urgência no atendimento", "Fundamentação técnica", "Acompanhamento até decisão"],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Users,
      title: "Crimes Empresariais",
      description: "Defesa em crimes contra a ordem econômica, tributária e relacionados à atividade empresarial.",
      features: ["Compliance empresarial", "Defesa de executivos", "Crimes societários", "Operações complexas"],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Clock,
      title: "Atendimento 24h",
      description: "Plantão jurídico para emergências criminais, flagrantes e situações que requerem atendimento imediato.",
      features: ["Disponibilidade total", "Resposta rápida", "Atendimento em delegacias", "Orientação emergencial"],
      color: "from-red-500 to-red-600"
    },
    {
      icon: Phone,
      title: "Consultoria Jurídica",
      description: "Orientação preventiva e consultoria especializada em direito penal para pessoas físicas e jurídicas.",
      features: ["Análise de riscos", "Orientação preventiva", "Pareceres técnicos", "Due diligence criminal"],
      color: "from-teal-500 to-teal-600"
    }
  ]

  const processSteps = [
    {
      step: "01",
      title: "Consulta Inicial",
      description: "Análise detalhada do caso e orientação sobre as melhores estratégias defensivas.",
      icon: Users
    },
    {
      step: "02",
      title: "Estratégia Defensiva",
      description: "Desenvolvimento de tese jurídica personalizada com base nos fatos e na legislação.",
      icon: Gavel
    },
    {
      step: "03",
      title: "Execução",
      description: "Implementação da defesa com acompanhamento constante e comunicação transparente.",
      icon: Shield
    },
    {
      step: "04",
      title: "Resultados",
      description: "Conclusão do processo com os melhores resultados possíveis para o cliente.",
      icon: Star
    }
  ]

  const benefits = [
    "Atendimento personalizado e dedicado",
    "Experiência comprovada em casos complexos",
    "Transparência total nos procedimentos",
    "Comunicação constante com o cliente",
    "Estratégias inovadoras de defesa",
    "Acompanhamento até decisão final"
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
                Nossos <span className="text-gradient">Serviços</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Oferecemos um portfólio completo de serviços especializados em direito penal, 
                garantindo a melhor defesa em todas as situações criminais.
              </p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="bg-white p-8 rounded-xl shadow-lg card-hover group"
                  >
                    <div className={`flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 flex-shrink-0"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Como <span className="text-gradient">Trabalhamos</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Nossa metodologia comprovada garante o melhor atendimento e resultados excepcionais.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="text-center relative"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 text-white rounded-full text-2xl font-bold mb-6 relative z-10">
                      {step.step}
                    </div>
                    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-primary-100 rounded-full -z-10"></div>
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg mb-4 -mt-16 relative z-20">
                      <IconComponent className="h-6 w-6 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 mt-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-gray-300"></div>
                    )}
                  </motion.div>
                )
              })}
            </div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  Por que Escolher Nossos Serviços?
                </h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Nossa experiência e dedicação garantem que você receba a melhor defesa possível, 
                  com atendimento personalizado e estratégias eficazes.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="flex items-center space-x-3"
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-12 text-white"
              >
                <h3 className="text-2xl font-bold mb-6">Atendimento Especializado</h3>
                <p className="text-lg mb-8 opacity-90">
                  Cada caso é único e merece uma abordagem personalizada. Nossa equipe 
                  dedica tempo para entender completamente sua situação e desenvolver 
                  a melhor estratégia defensiva.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-6 w-6 text-accent-200" />
                    <span>Atendimento 24 horas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-accent-200" />
                    <span>Consultoria gratuita</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="h-6 w-6 text-accent-200" />
                    <span>Proteção total dos direitos</span>
                  </div>
                </div>
              </motion.div>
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
              Precisa de Atendimento Urgente?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Nossa equipe está disponível 24 horas para emergências criminais e situações urgentes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:5544991-0407"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Phone className="h-5 w-5" />
                (55) 44991-0407
              </motion.a>
              <motion.a
                href="/contato"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-white hover:text-primary-600"
              >
                Solicitar Consultoria
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}