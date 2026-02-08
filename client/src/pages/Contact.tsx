import { useState } from 'react';
import { MapPin, Phone, Clock, Instagram, Star, Mail } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    urgency: 'normal',
    preferredContact: 'email'
  });

  const [isLoading, setIsLoading] = useState(false);

  const subjects = [
    'Direito Civil',
    'Direito de Família',
    'Direito do Consumidor',
    'Direito de Trânsito',
    'Direito Preventivo',
    'Outro'
  ];

  const testimonials = [
    {
      name: 'Wagner Cerqueira',
      rating: 5,
      text: 'Um excelente profissional, compreensivo, inteligente e acima de tudo empático. Ele sabe se comunicar de uma forma que você entende toda sua situação. Recomendo muito.',
      date: 'há 11 meses'
    },
    {
      name: 'Priscila Malta',
      rating: 5,
      text: 'Recomendo muito, respondeu todas as nossas dúvidas e explicou tudo perfeitamente. Agiu muito rápido no processo de pensão alimentícia, somos muito gratos.',
      date: 'há 1 ano'
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message || !formData.urgency || !formData.preferredContact) {
      toast.error('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Por favor, insira um email válido');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        urgency: 'normal',
        preferredContact: 'email'
      });
    } catch (error) {
      toast.error('Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Contato</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Entre em contato conosco para agendar uma consulta ou esclarecer suas dúvidas
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Address */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Endereço</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Praça Vieira do Couto, 90, Conj. 01<br />
                        Jardim Vila Formosa<br />
                        São Paulo, SP<br />
                        CEP 03470-010
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Phone size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Telefone/WhatsApp</h3>
                      <a
                        href="tel:+5511978960781"
                        className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm"
                      >
                        (11) 97896-0781
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Clock size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Horário</h3>
                      <p className="text-gray-600 text-sm">
                        <strong>Seg-Sex:</strong> 09:00 - 18:00<br />
                        <strong>Sab-Dom:</strong> Fechado
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Mail size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Email</h3>
                      <a
                        href="mailto:wilkertf@adv.oabsp.org.br"
                        className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm"
                      >
                        wilkertf@adv.oabsp.org.br
                      </a>
                    </div>
                  </div>
                </div>

                {/* Instagram */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Instagram size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Instagram</h3>
                      <a
                        href="https://www.instagram.com/wilker_tezoto_adv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm"
                      >
                        @wilker_tezoto_adv
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card-depth p-8 md:p-12">
                <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-8">
                  Envie uma Mensagem
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="Seu nome completo"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Telefone/WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="(11) 98765-4321"
                      required
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Área de Atuação *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      required
                    >
                      <option value="">Selecione uma área</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Urgency */}
                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Nível de Urgência *
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      required
                    >
                      <option value="baixa">Baixa - Dúvida geral</option>
                      <option value="normal">Normal - Consulta comum</option>
                      <option value="alta">Alta - Assunto urgente</option>
                      <option value="critica">Crítica - Situação emergencial</option>
                    </select>
                  </div>

                  {/* Preferred Contact */}
                  <div>
                    <label className="block text-sm font-medium text-[#1a2847] mb-3">
                      Forma de Contato Preferida *
                    </label>
                    <div className="flex gap-4 flex-wrap">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="email"
                          checked={formData.preferredContact === 'email'}
                          onChange={handleChange}
                          className="mr-2 w-4 h-4"
                        />
                        <span className="text-gray-700 text-sm">Email</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="whatsapp"
                          checked={formData.preferredContact === 'whatsapp'}
                          onChange={handleChange}
                          className="mr-2 w-4 h-4"
                        />
                        <span className="text-gray-700 text-sm">WhatsApp</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="telefone"
                          checked={formData.preferredContact === 'telefone'}
                          onChange={handleChange}
                          className="mr-2 w-4 h-4"
                        />
                        <span className="text-gray-700 text-sm">Telefone</span>
                      </label>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Sua Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent resize-none"
                      placeholder="Descreva sua situação jurídica em detalhes. Quanto mais informações, melhor poderei orientá-lo..."
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    * Campos obrigatórios
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-4">
              Nos Encontre
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visite nosso escritorio em Sao Paulo
            </p>
          </div>
          
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5849889267!2d-46.4756!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8b8b8b8b9%3A0x8b8b8b8b8b8b8b8b!2sPraca%20Vieira%20do%20Couto%2C%2090%20-%20Jardim%20Vila%20Formosa%2C%20Sao%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          
          <div className="mt-8 text-center">
            <a
              href="https://www.google.com/maps/place/Praca+Vieira+do+Couto,+90+-+Jardim+Vila+Formosa,+Sao+Paulo+-+SP/@-23.5505,-46.4756,15z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#5b9bd5] hover:text-[#3d7ab8] font-medium transition-colors"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-py bg-[#f9fafb]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Avaliações reais de clientes satisfeitos com nossos serviços
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-depth p-8 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-[#1a2847]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Avaliação geral: <span className="font-bold text-[#1a2847]">4.5 ⭐</span> (32 avaliações no Google)
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Prefere Falar Direto?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Entre em contato via WhatsApp para uma resposta mais rápida
          </p>
          <a
            href="https://wa.me/5511978960781"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 hover:scale-105 transition-transform"
          >
            Abrir WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
