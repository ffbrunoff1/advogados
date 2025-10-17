import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Gavel, Briefcase, Users, Clock, Phone } from 'lucide-react'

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
      features: ["Análise detalhada do caso", "Estratégia defensiva personalizada", "Acompanhamento processual", "Recursos em todas as instâncias"]
    },
    {
      icon: Gavel,
      title: "Júri Popular",
      description: "Especialização em defesas perante o Tribunal do Júri, com estratégias específicas para convencer o corpo de jurados.",
      features: ["Preparação da tese defensiva", "Oratória especializada", "Análise do perfil dos jurados", "Recursos pós-julgamento"]
    },
    {
      icon: Briefcase,
      title: "Habeas Corpus",
      description: "Impetração de habeas corpus preventivo e liberatório para garantir o direito de liberdade de locomoção.",
      features: ["Análise de ilegalidades", "Urgência no atendimento", "Fundamentação técnica", "Acompanhamento até decisão"]
    },
    {
      icon: Users,
      title: "Crimes Empresariais",
      description: "Defesa em crimes contra a ordem econômica, tributária e relacionados à atividade empresarial.",
      features: ["Compliance empresarial", "Defesa de executivos", "Crimes societários", "Operações complexas"]
    },
    {
      icon: Clock,
      title: "Atendimento 24h",
      description: "Plantão jurídico para emergências criminais, flagrantes e situações que requerem atendimento imediato.",
      features: ["Disponibilidade total", "Resposta rápida", "Atendimento em delegacias", "Orientação emergencial"]
    },
    {
      icon: Phone,
      title: "Consultoria Jurídica",
      description: "Orientação preventiva e consultoria especializada em direito penal para pessoas físicas e jurídicas.",
      features: ["Análise de riscos", "Orientação preventiva", "Pareceres técnicos", "Due diligence criminal"]
    }
  ]

  const processSteps = [
    {
      step: "01",
      title: "Consulta Inicial",
      description: "Análise detalhada do caso e orientação sobre as melhores estratégias defensivas."
    },
    {
      step: "02",
      title: "Estratégia Defensiva",
      description: "Desenvolvimento de tese jurídica personalizada com base nos fatos e na legislação."
    },
    {
      step: "03",
      title: "Execução",
      description: "Implementação da defesa com acompanhamento constante e comunicação transparente."
    },
    {
      step: "04",
      title: "Resultados",
      description: "Conclusão do processo com os melhores resultados possíveis para o cliente."
    }
  ]

  return (
    <section id="servicos" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nossos <span className="text-gradient">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Oferecemos um portfólio completo de serviços especializados em direito penal, 
              garantindo a melhor defesa em todas as situações.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gray-50 p-8 rounded-xl shadow-lg card-hover group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-600 rounded-xl mb-6 group-hover:bg-accent-600 transition-colors duration-300">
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

          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Como <span className="text-gradient">Trabalhamos</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center relative"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 text-white rounded-full text-2xl font-bold mb-6">
                    {step.step}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-gray-300"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-12 text-white"
          >
            <h3 className="text-3xl font-bold mb-6">
              Precisa de Atendimento Urgente?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Nossa equipe está disponível 24 horas para emergências criminais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:5544991-0407"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Phone className="h-5 w-5" />
                Ligar Agora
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
        </motion.div>
      </div>
    </section>
  )
}