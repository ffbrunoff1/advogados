import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Gavel, Star, Phone } from 'lucide-react'

export default function Hero() {

const FloatingIcon = motion.div

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-bg">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/60 to-accent-600/40"></div>
      
      <div className="absolute inset-0">
        <FloatingIcon
          animate={{ 
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 5, -5, 0] 
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 text-white/10"
        >
          <Shield className="h-32 w-32" />
        </FloatingIcon>
        
        <FloatingIcon
          animate={{ 
            y: [20, -20, 20],
            x: [10, -10, 10],
            rotate: [0, -5, 5, 0] 
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-40 right-32 text-white/10"
        >
          <Gavel className="h-24 w-24" />
        </FloatingIcon>
        
        <FloatingIcon
          animate={{ 
            y: [-15, 15, -15],
            x: [-5, 15, -5],
            rotate: [0, 10, -10, 0] 
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute bottom-32 left-40 text-accent-300/20"
        >
          <Star className="h-20 w-20" />
        </FloatingIcon>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Defesa Criminal
              <span className="block text-accent-300">Especializada</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Protegemos seus direitos com expertise jurídica comprovada em direito penal. 
              Atendimento personalizado e resultados eficientes em defesa criminal.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link
              to="/contato"
              className="bg-accent-500 hover:bg-accent-600 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 flex items-center gap-3"
            >
              <Phone className="h-5 w-5" />
              Consultoria Gratuita
            </Link>
            <Link
              to="/sobre"
              className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-primary-700 hover:shadow-xl hover:scale-105 active:scale-95"
            >
              Conheça Nossa Equipe
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                <Shield className="h-8 w-8 text-accent-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Proteção Total</h3>
              <p className="text-white/80">Defesa abrangente em todas as instâncias do direito penal</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                <Gavel className="h-8 w-8 text-accent-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Experiência Comprovada</h3>
              <p className="text-white/80">Anos de atuação especializada em casos criminais complexos</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                <Star className="h-8 w-8 text-accent-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Resultados Excepcionais</h3>
              <p className="text-white/80">Histórico de sucesso em defesas criminais e recursos</p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  )
}