import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Scale, Phone, Mail, Map, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Início', href: '/' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Contato', href: '/contato' }
  ]

  const services = [
    { name: 'Defesa Criminal', href: '/servicos' },
    { name: 'Júri Popular', href: '/servicos' },
    { name: 'Habeas Corpus', href: '/servicos' },
    { name: 'Crimes Empresariais', href: '/servicos' }
  ]

  const contact = [
    { icon: Phone, text: '(55) 44991-0407', href: 'tel:5544991-0407' },
    { icon: Mail, text: 'ffbrunoff@yahoo.com.br', href: 'mailto:ffbrunoff@yahoo.com.br' },
    { icon: Map, text: 'Padre Lebret 801 G05 Bloco 03', href: null }
  ]

  return (
    <footer className="bg-gray-900 text-white pb-20">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-primary-600 rounded-lg">
                <Scale className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold">Advogados</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Especialistas em direito penal, oferecendo defesa criminal de excelência 
              com atendimento personalizado e resultados comprovados.
            </p>
            <div className="text-sm text-gray-400">
              <p>Atendimento 24 horas</p>
              <p>Emergências criminais</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Serviços</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Contato</h3>
            <ul className="space-y-4">
              {contact.map((item, index) => {
                const IconComponent = item.icon
                const content = (
                  <div className="flex items-start space-x-3">
                    <IconComponent className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{item.text}</span>
                  </div>
                )

                return (
                  <li key={index}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="hover:text-white transition-colors duration-300 block"
                      >
                        {content}
                      </a>
                    ) : (
                      <div>{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>&copy; {currentYear} Advogados. Todos os direitos reservados.</p>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Criado com</span>
              <Heart className="h-4 w-4 text-red-500 mx-1" />
              <span>por</span>
              <a
                href="https://papum.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-primary-400 hover:text-primary-300 transition-colors duration-300"
              >
                <em>Papum</em>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}