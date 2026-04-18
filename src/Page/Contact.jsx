import React, { useState } from 'react'
import { motion } from 'framer-motion'// Facebook, Instagram, TikTok, Telegram, GitHub, Email
import { FaFacebook, FaInstagram, FaTiktok, FaTelegram, FaGithub, FaEnvelope } from 'react-icons/fa'

const contacts = [
  {
    icon: <FaFacebook size={24} />,
    label: 'Facebook',
    value: 'Bean Langeng',
    href: 'https://www.facebook.com/bean.langeng',
  },
  {
    icon: <FaEnvelope size={24} />,
    label: 'Email',
    value: 'langengbean4@email.com',
    href: 'mailto:langengbean4@email.com',
  },
  {
    icon: <FaGithub size={24} />,
    label: 'GitHub',
    value: 'github.com/langeng999',
    href: 'https://github.com/langeng999',
  },
  {
    icon: <FaTelegram size={24} />,
    label: 'Telegram',
    value: '@langeng19',
    href: 'https://t.me/langeng19',
  },
  
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: connect to EmailJS or backend
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-gray-900 py-24 px-6'>
      <div className='flex flex-col items-center gap-12 max-w-4xl w-full'>

        {/* Title */}
        <div className='text-center'>
          <h2 className='text-3xl md:text-4xl font-bold text-white'>Get In Touch</h2>
          <p className='text-gray-400 mt-2 text-sm md:text-base'>
            Feel free to reach out — I'd love to connect! 👋
          </p>
        </div>

        <div className='flex flex-col md:flex-row gap-10 w-full'>

          {/* Left - Contact Info */}
          <div className='flex flex-col gap-6 w-full md:w-[40%]'>
            {contacts.map((contact) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-4 bg-gray-800 hover:bg-gray-700 p-4 rounded-2xl text-white transition-all duration-300'
                whileHover={{ scale: 1.05 }}
              >
                <div className='text-blue-400'>{contact.icon}</div>
                <div>
                  <p className='text-sm text-gray-400'>{contact.label}</p>
                  <p className='font-bold text-sm md:text-base'>{contact.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right - Contact Form */}
          <div className='w-full md:w-[60%] bg-gray-800 p-6 rounded-2xl flex flex-col gap-4'>
            
            <input
              type='text'
              name='name'
              placeholder='Your Name'
              value={form.name}
              onChange={handleChange}
              className='w-full bg-gray-700 text-white placeholder-gray-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500'
            />

            <input
              type='email'
              name='email'
              placeholder='Your Email'
              value={form.email}
              onChange={handleChange}
              className='w-full bg-gray-700 text-white placeholder-gray-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500'
            />

            <textarea
              name='message'
              placeholder='Your Message'
              value={form.message}
              onChange={handleChange}
              rows={5}
              className='w-full bg-gray-700 text-white placeholder-gray-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none'
            />

            <motion.button
              onClick={handleSubmit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all duration-300'
            >
              {sent ? '✅ Message Sent!' : 'Send Message 🚀'}
            </motion.button>

          </div>
        </div>

      </div>
    </div>
  )
}